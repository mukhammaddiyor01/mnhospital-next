// Clinical records and private messages: validated here, kept only in screen state.
export interface Report {
  id: string;
  serviceName: string | null;
  visitAt: string | null;
  createdAt: string | null;
  diagnosis: string | null;
  symptoms: string | null;
  observations: string | null;
  recommendation: string | null;
  medication: string | null;
  followUp: string | null;
  followUpDate: string | null;
}

export interface Conversation {
  id: string;
  name: string;
  lastMessageAt: string | null;
}

export interface Message {
  id: string;
  mine: boolean;
  unread: boolean;
  text: string;
  createdAt: string | null;
}

const invalid = () => new Error('Invalid response');
const text = (value: unknown) => (typeof value === 'string' && value.trim() ? value : null);
const id = (value: unknown) => {
  const result = text(value);
  if (!result) throw invalid();
  return result;
};
const list = (value: unknown): Record<string, any>[] => {
  const items = (value as { list?: unknown } | null)?.list;
  if (!Array.isArray(items)) throw invalid();
  return items;
};

export const parseReports = (value: unknown): Report[] => list(value).map((item) => ({
  id: id(item._id),
  serviceName: text(item.serviceName),
  visitAt: text(item.visitAt),
  createdAt: text(item.createdAt),
  diagnosis: text(item.docReportDiagnosis),
  symptoms: text(item.docReportSymptoms),
  observations: text(item.docReportObservations),
  recommendation: text(item.docReportRecommendation),
  medication: text(item.docReportMedication),
  followUp: text(item.docReportFollowUp),
  followUpDate: text(item.docReportFollowUpDate),
}));

export function parseConversation(item: any): Conversation {
  const other = (Array.isArray(item?.participants) ? item.participants : []).find((one: any) => one?.participantType !== 'PATIENT');
  return { id: id(item?._id), name: text(other?.displayName) ?? '—', lastMessageAt: text(item.lastMessageAt) };
}
export const parseConversations = (value: unknown) => list(value).map(parseConversation);

// The server returns the newest first; a chat reads oldest to newest.
export const parseMessages = (value: unknown): Message[] => list(value).map((item) => ({
  id: id(item._id),
  mine: item.senderType === 'PATIENT',
  unread: item.senderType !== 'PATIENT' && !item.readAt,
  text: String(item.messageContent ?? ''),
  createdAt: text(item.createdAt),
})).reverse();

export const MESSAGE_MAX = 2000;

export interface Payment {
  id: string;
  provider: string;
  status: string;
  amount: number | null;
  currency: string;
  createdAt: string | null;
}

export const parsePayments = (value: unknown): Payment[] => list(value).map((item) => ({
  id: id(item._id),
  provider: String(item.paymentProvider ?? ''),
  status: String(item.paymentStatus ?? ''),
  amount: typeof item.paymentAmount === 'number' ? item.paymentAmount : null,
  currency: String(item.paymentCurrency ?? ''),
  createdAt: text(item.createdAt),
}));
