import { createRequestSignal, publicApiUrl } from '../catalog/catalogApi';
import type { prepareRegistration } from './registrationModel';

type RegistrationInput = NonNullable<ReturnType<typeof prepareRegistration>['input']>;

// Web signup may set a browser cookie. Ask native fetch to omit cookies, then require a separate native login.
export async function registerPatient(input: RegistrationInput, signal: AbortSignal): Promise<void> {
  const request = createRequestSignal(signal);
  try {
    const response = await fetch(publicApiUrl(process.env.EXPO_PUBLIC_API_URL), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Apollo-Require-Preflight': 'true' },
      credentials: 'omit',
      body: JSON.stringify({
        query: 'mutation RegisterPatient($input: MemberInput!) { signup(input: $input) { _id } }',
        variables: { input },
      }),
      signal: request.signal,
    });
    if (!response.ok) throw new Error('Registration not confirmed');
    const body: unknown = await response.json();
    if (!body || typeof body !== 'object') throw new Error('Registration not confirmed');
    const result = body as { data?: { signup?: { _id?: unknown } }; errors?: unknown };
    if (result.errors || typeof result.data?.signup?._id !== 'string' || !result.data.signup._id) {
      throw new Error('Registration not confirmed');
    }
  } finally {
    request.dispose();
  }
}
