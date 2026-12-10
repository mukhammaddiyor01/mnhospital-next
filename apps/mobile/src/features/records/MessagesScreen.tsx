import { router, useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput } from 'react-native';
import { radius, spacing, type } from '@mnhospital/design-tokens';
import { Body, Button } from '../../ui/components';
import { GlassSurface } from '../../ui/glass';
import { useTheme } from '../../ui/theme';
import { failureOf, useSession } from '../auth/SessionProvider';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';
import { Loading, PrivatePage } from './PrivatePage';
import { fetchConversations, fetchMessages, markRead, sendMessage } from './recordsApi';
import { MESSAGE_MAX } from './recordsModel';
import { usePrivate } from './usePrivate';

function Conversations() {
  const theme = useTheme();
  const { t, locale } = useMobileLocalization();
  const { data, failed, reload } = usePrivate(fetchConversations, 'conversations');
  return (
    <>
      <Loading pending={!data} failed={failed} onRetry={reload} />
      {data?.length === 0 && <Body muted>{t('records.noMessages')}</Body>}
      {data?.map((item) => (
        <Pressable accessibilityRole="link" key={item.id} onPress={() => router.push(`/messages/${item.id}`)}>
          <GlassSurface style={styles.card}>
            <Text style={[styles.heading, { color: theme.navy }]}>{item.name}</Text>
            {item.lastMessageAt && <Body muted>{new Date(item.lastMessageAt).toLocaleString(locale)}</Body>}
          </GlassSurface>
        </Pressable>
      ))}
      <Button secondary label={t('footer.findDoctor')} onPress={() => router.navigate('/doctors')} />
    </>
  );
}

function Chat({ conversationId }: { conversationId: string }) {
  const theme = useTheme();
  const { t, locale } = useMobileLocalization();
  const { controller, patientId } = useSession();
  const { data, failed, reload } = usePrivate(async (token, signal) => {
    const messages = await fetchMessages(token, conversationId, signal);
    // Opening the chat reads it; a failure here must not hide the messages.
    if (messages.some((message) => message.unread)) await markRead(token, conversationId).catch(() => {});
    return messages;
  }, conversationId, 10_000);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [unconfirmed, setUnconfirmed] = useState(false);
  const lock = useRef(false);

  // No automatic retry: a lost response may still have been delivered.
  const send = async () => {
    const content = draft.trim();
    if (!content || lock.current || !patientId) return;
    const owner = patientId;
    lock.current = true;
    setSending(true);
    setUnconfirmed(false);
    try {
      await sendMessage(await controller.accessTokenFor(owner), conversationId, content);
      setDraft('');
    } catch (cause) {
      if (failureOf(cause) === 'rejected') void controller.expireIfPatient(owner);
      else setUnconfirmed(true);
    }
    lock.current = false;
    setSending(false);
    reload();
  };

  return (
    <>
      <TextInput accessibilityLabel={t('records.write')} maxLength={MESSAGE_MAX} multiline onChangeText={setDraft}
        placeholder={t('records.write')} placeholderTextColor={theme.muted}
        style={[styles.input, { color: theme.text, borderColor: theme.line, backgroundColor: theme.card }]} value={draft} />
      {unconfirmed && <Text accessibilityRole="alert" style={[styles.body, { color: theme.text }]}>{t('records.unconfirmed')}</Text>}
      {sending ? <ActivityIndicator accessibilityLabel={t('common.loading')} color={theme.primary} />
        : <Button label={t('chat.send')} onPress={send} />}
      <Loading pending={!data} failed={failed} onRetry={reload} />
      {data?.length === 0 && <Body muted>{t('records.noMessages')}</Body>}
      {data && [...data].reverse().map((message) => (
        <GlassSurface key={message.id} style={[styles.bubble, message.mine ? styles.mine : styles.theirs]}>
          <Text selectable style={[styles.body, { color: theme.text }]}>{message.text}</Text>
          {message.createdAt && <Text style={[styles.small, { color: theme.muted }]}>{new Date(message.createdAt).toLocaleString(locale)}</Text>}
        </GlassSurface>
      ))}
    </>
  );
}

export function MessagesScreen() {
  const { t } = useMobileLocalization();
  return <PrivatePage title={t('records.messages')}><Conversations /></PrivatePage>;
}

export function ChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t } = useMobileLocalization();
  // Route params can come from deep links.
  const valid = typeof id === 'string' && /^[a-f\d]{24}$/i.test(id);
  return (
    <PrivatePage title={t('records.messages')}>
      {valid ? <Chat key={id} conversationId={id} /> : <Body>{t('common.unavailable')}</Body>}
    </PrivatePage>
  );
}

const styles = StyleSheet.create({
  card: { padding: spacing.md, gap: spacing.xs },
  bubble: { padding: spacing.sm, gap: spacing.xs, maxWidth: '88%' },
  mine: { alignSelf: 'flex-end' },
  theirs: { alignSelf: 'flex-start' },
  heading: { fontSize: type.heading, fontWeight: '700' },
  body: { fontSize: type.body, lineHeight: 22 },
  small: { fontSize: type.caption },
  input: { minHeight: 88, borderWidth: 1, borderRadius: radius.control, padding: spacing.md, fontSize: type.body, textAlignVertical: 'top' },
});
