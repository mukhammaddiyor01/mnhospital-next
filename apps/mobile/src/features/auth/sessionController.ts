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
  let rotating: Promise<Session> | null = null;

  const drop = async () => {
    generation += 1;
    session = null;
    onChange(null);
    await storage.clear().catch(() => {});
  };

  // Persist before use: a rotated credential that was not saved can never be retried.
  const keep = async (next: Session, owner: number) => {
    if (owner !== generation) throw new SessionError('rejected');
    try {
      await storage.write(next);
    } catch {
      await drop();
      throw new SessionError('rejected');
    }
    if (owner !== generation) {
      await storage.clear().catch(() => {});
      throw new SessionError('rejected');
    }
    session = next;
    return next;
  };

  const rotate = () => {
    if (rotating) return rotating;
    const current = session;
    const owner = generation;
    if (!current) return Promise.reject(new SessionError('rejected'));
    rotating = api.refresh(current)
      .then((next) => keep(next, owner))
      .catch(async (cause: unknown) => {
        if (owner === generation && cause instanceof SessionError && cause.reason === 'rejected') await drop();
        throw cause;
      })
      .finally(() => { rotating = null; });
    return rotating;
  };

  const getAccessToken = async () => {
    if (!session) throw new SessionError('rejected');
    return (expiresSoon(session, now()) ? await rotate() : session).accessToken;
  };

  return {
    // Private data is shown only after the server accepts the stored credentials.
    async restore() {
      const owner = generation;
      const stored = await storage.read().catch(() => null);
      if (!stored || owner !== generation) return onChange(null);
      session = stored;
      const next = await rotate();
      onChange(next.patientId);
    },
    async login(nick: string, password: string) {
      await drop();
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
    // Local sign-out is immediate; server revocation is attempted and not claimed if it fails.
    async logout() {
      const current = session;
      await drop();
      if (current) await api.logout(current).catch(() => {});
    },
    expire: drop,
  };
}
