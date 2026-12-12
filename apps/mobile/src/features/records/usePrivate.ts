import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { failureOf, useSession } from '../auth/SessionProvider';

// Loads private data while the screen is focused; an optional interval keeps a chat current.
export function usePrivate<T>(load: (token: string, signal: AbortSignal) => Promise<T>, key: string, everyMs?: number) {
  const { controller, patientId } = useSession();
  const [data, setData] = useState<T | null>(null);
  const [failed, setFailed] = useState(false);
  const [revision, setRevision] = useState(0);
  useFocusEffect(useCallback(() => {
    setData(null);
    setFailed(false);
    if (!patientId) return;
    const abort = new AbortController();
    let pending = false;
    const run = async () => {
      if (pending || abort.signal.aborted) return;
      pending = true;
      try {
        const token = await controller.accessTokenFor(patientId);
        if (abort.signal.aborted) return;
        const result = await load(token, abort.signal);
        if (abort.signal.aborted) return;
        setData(result);
        setFailed(false);
      } catch (cause) {
        if (abort.signal.aborted) return;
        if (failureOf(cause) === 'rejected') void controller.expireIfPatient(patientId);
        else setFailed(true);
      } finally {
        pending = false;
      }
    };
    void run();
    const timer = everyMs ? setInterval(() => { void run(); }, everyMs) : null;
    return () => {
      abort.abort();
      if (timer) clearInterval(timer);
    };
  }, [controller, patientId, key, revision, everyMs]));
  return { data: patientId ? data : null, failed, reload: () => setRevision((value) => value + 1) };
}
