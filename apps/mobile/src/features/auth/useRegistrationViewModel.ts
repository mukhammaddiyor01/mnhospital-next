import { useEffect, useRef, useState } from 'react';
import { registerPatient } from './registrationApi';
import { prepareRegistration, type RegistrationForm, type RegistrationIssue } from './registrationModel';

const emptyForm: RegistrationForm = { fullName: '', phone: '', nick: '', password: '' };

export function useRegistrationViewModel() {
  const [form, setForm] = useState<RegistrationForm>(emptyForm);
  const [issue, setIssue] = useState<RegistrationIssue | 'unconfirmed' | null>(null);
  const [pending, setPending] = useState(false);
  const [completed, setCompleted] = useState(false);
  const inFlight = useRef(false);
  const request = useRef<AbortController | null>(null);

  useEffect(() => () => request.current?.abort(), []);

  const change = (field: keyof RegistrationForm, value: string) => {
    setIssue(null);
    setForm((current) => ({ ...current, [field]: value }));
  };

  const submit = async () => {
    if (inFlight.current || completed) return;
    const prepared = prepareRegistration(form);
    if (prepared.issue) { setIssue(prepared.issue); return; }

    inFlight.current = true;
    setPending(true);
    setIssue(null);
    const controller = new AbortController();
    request.current = controller;
    try {
      await registerPatient(prepared.input, controller.signal);
      setCompleted(true);
      setForm(emptyForm);
    } catch {
      // The request may have reached the server. Ask the patient to try sign-in before submitting again.
      setIssue('unconfirmed');
      setForm((current) => ({ ...current, password: '' }));
    } finally {
      request.current = null;
      inFlight.current = false;
      setPending(false);
    }
  };

  return { form, issue, pending, completed, change, submit };
}
