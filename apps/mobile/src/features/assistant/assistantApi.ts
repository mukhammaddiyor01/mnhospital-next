import { createRequestSignal, publicApiUrl } from '../catalog/catalogApi';

export type AssistantFailure = 'NOT_CONFIGURED' | 'RATE_LIMITED' | 'UNAVAILABLE';
export type AssistantReply = { ok: true; text: string } | { ok: false; reason: AssistantFailure };

export const QUESTION_MAX = 1000;
const unavailable: AssistantReply = { ok: false, reason: 'UNAVAILABLE' };

export function parseReply(body: unknown): AssistantReply {
  const reply = (body as { data?: { askHospitalAssistant?: { status?: unknown; text?: unknown } } } | null)
    ?.data?.askHospitalAssistant;
  if (reply?.status === 'READY' && typeof reply.text === 'string' && reply.text) return { ok: true, text: reply.text };
  if (reply?.status === 'NOT_CONFIGURED' || reply?.status === 'RATE_LIMITED') return { ok: false, reason: reply.status };
  return unavailable;
}

// Anonymous, one question per request. Questions and answers are never logged or stored.
export async function askAssistant(question: string, language: 'EN' | 'KR' | 'UZ', signal: AbortSignal): Promise<AssistantReply> {
  const text = question.trim().slice(0, QUESTION_MAX);
  if (!text) return unavailable;
  let request: ReturnType<typeof createRequestSignal> | undefined;
  try {
    const url = publicApiUrl(process.env.EXPO_PUBLIC_API_URL);
    request = createRequestSignal(signal, 30_000);
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'omit',
      body: JSON.stringify({
        query: 'mutation($input: AskHospitalAssistantInput!) { askHospitalAssistant(input: $input) { status text } }',
        variables: { input: { text, language } },
      }),
      signal: request.signal,
    });
    return response.ok ? parseReply(await response.json()) : unavailable;
  } catch {
    return unavailable;
  } finally {
    request?.dispose();
  }
}
