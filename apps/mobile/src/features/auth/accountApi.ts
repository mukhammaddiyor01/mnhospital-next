import { authorizedQuery, readData } from './authorizedQuery';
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
  const data = readData(body);
  const profile = data.getMyMemberProfile;
  const list = data.getMyAppointments?.list;
  const name = text(profile?.memberFullName) ?? text(profile?.memberNick);
  if (!name || !Array.isArray(list)) throw new SessionError('unavailable');
  return {
    name,
    phone: text(profile.memberPhone),
    mail: text(profile.memberMail),
    appointments: list.map((item) => {
      if (!text(item?._id) || !text(item.startsAt)) throw new SessionError('unavailable');
      return { id: item._id, code: text(item.appointmentCode) ?? '', status: text(item.appointmentStatus) ?? '', startsAt: item.startsAt };
    }),
    total: data.getMyAppointments.metaCounter?.[0]?.total ?? list.length,
  };
}

export async function fetchAccount(accessToken: string, signal: AbortSignal): Promise<Account> {
  return parseAccount({ data: await authorizedQuery(accessToken, QUERY, { input: { page: 1, limit: 10 } }, signal) });
}

export async function cancelAppointment(accessToken: string, appointmentId: string): Promise<void> {
  await authorizedQuery(accessToken,
    'mutation($id: String!) { cancelAppointment(appointmentId: $id) { _id } }',
    { id: appointmentId });
}

export async function updatePhone(accessToken: string, patientId: string, phone: string): Promise<void> {
  const data = await authorizedQuery(accessToken,
    'mutation($input: MemberUpdate!) { updateMember(input: $input) { memberPhone } }',
    { input: { _id: patientId, memberPhone: phone } });
  if (data.updateMember?.memberPhone !== phone) throw new SessionError('unavailable');
}
