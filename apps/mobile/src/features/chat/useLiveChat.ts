import { useFocusEffect } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { useSession } from '../auth/SessionProvider';
import { publicApiUrl } from '../catalog/catalogApi';
import { chatUrl, mergeMessages, parsePacket, type ChatMessage } from './chatModel';

// One socket while the screen is focused. The token goes in the URL because the server reads it there.
export function useLiveChat() {
  const { patientId, controller } = useSession();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [online, setOnline] = useState<number | null>(null);
  const [connected, setConnected] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const socket = useRef<WebSocket | null>(null);
  const pending = useRef<{ id: string; timer: ReturnType<typeof setTimeout>; done: () => void } | null>(null);

  const settle = (ok: boolean) => {
    const current = pending.current;
    if (!current) return;
    clearTimeout(current.timer);
    pending.current = null;
    setSending(false);
    setFailed(!ok);
    if (ok) current.done();
  };

  useFocusEffect(useCallback(() => {
    let stopped = false;
    let retry: ReturnType<typeof setTimeout> | undefined;
    setMessages([]);
    const connect = async () => {
      const token = patientId ? await controller.accessTokenFor(patientId).catch(() => null) : null;
      if (stopped) return;
      const client = new WebSocket(chatUrl(publicApiUrl(process.env.EXPO_PUBLIC_API_URL), token));
      socket.current = client;
      client.onmessage = ({ data }) => {
        const packet = parsePacket(data);
        if (stopped || !packet) return;
        if (packet.event === 'getMessages') {
          setConnected(true);
          setMessages((current) => mergeMessages(packet.list, current));
        }
        if (packet.event === 'message') setMessages((current) => mergeMessages(current, [packet.data]));
        if (packet.event === 'info') setOnline(packet.totalClients);
        if (packet.event === 'messageSent' && packet.requestId === pending.current?.id) settle(true);
        if (packet.event === 'error' && (!packet.requestId || packet.requestId === pending.current?.id)) settle(false);
      };
      client.onclose = () => {
        if (stopped) return;
        settle(false);
        setConnected(false);
        retry = setTimeout(connect, 3000);
      };
    };
    connect().catch(() => setFailed(true));
    return () => {
      stopped = true;
      if (retry) clearTimeout(retry);
      settle(false);
      setConnected(false);
      socket.current?.close();
      socket.current = null;
    };
  }, [patientId, controller]));

  // No automatic resend: an unacknowledged message may already be saved.
  const send = (text: string, done: () => void) => {
    const content = text.trim();
    if (!content || pending.current || !connected || !socket.current) return;
    const id = `${Date.now().toString(36)}-${Math.floor(Math.random() * 1e9).toString(36)}`;
    pending.current = { id, done, timer: setTimeout(() => settle(false), 15_000) };
    setSending(true);
    setFailed(false);
    socket.current.send(JSON.stringify({ event: 'message', data: { text: content, requestId: id } }));
  };

  return { messages, online, connected, sending, failed, send };
}
