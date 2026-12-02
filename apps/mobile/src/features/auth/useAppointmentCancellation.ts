import { useRef, useState } from 'react';
import { cancelAppointment } from './accountApi';
import { failureOf, useSession } from './SessionProvider';

export function useAppointmentCancellation(onSuccess: () => void) {
  const { controller } = useSession();
  const inFlight = useRef(false);
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  const cancel = async (appointmentId: string) => {
    if (inFlight.current) return;
    inFlight.current = true;
    setCancellingId(appointmentId);
    setFailed(false);
    try {
      const token = await controller.accessToken();
      await cancelAppointment(token, appointmentId);
      onSuccess();
    } catch (cause) {
      if (failureOf(cause) === 'rejected') controller.expire();
      else setFailed(true);
    } finally {
      inFlight.current = false;
      setCancellingId(null);
    }
  };

  return { cancel, cancellingId, cancelFailed: failed };
}
