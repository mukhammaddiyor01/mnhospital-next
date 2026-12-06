import { useFocusEffect } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { fetchOrders } from '../booking/bookingApi';
import type { Order } from '../booking/bookingModel';
import { fetchAccount, type Account } from './accountApi';
import { failureOf, useSession } from './SessionProvider';
import { useAppointmentCancellation } from './useAppointmentCancellation';

export function useAccountViewModel() {
  const { controller, patientId } = useSession();
  const [account, setAccount] = useState<Account | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [failed, setFailed] = useState(false);
  const activeRequest = useRef<AbortController | null>(null);
  const focused = useRef(false);

  const reload = useCallback(() => {
    if (!focused.current || !patientId) return;
    activeRequest.current?.abort();
    const request = new AbortController();
    activeRequest.current = request;
    setFailed(false);

    controller.accessTokenFor(patientId)
      .then((token) => Promise.all([
        fetchAccount(token, request.signal),
        fetchOrders(token, request.signal),
      ]))
      .then(([nextAccount, nextOrders]) => {
        if (request.signal.aborted) return;
        setAccount(nextAccount);
        setOrders(nextOrders);
      })
      .catch((cause: unknown) => {
        if (request.signal.aborted) return;
        if (failureOf(cause) === 'rejected') void controller.expireIfPatient(patientId);
        else setFailed(true);
      })
      .finally(() => {
        if (activeRequest.current === request) activeRequest.current = null;
      });
  }, [controller, patientId]);

  useFocusEffect(useCallback(() => {
    focused.current = true;
    reload();
    return () => {
      focused.current = false;
      activeRequest.current?.abort();
      activeRequest.current = null;
    };
  }, [reload]));

  const cancellation = useAppointmentCancellation(reload);
  return { account, orders, failed, reload, ...cancellation };
}
