import { useFocusEffect } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { failureOf, useSession } from '../auth/SessionProvider';
import { applyPromo, cancelOrder, chooseCash, fetchCheckout } from './checkoutApi';
import type { Checkout } from './checkoutModel';

export function useCheckout(orderId: string) {
  const { controller, patientId } = useSession();
  const [checkout, setCheckout] = useState<Checkout | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [actionFailed, setActionFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);

  const fail = (cause: unknown, show: (value: boolean) => void) => {
    if (failureOf(cause) === 'rejected' && patientId) void controller.expireIfPatient(patientId);
    else show(true);
  };
  const load = useCallback(async (signal?: AbortSignal) => {
    if (!patientId) return;
    setLoadFailed(false);
    try {
      const result = await fetchCheckout(await controller.accessTokenFor(patientId), orderId, signal);
      if (!signal?.aborted) setCheckout(result);
    } catch (cause) {
      if (!signal?.aborted) fail(cause, setLoadFailed);
    }
  }, [controller, orderId, patientId]);
  // Reload on return, for example after paying on the website.
  useFocusEffect(useCallback(() => {
    const abort = new AbortController();
    load(abort.signal);
    return () => abort.abort();
  }, [load]));

  // The server state is read again after every change, whether it succeeded or not.
  const act = async (change: (token: string) => Promise<void>) => {
    if (lock.current || !patientId) return false;
    lock.current = true;
    setBusy(true);
    setActionFailed(false);
    let done = false;
    try {
      await change(await controller.accessTokenFor(patientId));
      done = true;
    } catch (cause) {
      fail(cause, setActionFailed);
    }
    await load();
    lock.current = false;
    setBusy(false);
    return done;
  };

  return {
    checkout, loadFailed, actionFailed, busy,
    refresh: () => load(),
    confirmCash: () => act((token) => chooseCash(token, orderId)),
    cancel: () => act((token) => cancelOrder(token, orderId)),
    setPromo: (code: string | null) => act((token) => applyPromo(token, orderId, code)),
  };
}
