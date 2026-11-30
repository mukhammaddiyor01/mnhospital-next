import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, TextInput, View } from 'react-native';
import { radius, spacing, type } from '@mnhospital/design-tokens';
import { Body, Button, DetailPage, Title } from '../../ui/components';
import { openWebsite } from '../../ui/Footer';
import { GlassSurface } from '../../ui/glass';
import { useTheme } from '../../ui/theme';
import { useSession } from '../auth/SessionProvider';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';
import { checkoutState, validPromoCode } from './checkoutModel';
import { useCheckout } from './useCheckout';

function Summary({ orderId }: { orderId: string }) {
  const theme = useTheme();
  const { t, locale } = useMobileLocalization();
  const { checkout, loadFailed, actionFailed, busy, refresh, confirmCash, cancel, setPromo } = useCheckout(orderId);
  const [code, setCode] = useState('');

  if (!checkout) {
    return loadFailed
      ? <><Body>{t('common.unavailable')}</Body><Button label={t('common.retry')} onPress={refresh} /></>
      : <ActivityIndicator accessibilityLabel={t('common.loading')} color={theme.primary} />;
  }
  const state = checkoutState(checkout, Date.now());
  const money = (value: number) => `${value.toLocaleString(locale)} ${checkout.currency}`;
  const when = (value: string) => new Date(value).toLocaleString(locale, { timeZone: 'Asia/Seoul' });
  const row = (label: string, value: string, strong?: boolean) => (
    <View accessible style={styles.row}>
      <Text style={[styles.body, { color: theme.text }, strong && styles.strong]}>{label}</Text>
      <Text style={[styles.body, { color: theme.navy }, strong && styles.strong]}>{value}</Text>
    </View>
  );
  const confirm = () => Alert.alert(t('checkout.cash'), `${t('booking.total')}: ${money(checkout.total)}`, [
    { text: t('common.close'), style: 'cancel' },
    { text: t('checkout.confirmCash'), onPress: () => { confirmCash(); } },
  ]);
  const confirmCancel = () => Alert.alert(t('checkout.cancel'), t('checkout.cancelHelp'), [
    { text: t('common.close'), style: 'cancel' },
    { text: t('checkout.cancel'), style: 'destructive', onPress: () => { cancel(); } },
  ]);
  const website = () => openWebsite(`/booking/${checkout.id}/payment`);

  return (
    <>
      <GlassSurface style={styles.card}>
        <Title>{t('checkout.summary')}</Title>
        <Text style={[styles.small, { color: theme.muted }]}>{checkout.code} · {checkout.status}</Text>
        {checkout.lines.map((line) => (
          <View key={`${line.serviceId}:${line.doctorId}`}>
            <Text style={[styles.heading, { color: theme.navy }]}>{line.name}</Text>
            <Body muted>{when(line.startsAt)} · {t('stats.clinicTime')}</Body>
            <Body>{money(line.price)}</Body>
          </View>
        ))}
        {checkout.subtotal !== null && row(t('checkout.subtotal'), money(checkout.subtotal))}
        {checkout.serviceDiscount > 0 && row(t('checkout.serviceDiscount'), `−${money(checkout.serviceDiscount)}`)}
        {checkout.promoDiscount > 0 && row(t('checkout.promoDiscount'), `−${money(checkout.promoDiscount)}`)}
        {row(t('booking.total'), money(checkout.total), true)}
      </GlassSurface>

      {(checkout.promoCode || state.canPromo) && (
        <GlassSurface style={styles.card}>
          {checkout.promoCode ? <Body>{t('checkout.code')}: {checkout.promoCode}</Body> : null}
          {state.canPromo && checkout.promoCode ? <Button secondary label={t('checkout.removeCode')} onPress={() => setPromo(null)} /> : null}
          {state.canPromo && !checkout.promoCode && (
            <>
              <TextInput accessibilityLabel={t('checkout.code')} autoCapitalize="characters" autoCorrect={false} maxLength={32}
                onChangeText={(value) => setCode(value.toUpperCase())} placeholder={t('checkout.code')}
                placeholderTextColor={theme.muted} style={[styles.input, { color: theme.text, borderColor: theme.line }]} value={code} />
              <Button secondary label={t('checkout.applyCode')} onPress={() => { if (validPromoCode(code.trim()) && !busy) setPromo(code.trim()); }} />
            </>
          )}
        </GlassSurface>
      )}

      {actionFailed && <Text accessibilityRole="alert" style={[styles.body, { color: theme.text }]}>{t('checkout.failed')}</Text>}
      {busy && <ActivityIndicator accessibilityLabel={t('common.loading')} color={theme.primary} />}

      {state.canChoose && !busy && (
        <GlassSurface style={styles.card}>
          <Text style={[styles.heading, { color: theme.navy }]}>{t('checkout.choose')}</Text>
          <Body muted>{t('checkout.cashHelp')}</Body>
          <Button label={t('checkout.confirmCash')} onPress={confirm} />
          <Button secondary hint={t('services.bookHint')} label={t('checkout.card')} onPress={website} />
        </GlassSurface>
      )}
      {state.pendingOnline && !state.closed && <Button label={t('checkout.card')} onPress={website} />}

      {(state.booked || state.reserved.length > 0 || state.active.length > 0) && (
        <GlassSurface style={styles.card}>
          {state.booked && <Text style={[styles.heading, { color: theme.navy }]}>{t('checkout.saved')}</Text>}
          {state.reserved.map((item) => <Body key={item.code}>{item.code} · {item.status}</Body>)}
          {state.active.map((item, index) => <Body key={index} muted>{item.provider} · {item.status}</Body>)}
        </GlassSurface>
      )}
      <Button secondary label={t('checkout.refresh')} onPress={refresh} />
      {state.canCancel && !busy && <Button secondary label={t('checkout.cancel')} onPress={confirmCancel} />}
      <Button secondary label={t('nav.myPage')} onPress={() => router.navigate('/my-page')} />
    </>
  );
}

export function CheckoutScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t } = useMobileLocalization();
  const { patientId, restoring } = useSession();
  // Route params can come from deep links.
  const valid = typeof id === 'string' && /^[a-f\d]{24}$/i.test(id);
  return (
    <DetailPage title={t('checkout.title')}>
      {!valid && <Body>{t('common.unavailable')}</Body>}
      {valid && !restoring && !patientId && <Button label={t('booking.signInFirst')} onPress={() => router.navigate('/my-page')} />}
      {valid && patientId && <Summary key={`${patientId}:${id}`} orderId={id} />}
    </DetailPage>
  );
}

const styles = StyleSheet.create({
  card: { padding: spacing.md, gap: spacing.sm },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.sm },
  heading: { fontSize: type.heading, fontWeight: '700' },
  body: { fontSize: type.body },
  strong: { fontWeight: '700', fontSize: type.heading },
  small: { fontSize: type.caption },
  input: { minHeight: 48, borderWidth: 1, borderRadius: radius.control, paddingHorizontal: spacing.md, fontSize: type.body },
});
