// Pure types and validation for the native patient session. No network or storage here.
export interface Session {
  patientId: string;
  accessToken: string;
  refreshToken: string;
  accessExpiresAt: string;
}

// `rejected`: sign in again. `unavailable`: keep the stored session and retry later.
export type SessionFailure = 'rejected' | 'throttled' | 'disabled' | 'unavailable';
export class SessionError extends Error {
  constructor(readonly reason: SessionFailure) {
    super(reason);
  }
}

const filled = (value: unknown): value is string => typeof value === 'string' && value.length > 0;

export function parseSession(value: unknown, patientId?: string): Session {
  const data = (value && typeof value === 'object' ? value : {}) as Record<string, unknown>;
  const id = patientId ?? data.patientId;
  const { accessToken, refreshToken, accessExpiresAt } = data;
  if (!filled(id) || !filled(accessToken) || !filled(refreshToken) || !filled(accessExpiresAt)
    || Number.isNaN(Date.parse(accessExpiresAt))) throw new SessionError('unavailable');
  return { patientId: id, accessToken, refreshToken, accessExpiresAt };
}

// 400 on refresh also means the stored credentials are unusable. 403 is a transport rule, not a bad password.
export function failureFor(status: number): SessionFailure {
  if (status === 400 || status === 401) return 'rejected';
  if (status === 429) return 'throttled';
  if (status === 404) return 'disabled';
  return 'unavailable';
}

export const expiresSoon = (session: Session, now: number, margin = 60_000) =>
  Date.parse(session.accessExpiresAt) - now < margin;
