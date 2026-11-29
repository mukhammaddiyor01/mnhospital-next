import { createRequestSignal, publicApiUrl } from '../catalog/catalogApi';
import { failureFor, parseSession, SessionError } from './sessionModel';
import type { SessionApi } from './sessionController';

async function post(route: 'login' | 'refresh' | 'logout', body: Record<string, string>): Promise<unknown> {
  const request = createRequestSignal(new AbortController().signal);
  try {
    // The server rejects cookies and Origin on these routes.
    const response = await fetch(new URL(`/backend/mobile/session/${route}`, publicApiUrl(process.env.EXPO_PUBLIC_API_URL)).toString(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'omit',
      body: JSON.stringify(body),
      signal: request.signal,
    });
    if (!response.ok) throw new SessionError(failureFor(response.status));
    return await response.json();
  } catch (cause) {
    throw cause instanceof SessionError ? cause : new SessionError('unavailable');
  } finally {
    request.dispose();
  }
}

export const sessionApi: SessionApi = {
  login: async (memberNick, memberPassword) => parseSession(await post('login', { memberNick, memberPassword })),
  refresh: async ({ patientId, refreshToken, accessToken }) =>
    parseSession(await post('refresh', { refreshToken, previousAccessToken: accessToken }), patientId),
  logout: async ({ refreshToken, accessToken }) => {
    await post('logout', { refreshToken, previousAccessToken: accessToken });
  },
};
