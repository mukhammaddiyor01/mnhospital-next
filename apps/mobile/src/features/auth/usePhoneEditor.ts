import { useRef, useState } from 'react';
import { updatePhone } from './accountApi';
import { preparePhone } from './phoneModel';
import { failureOf, useSession } from './SessionProvider';

export function usePhoneEditor(onSuccess: () => void) {
  const { controller, patientId } = useSession();
  const inFlight = useRef(false);
  const [editing, setEditing] = useState(false);
  const [phone, setPhone] = useState('');
  const [original, setOriginal] = useState<string | null>(null);
  const [error, setError] = useState<'invalid' | 'failed' | null>(null);
  const [saving, setSaving] = useState(false);

  const begin = (currentPhone: string | null) => {
    setPhone(currentPhone ?? '');
    setOriginal(currentPhone ? preparePhone(currentPhone) : null);
    setError(null);
    setEditing(true);
  };

  const save = async () => {
    if (!patientId || inFlight.current) return;
    const prepared = preparePhone(phone);
    if (!prepared) {
      setError('invalid');
      return;
    }
    if (prepared === original) {
      setEditing(false);
      return;
    }
    inFlight.current = true;
    setSaving(true);
    setError(null);
    try {
      const token = await controller.accessTokenFor(patientId);
      await updatePhone(token, patientId, prepared);
      setEditing(false);
      onSuccess();
    } catch (cause) {
      if (failureOf(cause) === 'rejected') await controller.expireIfPatient(patientId);
      else setError('failed');
    } finally {
      inFlight.current = false;
      setSaving(false);
    }
  };

  const changePhone = (value: string) => {
    setPhone(value);
    setError(null);
  };

  return { editing, phone, changePhone, error, saving, begin, close: () => setEditing(false), save };
}
