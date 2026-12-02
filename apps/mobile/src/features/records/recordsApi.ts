import { authorizedQuery } from '../auth/authorizedQuery';
import { parseConversation, parseConversations, parseMessages, parsePayments, parseReports } from './recordsModel';

const CONVERSATION = '_id participants { participantType displayName } lastMessageAt';
const page = { page: 1, limit: 20 };

export async function fetchReports(token: string, signal?: AbortSignal) {
  const data = await authorizedQuery(token, `query($input: DoctorReportInquiry!) { getMyPatientReports(input: $input) {
    list { _id serviceName visitAt createdAt docReportDiagnosis docReportSymptoms docReportObservations
      docReportRecommendation docReportMedication docReportFollowUp docReportFollowUpDate } } }`, { input: page }, signal);
  return parseReports(data.getMyPatientReports);
}

export async function fetchConversations(token: string, signal?: AbortSignal) {
  const data = await authorizedQuery(token,
    `query($input: ChatInquiry!) { getMyConversations(input: $input) { list { ${CONVERSATION} } } }`, { input: page }, signal);
  return parseConversations(data.getMyConversations);
}

export async function startConversation(token: string, doctorId: string) {
  const data = await authorizedQuery(token,
    `mutation($input: StartDirectConversationInput!) { startDirectConversation(input: $input) { ${CONVERSATION} } }`,
    { input: { targetType: 'DOCTOR', targetId: doctorId } });
  return parseConversation(data.startDirectConversation);
}

// shortcut: only the latest 20 messages, add paging when conversations grow.
export async function fetchMessages(token: string, conversationId: string, signal?: AbortSignal) {
  const data = await authorizedQuery(token, `query($conversationId: String!, $input: ChatInquiry!) {
    getMyMessages(conversationId: $conversationId, input: $input) { list { _id senderType messageContent readAt createdAt } } }`,
  { conversationId, input: page }, signal);
  return parseMessages(data.getMyMessages);
}

export async function sendMessage(token: string, conversationId: string, messageContent: string) {
  await authorizedQuery(token, `mutation($conversationId: String!, $input: SendDirectMessageInput!) {
    sendDirectMessage(conversationId: $conversationId, input: $input) { _id } }`,
  { conversationId, input: { messageContent } });
}

export async function markRead(token: string, conversationId: string) {
  await authorizedQuery(token, 'mutation($conversationId: String!) { markMyMessagesRead(conversationId: $conversationId) }',
    { conversationId });
}

export async function fetchPayments(token: string, signal?: AbortSignal) {
  const data = await authorizedQuery(token, `query($input: PaymentInquiry!) { getMyPayments(input: $input) {
    list { _id paymentProvider paymentStatus paymentAmount paymentCurrency createdAt } } }`, { input: page }, signal);
  return parsePayments(data.getMyPayments);
}
