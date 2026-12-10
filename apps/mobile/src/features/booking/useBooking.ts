import { useEffect, useRef, useState } from 'react';
import { useSession, failureOf } from '../auth/SessionProvider';
import { createBooking, fetchDates, fetchSlots, type Visit } from './bookingApi';
import { clinicMonth, requestKey, shiftMonth } from './bookingModel';

// Loads one server list for the current selection; a newer selection cancels the older request.
function useAvailability(load: ((token: string, signal: AbortSignal) => Promise<string[]>) | null, key: string) {
  const { controller, patientId } = useSession();
  const [items, setItems] = useState<string[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    setItems(null);
    setFailed(false);
    if (!load || !patientId) return;
    const abort = new AbortController();
    controller.accessTokenFor(patientId)
      .then((token) => load(token, abort.signal))
      .then((result) => { if (!abort.signal.aborted) setItems(result); })
      .catch((cause: unknown) => {
        if (abort.signal.aborted) return;
        if (failureOf(cause) === 'rejected') void controller.expireIfPatient(patientId);
        else setFailed(true);
      });
    return () => abort.abort();
  }, [controller, patientId, key, revision]);
  return { items, failed, retry: () => setRevision((value) => value + 1) };
}

export function useBooking(visit: Visit | null) {
  const { controller, patientId } = useSession();
  const thisMonth = clinicMonth(Date.now());
  const [month, setMonth] = useState(thisMonth);
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState('');
  const [note, setNote] = useState('');
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [created, setCreated] = useState<string | null>(null);
  const key = useRef('');
  const lock = useRef(false);
  const id = visit ? `${visit.serviceId}:${visit.doctorId}` : '';

  const dates = useAvailability(visit && ((token, signal) => fetchDates(token, visit, month, signal)), `${id}:${month}`);
  const slots = useAvailability(visit && date ? (token, signal) => fetchSlots(token, visit, date, signal) : null, `${id}:${date}`);

  // Any change to the visit is a new request with a new idempotency key.
  const changed = () => { key.current = ''; setFailed(false); };
  useEffect(() => { setDate(''); setSlot(''); setCreated(null); changed(); }, [id]);

  const submit = async () => {
    if (!patientId || !visit || !slot || lock.current) return;
    const owner = patientId;
    lock.current = true;
    setSending(true);
    setFailed(false);
    key.current ||= requestKey(Date.now());
    try {
      const token = await controller.accessTokenFor(owner);
      setCreated(await createBooking(token, {
        ...visit, requestedStartAt: slot, patientNote: note.trim() || undefined, idempotencyKey: key.current,
      }));
      setNote('');
    } catch (cause) {
      if (failureOf(cause) === 'rejected') void controller.expireIfPatient(owner);
      else setFailed(true);
    } finally {
      lock.current = false;
      setSending(false);
    }
  };

  return {
    month, date, slot, note, sending, failed, created, dates, slots,
    canGoBack: month > thisMonth,
    moveMonth: (by: number) => { setMonth(shiftMonth(month, by)); setDate(''); setSlot(''); changed(); },
    chooseDate: (value: string) => { setDate(value); setSlot(''); changed(); },
    chooseSlot: (value: string) => { setSlot(value); changed(); },
    setNote: (value: string) => { setNote(value); changed(); },
    submit,
    reset: () => { setCreated(null); setDate(''); setSlot(''); changed(); },
  };
}
