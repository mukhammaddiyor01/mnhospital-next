import { createRequestSignal, publicApiUrl } from '../catalog/catalogApi';
import { SessionError } from './sessionModel';

export function readData(body: unknown): Record<string, any> {
  const result = (body ?? {}) as { data?: Record<string, any> | null; errors?: { code?: string; extensions?: { code?: string } }[] };
  // The server formats the code at the top level of each error.
  if (result.errors?.some((error) => (error.code ?? error.extensions?.code) === 'UNAUTHENTICATED')) throw new SessionError('rejected');
  if (result.errors || !result.data) throw new SessionError('unavailable');
  return result.data;
}

// The server derives the patient from the access token. Variables and errors are never logged.
export async function authorizedQuery(accessToken: string, query: string, variables: Record<string, unknown>,
  signal: AbortSignal = new AbortController().signal): Promise<Record<string, any>> {
  const request = createRequestSignal(signal);
  try {
    const response = await fetch(publicApiUrl(process.env.EXPO_PUBLIC_API_URL), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Apollo-Require-Preflight': 'true', Authorization: `Bearer ${accessToken}` },
      credentials: 'omit',
      body: JSON.stringify({ query, variables }),
      signal: request.signal,
    });
    if (response.status === 401) throw new SessionError('rejected');
    if (!response.ok) throw new SessionError('unavailable');
    return readData(await response.json());
  } catch (cause) {
    throw cause instanceof SessionError ? cause : new SessionError('unavailable');
  } finally {
    request.dispose();
  }
}
