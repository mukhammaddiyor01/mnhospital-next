import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useRef, useState, type ComponentRef } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { radius, spacing, type } from '@mnhospital/design-tokens';
import { openWebsite } from '../../ui/Footer';
import { Background, GlassSurface } from '../../ui/glass';
import { useTheme } from '../../ui/theme';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';
import { languageOptions } from '../localization/localizationModel';
import { askAssistant, QUESTION_MAX, type AssistantFailure } from './assistantApi';

type Turn = { id: number; mine: boolean; text: string };
const failureKeys = {
  NOT_CONFIGURED: 'assistant.notConfigured', RATE_LIMITED: 'assistant.rateLimited', UNAVAILABLE: 'assistant.unavailable',
} as const;
const suggestions = ['nav.services', 'nav.doctors', 'nav.appointments'] as const;

// Mounted all the time so the conversation survives closing the sheet; nothing is written to storage.
export function AssistantSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const theme = useTheme();
  const { t, language } = useMobileLocalization();
  const insets = useSafeAreaInsets();
  const [text, setText] = useState('');
  const [turns, setTurns] = useState<Turn[]>([]);
  const [failure, setFailure] = useState<AssistantFailure | null>(null);
  const [sending, setSending] = useState(false);
  const pending = useRef(false);
  const sequence = useRef(0);
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);

  const send = async (question: string) => {
    if (!question.trim() || pending.current) return;
    pending.current = true;
    setSending(true);
    setFailure(null);
    const code = languageOptions.find((option) => option.code === language)!.short;
    const reply = await askAssistant(question, code, new AbortController().signal);
    pending.current = false;
    setSending(false);
    if (!reply.ok) {
      setText(question);
      return setFailure(reply.reason);
    }
    const mine = { id: ++sequence.current, mine: true, text: question.trim() };
    const theirs = { id: ++sequence.current, mine: false, text: reply.text };
    setTurns((current) => [...current, mine, theirs].slice(-40));
    setText('');
  };
  const go = (path: '/services' | '/doctors' | '/appointments' | '/contact') => { onClose(); router.navigate(path); };
  const body = [styles.body, { color: theme.text }];

  return (
    <Modal animationType="slide" onRequestClose={onClose} transparent visible={open}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.shade}>
        <View style={[styles.sheet, { marginTop: insets.top + spacing.xl }]}>
          <Background />
          <View style={styles.top}>
            <View style={styles.fill}>
              <Text accessibilityRole="header" style={[styles.title, { color: theme.navy }]}>{t('assistant.title')}</Text>
              <Text style={[styles.small, { color: theme.muted }]}>{t('assistant.subtitle')}</Text>
            </View>
            <Pressable accessibilityLabel={t('chat.close')} accessibilityRole="button" onPress={onClose} style={styles.icon}>
              <Ionicons color={theme.navy} name="close" size={24} />
            </Pressable>
          </View>
          <ScrollView
            ref={scroll}
            accessibilityLiveRegion="polite"
            contentContainerStyle={styles.history}
            onContentSizeChange={() => scroll.current?.scrollToEnd()}
            style={styles.fill}
          >
            {!turns.length && <Text style={body}>{t('assistant.welcome')}</Text>}
            {!turns.length && suggestions.map((key) => (
              <Pressable accessibilityRole="button" key={key} onPress={() => send(t(key))}>
                <GlassSurface style={styles.bubble}><Text style={body}>{t(key)}</Text></GlassSurface>
              </Pressable>
            ))}
            {turns.map((turn) => (
              <GlassSurface key={turn.id} style={[styles.bubble, turn.mine ? styles.mine : styles.theirs]}>
                <Text style={[styles.small, { color: theme.primary }]}>{t(turn.mine ? 'assistant.you' : 'assistant.title')}</Text>
                <Text selectable style={body}>{turn.text}</Text>
              </GlassSurface>
            ))}
            {sending && <Text style={body}>{t('assistant.thinking')}</Text>}
            {failure && <Text accessibilityRole="alert" style={body}>{t(failureKeys[failure])}</Text>}
          </ScrollView>
          <Text style={[styles.small, styles.notice, { color: theme.muted }]}>{t('assistant.notice')}</Text>
          <View style={styles.links}>
            {([['nav.services', '/services'], ['nav.doctors', '/doctors'], ['nav.contact', '/contact']] as const).map(([key, path]) => (
              <Pressable accessibilityRole="link" key={key} onPress={() => go(path)} style={styles.link}>
                <Text style={[styles.small, { color: theme.primary }]}>{t(key)}</Text>
              </Pressable>
            ))}
            <Pressable accessibilityRole="link" onPress={() => openWebsite('/appointment')} style={styles.link}>
              <Text style={[styles.small, { color: theme.primary }]}>{t('nav.appointments')}</Text>
            </Pressable>
          </View>
          <View style={[styles.form, { paddingBottom: insets.bottom + spacing.sm }]}>
            <TextInput
              accessibilityLabel={t('assistant.placeholder')}
              editable={!sending}
              maxLength={QUESTION_MAX}
              onChangeText={setText}
              onSubmitEditing={() => send(text)}
              placeholder={t('assistant.placeholder')}
              placeholderTextColor={theme.muted}
              style={[styles.input, { color: theme.text, backgroundColor: theme.card, borderColor: theme.line }]}
              value={text}
            />
            <Pressable
              accessibilityLabel={t('chat.send')}
              accessibilityRole="button"
              disabled={sending || !text.trim()}
              onPress={() => send(text)}
              style={[styles.icon, { backgroundColor: theme.primary, opacity: sending || !text.trim() ? 0.5 : 1 }]}
            >
              <Ionicons color={theme.onPrimary} name={sending ? 'hourglass-outline' : 'send'} size={20} />
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  shade: { flex: 1, backgroundColor: '#00000066' },
  sheet: { flex: 1, overflow: 'hidden', borderTopLeftRadius: radius.pill, borderTopRightRadius: radius.pill },
  top: { flexDirection: 'row', alignItems: 'center', padding: spacing.md },
  fill: { flex: 1 },
  history: { padding: spacing.md, gap: spacing.sm },
  bubble: { padding: spacing.sm, gap: spacing.xs },
  mine: { alignSelf: 'flex-end', maxWidth: '85%' },
  theirs: { alignSelf: 'flex-start', maxWidth: '92%' },
  title: { fontSize: type.heading, fontWeight: '700' },
  body: { fontSize: type.body, lineHeight: 22 },
  small: { fontSize: type.caption },
  notice: { paddingHorizontal: spacing.md },
  links: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md, paddingHorizontal: spacing.md },
  link: { minHeight: 44, justifyContent: 'center' },
  form: { flexDirection: 'row', gap: spacing.sm, paddingHorizontal: spacing.md },
  input: { flex: 1, minHeight: 48, borderWidth: 1, borderRadius: radius.control, paddingHorizontal: spacing.md, fontSize: type.body },
  icon: { width: 48, height: 48, borderRadius: radius.control, alignItems: 'center', justifyContent: 'center' },
});
