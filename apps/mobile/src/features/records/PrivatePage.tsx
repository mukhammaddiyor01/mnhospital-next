import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { spacing } from '@mnhospital/design-tokens';
import { Body, Button, DetailPage } from '../../ui/components';
import { useTheme } from '../../ui/theme';
import { useSession } from '../auth/SessionProvider';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';

// Signed-out visitors never mount the private content; it is remounted for each account.
export function PrivatePage({ title, children }: { title: string; children: ReactNode }) {
  const { t } = useMobileLocalization();
  const { patientId, restoring } = useSession();
  return (
    <DetailPage title={title}>
      {!restoring && !patientId && <Button label={t('auth.signIn')} onPress={() => router.navigate('/my-page')} />}
      {patientId && <View key={patientId} style={styles.content}>{children}</View>}
    </DetailPage>
  );
}

export function Loading({ pending, failed, onRetry }: { pending: boolean; failed: boolean; onRetry: () => void }) {
  const { t } = useMobileLocalization();
  const theme = useTheme();
  return (
    <>
      {pending && !failed && <ActivityIndicator accessibilityLabel={t('common.loading')} color={theme.primary} />}
      {failed && <Body>{t('common.unavailable')}</Body>}
      {failed && <Button label={t('common.retry')} onPress={onRetry} />}
    </>
  );
}

const styles = StyleSheet.create({ content: { gap: spacing.md } });
