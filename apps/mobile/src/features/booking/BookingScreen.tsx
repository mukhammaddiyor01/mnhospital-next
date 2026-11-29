import { router, useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, Alert, StyleSheet, Text, TextInput, View } from 'react-native';
import { radius, spacing, type } from '@mnhospital/design-tokens';
import { Body, Button, Chips, StateView, Title } from '../../ui/components';
import { openWebsite } from '../../ui/Footer';
import { GlassSurface } from '../../ui/glass';
import { Page } from '../../ui/page';
import { PageHero } from '../../ui/PageHero';
import { useTheme } from '../../ui/theme';
import { useSession } from '../auth/SessionProvider';
import { formatPrice } from '../catalog/catalogModel';
import { useCatalogItem, useCatalogList } from '../catalog/useCatalog';
import { BookingGuide } from '../info/BookingGuide';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';
import { useBooking } from './useBooking';

const param = (value: unknown) => (typeof value === 'string' ? value : '');

function ServicePicker({ doctorId, selected }: { doctorId: string; selected: string }) {
  const { t } = useMobileLocalization();
  const list = useCatalogList('services', doctorId ? { doctorId } : {});
  return (
    <>
      <Chips
        onSelect={(service) => router.setParams({ service })}
        options={list.items.map((item) => ({ value: item.id, label: item.title }))}
        selected={selected}
      />
      <StateView loading={list.loading} error={list.error} onRetry={list.retry} />
      {list.hasMore && !list.loading && <Button secondary label={t('common.loadMore')} onPress={list.loadMore} />}
    </>
  );
}

function Visit({ serviceId }: { serviceId: string }) {
  const theme = useTheme();
  const { t, locale } = useMobileLocalization();
  const service = useCatalogItem('services', serviceId);
  const item = service.item?.id === serviceId ? service.item : null;
  const doctor = item?.doctor ?? null;
  const booking = useBooking(item && doctor ? { serviceId: item.id, doctorId: doctor.id } : null);
  const time = (value: string) => new Date(value).toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Seoul' });

  if (!item) return <StateView loading={!service.error} error={service.error} onRetry={service.retry} />;
  if (!doctor) return <Body>{t('common.unavailable')}</Body>;

  if (booking.created) {
    return (
      <GlassSurface style={styles.card}>
        <Title>{t('booking.created')}</Title>
        <Body>{t('booking.createdHelp')}</Body>
        <Button label={t('booking.pay')} onPress={() => openWebsite(`/booking/${booking.created}/payment`)} />
        <Button secondary label={t('nav.myPage')} onPress={() => router.navigate('/my-page')} />
        <Button secondary label={t('booking.another')} onPress={booking.reset} />
      </GlassSurface>
    );
  }

  // A booking writes a real order, so it is confirmed once more before sending.
  const confirm = () => Alert.alert(item.title, `${new Date(booking.slot).toLocaleString(locale, { timeZone: 'Asia/Seoul' })} · ${doctor.name}`, [
    { text: t('common.close'), style: 'cancel' },
    { text: t('booking.create'), onPress: booking.submit },
  ]);

  return (
    <>
      <GlassSurface style={styles.card}>
        <Text style={[styles.heading, { color: theme.navy }]}>{item.title}</Text>
        <Body muted>{doctor.name}{item.duration ? ` · ${item.duration} ${t('common.minutes')}` : ''}</Body>
        {item.price !== null && (
          <Body>{t('services.price')}: {formatPrice(item.price)}{item.discountPercent > 0 ? ` (−${item.discountPercent}%)` : ''}</Body>
        )}
      </GlassSurface>
      <GlassSurface style={styles.card}>
        <View style={styles.month}>
          {booking.canGoBack && <Button secondary label="‹" onPress={() => booking.moveMonth(-1)} />}
          <Text style={[styles.heading, styles.fill, { color: theme.navy }]}>{booking.month}</Text>
          <Button secondary label="›" onPress={() => booking.moveMonth(1)} />
        </View>
        {!booking.dates.items && !booking.dates.failed && <ActivityIndicator accessibilityLabel={t('booking.checking')} color={theme.primary} />}
        {booking.dates.failed && <Button secondary label={t('common.retry')} onPress={booking.dates.retry} />}
        {booking.dates.items?.length === 0 && <Body muted>{t('booking.noSlots')}</Body>}
        <Chips
          onSelect={booking.chooseDate}
          options={(booking.dates.items ?? []).map((date) => ({ value: date, label: date.slice(5) }))}
          selected={booking.date}
        />
        {booking.date !== '' && (
          <>
            <Text style={[styles.heading, { color: theme.navy }]}>{t('booking.availableTime')}</Text>
            {!booking.slots.items && !booking.slots.failed && <ActivityIndicator accessibilityLabel={t('booking.checking')} color={theme.primary} />}
            {booking.slots.failed && <Button secondary label={t('common.retry')} onPress={booking.slots.retry} />}
            {booking.slots.items?.length === 0 && <Body muted>{t('booking.noSlots')}</Body>}
            <Chips onSelect={booking.chooseSlot} options={(booking.slots.items ?? []).map((slot) => ({ value: slot, label: time(slot) }))} selected={booking.slot} />
            <Body muted>{t('stats.clinicTime')} · Asia/Seoul</Body>
          </>
        )}
      </GlassSurface>
      {booking.slot !== '' && (
        <GlassSurface style={styles.card}>
          <TextInput accessibilityLabel={t('booking.note')} maxLength={500} multiline onChangeText={booking.setNote}
            placeholder={t('booking.note')} placeholderTextColor={theme.muted}
            style={[styles.input, { color: theme.text, borderColor: theme.line }]} value={booking.note} />
          {booking.failed && <Text accessibilityRole="alert" style={[styles.body, { color: theme.text }]}>{t('booking.orderError')}</Text>}
          {booking.sending ? <ActivityIndicator accessibilityLabel={t('booking.creating')} color={theme.primary} />
            : <Button label={t('booking.create')} onPress={confirm} />}
        </GlassSurface>
      )}
    </>
  );
}

export function BookingScreen() {
  const { t } = useMobileLocalization();
  const { patientId, restoring } = useSession();
  const params = useLocalSearchParams();
  const serviceId = param(params.service);
  const doctorId = param(params.doctor);
  return (
    <Page>
      <PageHero eyebrow={t('booking.eyebrow')} title={`${t('booking.hero1')} ${t('booking.hero2')}`} intro={t('home.trust.intro')} />
      {!restoring && !patientId && (
        <>
          <Button label={t('booking.signInFirst')} onPress={() => router.navigate('/my-page')} />
          <BookingGuide />
        </>
      )}
      {/* Keyed by account so one patient's selection never carries over to another. */}
      {patientId && (
        <View key={patientId} style={styles.flow}>
          <Title>{t('booking.hospitalService')}</Title>
          <ServicePicker key={doctorId} doctorId={doctorId} selected={serviceId} />
          {serviceId ? <Visit key={serviceId} serviceId={serviceId} /> : <Body muted>{t('booking.selectService')}</Body>}
        </View>
      )}
    </Page>
  );
}

const styles = StyleSheet.create({
  flow: { gap: spacing.md },
  card: { padding: spacing.md, gap: spacing.sm },
  month: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  fill: { flex: 1, textAlign: 'center' },
  heading: { fontSize: type.heading, fontWeight: '700' },
  body: { fontSize: type.body },
  input: { minHeight: 88, borderWidth: 1, borderRadius: radius.control, padding: spacing.md, fontSize: type.body, textAlignVertical: 'top' },
});
