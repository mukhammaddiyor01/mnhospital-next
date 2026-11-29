import { createRequestSignal, publicApiUrl } from '../catalog/catalogApi';
import { SessionError } from './sessionModel';

export interface Account {
  name: string;
  phone: string | null;
  mail: string | null;
  appointments: { id: string; code: string; status: string; startsAt: string }[];
  total: number;
}

const QUERY = `query($input: AppointmentInquiry!) {
  getMyMemberProfile { memberNick memberFullName memberPhone memberMail }
  getMyAppointments(input: $input) { list { _id appointmentCode appointmentStatus startsAt } metaCounter { total } }
}`;

const text = (value: unknown) => (typeof value === 'string' && value.trim() ? value.trim() : null);

export function parseAccount(body: unknown): Account {
  const result = (body ?? {}) as { data?: Record<string, any> | null; errors?: { code?: string; extensions?: { code?: string } }[] };
  // The server formats the code at the top level of each error.
  if (result.errors?.some((error) => (error.code ?? error.extensions?.code) === 'UNAUTHENTICATED')) throw new SessionError('rejected');
  const profile = result.data?.getMyMemberProfile;
  const list = result.data?.getMyAppointments?.list;
  const name = text(profile?.memberFullName) ?? text(profile?.memberNick);
  if (result.errors || !name || !Array.isArray(list)) throw new SessionError('unavailable');
  return {
    name,
    phone: text(profile.memberPhone),
    mail: text(profile.memberMail),
    appointments: list.map((item) => {
      if (!text(item?._id) || !text(item.startsAt)) throw new SessionError('unavailable');
      return { id: item._id, code: text(item.appointmentCode) ?? '', status: text(item.appointmentStatus) ?? '', startsAt: item.startsAt };
    }),
    total: result.data!.getMyAppointments.metaCounter?.[0]?.total ?? list.length,
  };
}

// The server derives the patient from the access token; no id is sent.
export async function fetchAccount(accessToken: string, signal: AbortSignal): Promise<Account> {
  const request = createRequestSignal(signal);
  try {
    const response = await fetch(publicApiUrl(process.env.EXPO_PUBLIC_API_URL), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Apollo-Require-Preflight': 'true', Authorization: `Bearer ${accessToken}` },
      credentials: 'omit',
      body: JSON.stringify({ query: QUERY, variables: { input: { page: 1, limit: 10 } } }),
      signal: request.signal,
    });
    if (response.status === 401) throw new SessionError('rejected');
    if (!response.ok) throw new SessionError('unavailable');
    return parseAccount(await response.json());
  } catch (cause) {
    throw cause instanceof SessionError ? cause : new SessionError('unavailable');
  } finally {
    request.dispose();
  }
}
