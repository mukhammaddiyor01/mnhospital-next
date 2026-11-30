// Wire format of the website's public hospital chat.
export interface ChatMessage {
  id: string;
  text: string;
  name: string;
  role: string;
  createdAt: string;
}

export type ChatPacket =
  | { event: 'getMessages'; list: ChatMessage[] }
  | { event: 'message'; data: ChatMessage }
  | { event: 'messageSent'; requestId: string }
  | { event: 'info'; totalClients: number }
  | { event: 'error'; requestId: string | null };

export const CHAT_MAX = 500;

export function chatUrl(apiUrl: string, token: string | null): string {
  const url = new URL(apiUrl);
  if (url.protocol !== 'https:') throw new Error('Chat requires HTTPS');
  return `wss://${url.host}/${token ? `?token=${encodeURIComponent(token)}` : ''}`;
}

const isMessage = (value: any): value is ChatMessage =>
  typeof value?.id === 'string' && typeof value.text === 'string' && typeof value.name === 'string' && typeof value.createdAt === 'string';

// Unknown or malformed frames are ignored so the conversation stays usable.
export function parsePacket(raw: unknown): ChatPacket | null {
  let data: any;
  try {
    data = JSON.parse(String(raw));
  } catch {
    return null;
  }
  if (data?.event === 'getMessages' && Array.isArray(data.list)) return { event: 'getMessages', list: data.list.filter(isMessage) };
  if (data?.event === 'message' && isMessage(data.data)) return { event: 'message', data: data.data };
  if (data?.event === 'messageSent' && typeof data.requestId === 'string') return { event: 'messageSent', requestId: data.requestId };
  if (data?.event === 'info' && typeof data.totalClients === 'number') return { event: 'info', totalClients: data.totalClients };
  if (data?.event === 'error') return { event: 'error', requestId: typeof data.requestId === 'string' ? data.requestId : null };
  return null;
}

export function mergeMessages(...lists: ChatMessage[][]): ChatMessage[] {
  const unique = new Map<string, ChatMessage>();
  for (const list of lists) for (const message of list) unique.set(message.id, message);
  return [...unique.values()].sort((a, b) => a.createdAt.localeCompare(b.createdAt) || a.id.localeCompare(b.id)).slice(-50);
}
