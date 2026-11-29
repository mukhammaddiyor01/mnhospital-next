import { StyleSheet } from 'react-native';
import { spacing } from '@mnhospital/design-tokens';
import { useMobileLocalization } from '../features/localization/MobileLocalizationProvider';
import { Badge, Button } from './components';
import { openWebsite } from './Footer';
import { GlassSurface } from './glass';

// Comments need a signed-in session, so the discussion stays on the website for now.
export function Discussion({ path }: { path: string }) {
  const { t } = useMobileLocalization();
  return (
    <GlassSurface style={styles.card}>
      <Badge>{t('comments.kicker')}</Badge>
      <Button secondary hint={t('services.bookHint')} label={t('discussion.open')} onPress={() => openWebsite(path)} />
    </GlassSurface>
  );
}

const styles = StyleSheet.create({ card: { padding: spacing.md, gap: spacing.sm } });
