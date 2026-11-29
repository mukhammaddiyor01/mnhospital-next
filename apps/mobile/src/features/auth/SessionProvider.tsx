import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { sessionApi } from './sessionApi';
import { createSessionController } from './sessionController';
import { SessionError, type SessionFailure } from './sessionModel';
import { secureSessionStorage } from './sessionStorage';

interface SessionValue {
  patientId: string | null;
  restoring: boolean;
  restoreFailed: boolean;
  retry: () => void;
  controller: ReturnType<typeof createSessionController>;
}

const SessionContext = createContext<SessionValue | null>(null);

export const failureOf = (cause: unknown): SessionFailure =>
  (cause instanceof SessionError ? cause.reason : 'unavailable');

export function SessionProvider({ children }: { children: ReactNode }) {
  const [patientId, setPatientId] = useState<string | null>(null);
  const [restoring, setRestoring] = useState(true);
  const [restoreFailed, setRestoreFailed] = useState(false);
  const controller = useMemo(() => createSessionController(sessionApi, secureSessionStorage, setPatientId), []);

  const restore = () => {
    setRestoring(true);
    setRestoreFailed(false);
    controller.restore()
      // A rejected session is already cleared; anything else keeps it for a retry.
      .catch((cause: unknown) => setRestoreFailed(failureOf(cause) !== 'rejected'))
      .finally(() => setRestoring(false));
  };
  useEffect(restore, []);

  return (
    <SessionContext.Provider value={{ patientId, restoring, restoreFailed, retry: restore, controller }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession(): SessionValue {
  const value = useContext(SessionContext);
  if (!value) throw new Error('SessionProvider is missing');
  return value;
}
