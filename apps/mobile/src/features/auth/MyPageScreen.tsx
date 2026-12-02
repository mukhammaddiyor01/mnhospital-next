import { router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, TextInput } from 'react-native';
import { radius, spacing, type } from '@mnhospital/design-tokens';
import { Badge, Body, Button, SectionHeader, Title } from '../../ui/components';
import { GlassSurface } from '../../ui/glass';
import { Page } from '../../ui/page';
import { useTheme } from '../../ui/theme';
import { OrderCard } from '../booking/OrderCard';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';
import type { SessionFailure } from './sessionModel';
import { failureOf, useSession } from './SessionProvider';
import { useAccountViewModel } from './useAccountViewModel';
import { useRegistration } from './useRegistration';
import { usePhoneEditor } from './usePhoneEditor';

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
  const registration = useRegistration();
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
      {registration.failed && <Text accessibilityRole="alert" style={[styles.body, { color: theme.text }]}>{t('auth.joinFailed')}</Text>}
      <Button secondary disabled={registration.opening} hint={t('auth.joinHelp')} label={t('auth.join')} onPress={() => { void registration.open(); }} />
    </GlassSurface>
  );
}

// This view is keyed by patient ID, so private state is dropped on account change.
function AccountView() {
  const theme = useTheme();
  const { t, locale } = useMobileLocalization();
  const { controller } = useSession();
  const { account, orders, failed, reload, cancel, cancellingId, cancelFailed } = useAccountViewModel();
  const phoneEditor = usePhoneEditor(reload);
  // The server decides whether the appointment can still be cancelled.
  const confirmCancel = (appointmentId: string) => Alert.alert(t('appointment.cancel'), t('appointment.cancelHelp'), [
    { text: t('common.close'), style: 'cancel' },
    {
      text: t('appointment.cancel'),
      style: 'destructive',
      onPress: () => { void cancel(appointmentId); },
    },
  ]);

  return (
    <>
      {!account && !failed && <ActivityIndicator accessibilityLabel={t('common.loading')} color={theme.primary} />}
      {failed && <Body>{t('common.unavailable')}</Body>}
      {failed && <Button label={t('common.retry')} onPress={reload} />}
      {account && (
        <>
          <GlassSurface style={styles.card}>
            <Badge>{t('nav.myPage')}</Badge>
            <Title>{account.name}</Title>
            {account.phone && !phoneEditor.editing && <Body>{account.phone}</Body>}
            {account.mail && <Body>{account.mail}</Body>}
            {phoneEditor.editing ? (
              <>
                <TextInput accessibilityLabel={t('profile.phone')} autoComplete="tel" keyboardType="phone-pad"
                  maxLength={24} onChangeText={phoneEditor.changePhone} placeholder={t('profile.phone')}
                  placeholderTextColor={theme.muted} style={[styles.input, { color: theme.text, borderColor: theme.line, backgroundColor: theme.card }]}
                  value={phoneEditor.phone} />
                {phoneEditor.error && <Text accessibilityRole="alert" style={[styles.body, { color: theme.text }]}>
                  {t(phoneEditor.error === 'invalid' ? 'profile.invalidPhone' : 'profile.saveFailed')}
                </Text>}
                {phoneEditor.saving ? <ActivityIndicator accessibilityLabel={t('common.loading')} color={theme.primary} /> : (
                  <>
                    <Button label={t('profile.savePhone')} onPress={() => { void phoneEditor.save(); }} />
                    <Button secondary label={t('common.close')} onPress={phoneEditor.close} />
                  </>
                )}
              </>
            ) : <Button secondary label={t('profile.editPhone')} onPress={() => phoneEditor.begin(account.phone)} />}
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
          <Button secondary label={t('common.retry')} onPress={reload} />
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
