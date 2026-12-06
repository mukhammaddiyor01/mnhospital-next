import { useRef, useState } from 'react';
import { cancelAppointment } from './accountApi';
import { failureOf, useSession } from './SessionProvider';

export function useAppointmentCancellation(onSuccess: () => void) {
  const { controller, patientId } = useSession();
  const inFlight = useRef(false);
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  const cancel = async (appointmentId: string) => {
    if (inFlight.current || !patientId) return;
    const owner = patientId;
    inFlight.current = true;
    setCancellingId(appointmentId);
    setFailed(false);
    try {
      const token = await controller.accessTokenFor(owner);
      await cancelAppointment(token, appointmentId);
      onSuccess();
    } catch (cause) {
      if (failureOf(cause) === 'rejected') await controller.expireIfPatient(owner);
      else setFailed(true);
    } finally {
      inFlight.current = false;
      setCancellingId(null);
    }
  };

  return { cancel, cancellingId, cancelFailed: failed };
}
