import { expiresSoon, SessionError, type Session } from './sessionModel';

export interface SessionApi {
  login: (nick: string, password: string) => Promise<Session>;
  refresh: (session: Session) => Promise<Session>;
  logout: (session: Session) => Promise<void>;
}
export interface SessionStorage {
  read: () => Promise<Session | null>;
  write: (session: Session) => Promise<void>;
  clear: () => Promise<void>;
}

// Owns the single stored session. Refresh is serialized because reusing a rotated credential
// revokes the whole session on the server.
export function createSessionController(api: SessionApi, storage: SessionStorage, onChange: (patientId: string | null) => void,
  now: () => number = Date.now) {
  let session: Session | null = null;
  let generation = 0;
  let rotating: { owner: number; promise: Promise<Session> } | null = null;
  let storageTail: Promise<void> = Promise.resolve();
  // A rejected credential must be deleted before another restore can use storage.
  let cleanupPending = false;

  // A late write from an old session must finish before the new session is cleared or saved.
  const useStorage = <T,>(operation: () => Promise<T>): Promise<T> => {
    const result = storageTail.then(operation, operation);
    storageTail = result.then(() => {}, () => {});
    return result;
  };

  const drop = async () => {
    const owner = ++generation;
    session = null;
    rotating = null;
    onChange(null);
    try {
      await useStorage(() => storage.clear());
      if (owner === generation) cleanupPending = false;
      return true;
    } catch {
      if (owner === generation) cleanupPending = true;
      // A newer account transition owns its own serialized deletion attempt.
      return owner !== generation;
    }
  };

  // User-requested account changes must not complete while an old credential remains stored.
  const clearStoredSession = async () => {
    const current = session;
    const owner = ++generation;
    session = null;
    rotating = null;
    try {
      await useStorage(() => storage.clear());
    } catch {
      if (owner === generation) session = current;
      throw new SessionError('unavailable');
    }
    if (owner === generation) {
      cleanupPending = false;
      onChange(null);
    }
    return current;
  };

  // Persist before use: a rotated credential that was not saved can never be retried.
  const keep = async (next: Session, owner: number) => {
    if (owner !== generation) throw new SessionError('rejected');
    try {
      await useStorage(() => storage.write(next));
    } catch {
      if (owner === generation && !(await drop())) throw new SessionError('unavailable');
      throw new SessionError('rejected');
    }
    if (owner !== generation) throw new SessionError('rejected');
    session = next;
    return next;
  };

  const rotate = () => {
    const current = session;
    const owner = generation;
    if (rotating?.owner === owner) return rotating.promise;
    if (!current) return Promise.reject(new SessionError('rejected'));
    const promise = api.refresh(current)
      .then((next) => keep(next, owner))
      .catch(async (cause: unknown) => {
        if (owner === generation && cause instanceof SessionError && cause.reason === 'rejected' && !(await drop())) {
          throw new SessionError('unavailable');
        }
        throw cause;
      })
      .finally(() => { if (rotating?.promise === promise) rotating = null; });
    rotating = { owner, promise };
    return promise;
  };

  const getAccessToken = async () => {
    const current = session;
    const owner = generation;
    if (!current) throw new SessionError('rejected');
    const active = expiresSoon(current, now()) ? await rotate() : current;
    if (owner !== generation || session?.patientId !== active.patientId) throw new SessionError('rejected');
    return active.accessToken;
  };

  return {
    // Private data is shown only after the server accepts the stored credentials.
    async restore() {
      const owner = generation;
      if (cleanupPending) {
        try {
          await useStorage(() => storage.clear());
        } catch {
          if (owner === generation) throw new SessionError('unavailable');
          return;
        }
        if (owner === generation) {
          cleanupPending = false;
          onChange(null);
        }
        return;
      }
      let stored: Session | null;
      try {
        stored = await useStorage(() => storage.read());
      } catch {
        if (owner !== generation) return;
        throw new SessionError('unavailable');
      }
      if (owner !== generation) return;
      if (!stored) return onChange(null);
      session = stored;
      const next = await rotate();
      onChange(next.patientId);
    },
    async login(nick: string, password: string) {
      await clearStoredSession();
      const owner = generation;
      const next = await keep(await api.login(nick, password), owner);
      onChange(next.patientId);
    },
    accessToken: getAccessToken,
    async accessTokenFor(patientId: string) {
      if (session?.patientId !== patientId) throw new SessionError('rejected');
      const owner = generation;
      const token = await getAccessToken();
      if (owner !== generation || session?.patientId !== patientId) throw new SessionError('rejected');
      return token;
    },
    async expireIfPatient(patientId: string) {
      if (session?.patientId === patientId) await drop();
    },
    // Local sign-out is complete only after storage deletion; server revocation is best effort.
    async logout() {
      const current = await clearStoredSession();
      if (current) await api.logout(current).catch(() => {});
    },
    expire: drop,
  };
}
