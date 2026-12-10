import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TextInput, View } from 'react-native';
import { radius, spacing, type } from '@mnhospital/design-tokens';
import { Badge, Body, Button } from '../../ui/components';
import { GlassSurface } from '../../ui/glass';
import { useTheme } from '../../ui/theme';
import { failureOf, useSession } from '../auth/SessionProvider';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';
import { createComment, fetchComments } from './socialApi';
import { COMMENT_MAX, type Comment, type SocialKind } from './socialModel';

function AccountComments({ kind, id }: { kind: SocialKind; id: string }) {
  const theme = useTheme();
  const { t, locale } = useMobileLocalization();
  const { patientId, controller } = useSession();
  const [items, setItems] = useState<Comment[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [revision, setRevision] = useState(0);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  const lock = useRef(false);

  useEffect(() => {
    const abort = new AbortController();
    setFailed(false);
    fetchComments(id, abort.signal)
      .then((result) => { if (!abort.signal.aborted) setItems(result); })
      .catch(() => { if (!abort.signal.aborted) setFailed(true); });
    return () => abort.abort();
  }, [id, revision]);

  // No automatic retry: the comment may already be published.
  const send = async () => {
    const content = draft.trim();
    if (!content || lock.current || !patientId) return;
    const owner = patientId;
    lock.current = true;
    setSending(true);
    setError(false);
    try {
      await createComment(await controller.accessTokenFor(owner), kind, id, content);
      setDraft('');
    } catch (cause) {
      if (failureOf(cause) === 'rejected') void controller.expireIfPatient(owner);
      else setError(true);
    }
    lock.current = false;
    setSending(false);
    setRevision((value) => value + 1);
  };

  return (
    <GlassSurface style={styles.card}>
      <Badge>{t('comments.kicker')}</Badge>
      {!items && !failed && <ActivityIndicator accessibilityLabel={t('common.loading')} color={theme.primary} />}
      {failed && <Button secondary label={t('common.retry')} onPress={() => setRevision((value) => value + 1)} />}
      {items?.length === 0 && <Body muted>{t('common.empty')}</Body>}
      {items?.map((item) => (
        <View key={item.id} style={[styles.comment, { borderColor: theme.line }]}>
          <Text style={[styles.author, { color: theme.navy }]}>{item.author}</Text>
          <Text selectable style={[styles.body, { color: theme.text }]}>{item.text}</Text>
          {item.createdAt && <Text style={[styles.small, { color: theme.muted }]}>{new Date(item.createdAt).toLocaleDateString(locale)}</Text>}
        </View>
      ))}
      {patientId ? (
        <>
          <TextInput accessibilityLabel={t('social.write')} maxLength={COMMENT_MAX} multiline onChangeText={setDraft}
            placeholder={t('social.write')} placeholderTextColor={theme.muted}
            style={[styles.input, { color: theme.text, borderColor: theme.line }]} value={draft} />
          <Body muted>{t('social.public')}</Body>
          {error && <Body>{t('records.unconfirmed')}</Body>}
          {sending ? <ActivityIndicator accessibilityLabel={t('common.loading')} color={theme.primary} />
            : <Button label={t('social.publish')} onPress={send} />}
        </>
      ) : <Button secondary label={t('auth.signIn')} onPress={() => router.navigate('/my-page')} />}
    </GlassSurface>
  );
}

export function Comments({ kind, id }: { kind: SocialKind; id: string }) {
  const { patientId } = useSession();
  // A draft belongs to the account that entered it, even on a public detail screen.
  return <AccountComments key={`${patientId ?? 'guest'}:${kind}:${id}`} kind={kind} id={id} />;
}

const styles = StyleSheet.create({
  card: { padding: spacing.md, gap: spacing.sm },
  comment: { borderTopWidth: 1, paddingTop: spacing.sm, gap: spacing.xs },
  author: { fontSize: type.body, fontWeight: '700' },
  body: { fontSize: type.body, lineHeight: 22 },
  small: { fontSize: type.caption },
  input: { minHeight: 88, borderWidth: 1, borderRadius: radius.control, padding: spacing.md, fontSize: type.body, textAlignVertical: 'top' },
});
