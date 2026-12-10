import { useRef, useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { spacing, type } from '@mnhospital/design-tokens';
import { Body, Button } from '../../ui/components';
import { GlassSurface } from '../../ui/glass';
import { useTheme } from '../../ui/theme';
import { authorizedQuery } from '../auth/authorizedQuery';
import { failureOf, useSession } from '../auth/SessionProvider';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';
import { Loading, PrivatePage } from '../records/PrivatePage';
import { usePrivate } from '../records/usePrivate';
import { parseNotices } from './notificationModel';

async function fetchNotices(token: string, signal: AbortSignal) {
  const data = await authorizedQuery(token, `query($input: NotificationInquiry!) { getMyNotifications(input: $input) {
    list { _id notificationStatus notificationTitle notificationDesc createdAt } } }`, { input: { page: 1, limit: 20 } }, signal);
  return parseNotices(data.getMyNotifications);
}

function Notices() {
  const theme = useTheme();
  const { t, locale } = useMobileLocalization();
  const { controller, patientId } = useSession();
  const { data, failed, reload } = usePrivate(fetchNotices, 'notifications');
  const [broken, setBroken] = useState(false);
  const lock = useRef(false);
  const change = async (query: string, variables: Record<string, unknown>) => {
    if (lock.current || !patientId) return;
    const owner = patientId;
    lock.current = true;
    setBroken(false);
    try {
      await authorizedQuery(await controller.accessTokenFor(owner), query, variables);
    } catch (cause) {
      if (failureOf(cause) === 'rejected') void controller.expireIfPatient(owner);
      else setBroken(true);
    }
    lock.current = false;
    reload();
  };
  return (
    <>
      <Loading pending={!data} failed={failed} onRetry={reload} />
      {broken && <Body>{t('common.unavailable')}</Body>}
      {data?.length === 0 && <Body muted>{t('common.empty')}</Body>}
      {data?.some((item) => item.unread) && (
        <Button secondary label={t('notice.readAll')} onPress={() => change('mutation { markAllMyNotificationsRead }', {})} />
      )}
      {data?.map((item) => (
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ selected: item.unread }}
          disabled={!item.unread}
          key={item.id}
          onPress={() => change('mutation($id: String!) { markMyNotificationRead(notificationId: $id) { _id } }', { id: item.id })}
        >
          <GlassSurface style={styles.card}>
            <Text style={[styles.heading, { color: theme.navy }]}>{item.unread ? '● ' : ''}{item.title}</Text>
            {item.body && <Body>{item.body}</Body>}
            {item.createdAt && <Body muted>{new Date(item.createdAt).toLocaleString(locale)}</Body>}
          </GlassSurface>
        </Pressable>
      ))}
    </>
  );
}

export function NotificationsScreen() {
  const { t } = useMobileLocalization();
  return <PrivatePage title={t('notice.title')}><Notices /></PrivatePage>;
}

const styles = StyleSheet.create({
  card: { padding: spacing.md, gap: spacing.xs },
  heading: { fontSize: type.heading, fontWeight: '700' },
});
