import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, TextInput } from 'react-native';
import { radius, spacing, type } from '@mnhospital/design-tokens';
import { Badge, Body, Button, SectionHeader, Title } from '../../ui/components';
import { openWebsite } from '../../ui/Footer';
import { GlassSurface } from '../../ui/glass';
import { Page } from '../../ui/page';
import { useTheme } from '../../ui/theme';
import { fetchOrders } from '../booking/bookingApi';
import type { Order } from '../booking/bookingModel';
import { OrderCard } from '../booking/OrderCard';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';
import { fetchAccount, type Account } from './accountApi';
import { authorizedQuery } from './authorizedQuery';
import type { SessionFailure } from './sessionModel';
import { failureOf, useSession } from './SessionProvider';

const failureKeys = {
  rejected: 'auth.rejected', throttled: 'auth.throttled', disabled: 'auth.disabled', unavailable: 'common.unavailable',
} as const;

function SignIn() {
  const theme = useTheme();
  const { t } = useMobileLocalization();
  const { controller } = useSession();
  const [nick, setNick] = useState('');
  const [password, setPassword] = useState('');
  const [failure, setFailure] = useState<SessionFailure | null>(null);
  const [sending, setSending] = useState(false);
  // Same length rules the server validates.
  const ready = nick.trim().length >= 3 && password.length >= 5;
  const submit = async () => {
    if (!ready || sending) return;
    setSending(true);
    setFailure(null);
    try {
      await controller.login(nick.trim(), password);
    } catch (cause) {
      setFailure(failureOf(cause));
      setSending(false);
      setPassword('');
    }
  };
  const input = [styles.input, { color: theme.text, borderColor: theme.line, backgroundColor: theme.card }];
  return (
    <GlassSurface style={styles.card}>
      <Title>{t('auth.title')}</Title>
      <Body muted>{t('auth.patientOnly')}</Body>
      <TextInput accessibilityLabel={t('auth.nick')} autoCapitalize="none" autoComplete="username" autoCorrect={false}
        maxLength={30} onChangeText={setNick} placeholder={t('auth.nick')} placeholderTextColor={theme.muted} style={input} value={nick} />
      <TextInput accessibilityLabel={t('auth.password')} autoCapitalize="none" autoComplete="current-password" maxLength={32}
        onChangeText={setPassword} onSubmitEditing={submit} placeholder={t('auth.password')} placeholderTextColor={theme.muted}
        secureTextEntry style={input} value={password} />
      {failure && <Text accessibilityRole="alert" style={[styles.body, { color: theme.text }]}>{t(failureKeys[failure])}</Text>}
      {sending ? <ActivityIndicator accessibilityLabel={t('common.loading')} color={theme.primary} />
        : <Button label={t('auth.signIn')} onPress={submit} />}
      <Button secondary hint={t('services.bookHint')} label={t('auth.join')} onPress={() => openWebsite('/account/join')} />
    </GlassSurface>
  );
}

// Account data lives only in this component's state and is dropped on sign-out or account change.
function AccountView() {
  const theme = useTheme();
  const { t, locale } = useMobileLocalization();
  const { controller } = useSession();
  const [account, setAccount] = useState<Account | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [failed, setFailed] = useState(false);
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [cancelFailed, setCancelFailed] = useState(false);

  const load = useCallback((signal: AbortSignal) => {
    setFailed(false);
    controller.accessToken()
      .then((token) => Promise.all([fetchAccount(token, signal), fetchOrders(token, signal)]))
      .then(([result, list]) => {
        if (signal.aborted) return;
        setAccount(result);
        setOrders(list);
      })
      .catch((cause: unknown) => {
        if (signal.aborted) return;
        if (failureOf(cause) === 'rejected') controller.expire();
        else setFailed(true);
      });
  }, [controller]);
  // Reload on every visit so a booking made a moment ago is listed.
  useFocusEffect(useCallback(() => {
    const abort = new AbortController();
    load(abort.signal);
    return () => abort.abort();
  }, [load]));

  const retry = () => load(new AbortController().signal);
  // The server decides whether the appointment can still be cancelled; the list is re-read either way.
  const confirmCancel = (appointmentId: string) => Alert.alert(t('appointment.cancel'), t('appointment.cancelHelp'), [
    { text: t('common.close'), style: 'cancel' },
    {
      text: t('appointment.cancel'),
      style: 'destructive',
      onPress: () => {
        if (cancellingId) return;
        setCancellingId(appointmentId);
        setCancelFailed(false);
        controller.accessToken()
          .then((token) => authorizedQuery(token, 'mutation($id: String!) { cancelAppointment(appointmentId: $id) { _id } }', { id: appointmentId }))
          .then(() => retry())
          .catch((cause: unknown) => {
            if (failureOf(cause) === 'rejected') controller.expire();
            else setCancelFailed(true);
          })
          .finally(() => setCancellingId(null));
      },
    },
  ]);

  return (
    <>
      {!account && !failed && <ActivityIndicator accessibilityLabel={t('common.loading')} color={theme.primary} />}
      {failed && <Body>{t('common.unavailable')}</Body>}
      {failed && <Button label={t('common.retry')} onPress={retry} />}
      {account && (
        <>
          <GlassSurface style={styles.card}>
            <Badge>{t('nav.myPage')}</Badge>
            <Title>{account.name}</Title>
            {account.phone && <Body>{account.phone}</Body>}
            {account.mail && <Body>{account.mail}</Body>}
          </GlassSurface>
          {orders.length > 0 && <SectionHeader title={t('booking.orders')} />}
          {orders.map((order) => <OrderCard key={order.id} order={order} />)}
          <SectionHeader title={`${t('nav.appointments')} (${account.total})`} />
          {!account.appointments.length && <Body muted>{t('common.empty')}</Body>}
          {cancelFailed && <Text accessibilityRole="alert" style={[styles.body, { color: theme.text }]}>{t('common.unavailable')}</Text>}
          {account.appointments.map((item) => (
            <GlassSurface key={item.id} style={styles.card}>
              <Text style={[styles.heading, { color: theme.navy }]}>{new Date(item.startsAt).toLocaleString(locale, { timeZone: 'Asia/Seoul' })}</Text>
              <Text style={[styles.body, { color: theme.text }]}>{item.status.replace(/_/g, ' ')} · {item.code}</Text>
              {(item.status === 'PENDING' || item.status === 'CONFIRMED') && (
                <Button secondary label={t('appointment.cancel')} disabled={cancellingId !== null} onPress={() => confirmCancel(item.id)} />
              )}
            </GlassSurface>
          ))}
          <Button secondary label={t('common.retry')} onPress={retry} />
        </>
      )}
      <Button label={t('notice.title')} onPress={() => router.push('/notifications')} />
      <Button label={t('records.payments')} onPress={() => router.push('/payments')} />
      <Button label={t('records.reports')} onPress={() => router.push('/reports')} />
      <Button label={t('records.messages')} onPress={() => router.push('/messages')} />
      <Button secondary label={t('auth.signOut')} onPress={() => controller.logout()} />
    </>
  );
}

export function MyPageScreen() {
  const theme = useTheme();
  const { t } = useMobileLocalization();
  const { patientId, restoring, restoreFailed, retry } = useSession();
  return (
    <Page>
      {restoring && <ActivityIndicator accessibilityLabel={t('common.loading')} color={theme.primary} />}
      {!restoring && restoreFailed && !patientId && (
        <>
          <Body>{t('common.unavailable')}</Body>
          <Button label={t('common.retry')} onPress={retry} />
        </>
      )}
      {!restoring && (patientId ? <AccountView key={patientId} /> : <SignIn />)}
    </Page>
  );
}

const styles = StyleSheet.create({
  card: { padding: spacing.md, gap: spacing.sm },
  input: { minHeight: 48, borderWidth: 1, borderRadius: radius.control, paddingHorizontal: spacing.md, fontSize: type.body },
  heading: { fontSize: type.heading, fontWeight: '700' },
  body: { fontSize: type.body },
});
