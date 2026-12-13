import { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TextInput } from 'react-native';
import { radius, spacing, type } from '@mnhospital/design-tokens';
import { Body, Button, DetailPage } from '../../ui/components';
import { GlassSurface } from '../../ui/glass';
import { useTheme } from '../../ui/theme';
import { useSession } from '../auth/SessionProvider';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';
import { CHAT_MAX } from './chatModel';
import { useLiveChat } from './useLiveChat';

export function LiveChatScreen() {
  const { patientId } = useSession();
  return <LiveChatContent key={patientId ?? 'guest'} />;
}

function LiveChatContent() {
  const theme = useTheme();
  const { t, locale } = useMobileLocalization();
  const { messages, online, connected, sending, failed, send } = useLiveChat();
  const [draft, setDraft] = useState('');
  return (
    <DetailPage title={t('chat.live')}>
      <Body muted>{connected ? `${t('chat.online')}: ${online ?? '—'}` : t('chat.connecting')}</Body>
      <Body muted>{t('chat.publicNotice')}</Body>
      <TextInput accessibilityLabel={t('records.write')} maxLength={CHAT_MAX} multiline onChangeText={setDraft}
        placeholder={t('records.write')} placeholderTextColor={theme.muted}
        style={[styles.input, { color: theme.text, borderColor: theme.line, backgroundColor: theme.card }]} value={draft} />
      {failed && <Text accessibilityRole="alert" style={[styles.body, { color: theme.text }]}>{t('records.unconfirmed')}</Text>}
      {sending ? <ActivityIndicator accessibilityLabel={t('common.loading')} color={theme.primary} />
        : <Button label={t('chat.send')} onPress={() => send(draft, () => setDraft(''))} />}
      {!connected && <ActivityIndicator accessibilityLabel={t('chat.connecting')} color={theme.primary} />}
      {connected && !messages.length && <Body muted>{t('records.noMessages')}</Body>}
      {/* Newest first, so the latest message is visible without scrolling. */}
      {[...messages].reverse().map((message) => (
        <GlassSurface key={message.id} style={styles.bubble}>
          <Text style={[styles.name, { color: theme.primary }]}>{message.name}</Text>
          <Text selectable style={[styles.body, { color: theme.text }]}>{message.text}</Text>
          <Text style={[styles.small, { color: theme.muted }]}>{new Date(message.createdAt).toLocaleString(locale)}</Text>
        </GlassSurface>
      ))}
    </DetailPage>
  );
}

const styles = StyleSheet.create({
  bubble: { padding: spacing.sm, gap: spacing.xs },
  name: { fontSize: type.caption, fontWeight: '700' },
  body: { fontSize: type.body, lineHeight: 22 },
  small: { fontSize: type.caption },
  input: { minHeight: 88, borderWidth: 1, borderRadius: radius.control, padding: spacing.md, fontSize: type.body, textAlignVertical: 'top' },
});
