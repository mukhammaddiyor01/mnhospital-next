import { router } from 'expo-router';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { spacing, type } from '@mnhospital/design-tokens';
import { Badge, Body, Button, Title } from '../../ui/components';
import { openWebsite } from '../../ui/Footer';
import { GlassSurface } from '../../ui/glass';
import { Page } from '../../ui/page';
import { useTheme } from '../../ui/theme';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';
import type { MobileCopyKey } from '../localization/localizationModel';
import { BookingGuide } from './BookingGuide';

function Block({ title, body }: { title: string; body?: string }) {
  const theme = useTheme();
  return (
    <GlassSurface style={styles.card}>
      <Text accessibilityRole="header" style={[styles.heading, { color: theme.navy }]}>{title}</Text>
      {body && <Body>{body}</Body>}
    </GlassSurface>
  );
}

export function AboutScreen() {
  const { t } = useMobileLocalization();
  const points: MobileCopyKey[] = ['about.point1', 'about.point2', 'about.point3', 'about.point4'];
  return (
    <Page>
      <Badge>{t('about.story')}</Badge>
      <Title>{t('about.hero1')} {t('about.hero2')}</Title>
      <Body>{t('about.intro')}</Body>
      <GlassSurface style={styles.card}>
        <Badge>{t('about.purpose')}</Badge>
        <Title>{t('about.title')}</Title>
        <Body>{t('about.description')}</Body>
        {points.map((key) => <Body key={key}>✓ {t(key)}</Body>)}
        <Button label={t('about.explore')} onPress={() => router.navigate('/services')} />
      </GlassSurface>
      <Badge>{t('about.standard')}</Badge>
      <Title>{t('about.standardTitle')}</Title>
      <Block title={`01 · ${t('about.value1')}`} body={t('about.value1Text')} />
      <Block title={`02 · ${t('about.value2')}`} body={t('about.value2Text')} />
      <Block title={`03 · ${t('about.value3')}`} body={t('about.value3Text')} />
    </Page>
  );
}

export function ContactScreen() {
  const { t } = useMobileLocalization();
  const theme = useTheme();
  return (
    <Page>
      <Badge>{t('contact.eyebrow')}</Badge>
      <Title>{t('contact.title1')} {t('contact.title2')}</Title>
      <Body>{t('contact.intro')}</Body>
      <Title>{t('contact.title')}</Title>
      <Body>{t('contact.description')}</Body>
      <Block title={t('contact.visit')} body={`${t('footer.address')}\n${t('footer.building')}`} />
      <GlassSurface style={styles.card}>
        <Text accessibilityRole="header" style={[styles.heading, { color: theme.navy }]}>{t('contact.call')}</Text>
        <Pressable accessibilityRole="link" onPress={() => router.navigate('/doctors')} style={styles.link}>
          <Body>{t('contact.privateLink')}</Body>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={() => Linking.openURL('tel:119').catch(() => {})} style={styles.link}>
          <Body>{t('contact.emergency')}: 119</Body>
        </Pressable>
      </GlassSurface>
      <Block title={t('contact.hours')} body={`${t('contact.emergencyHours')}\n${t('contact.weekdayHours')}`} />
      <GlassSurface style={styles.card}>
        <Badge>{t('contact.messageKicker')}</Badge>
        <Title>{t('contact.messageTitle')}</Title>
        <Body>{t('contact.privateHelp')}</Body>
        <Button label={t('nav.doctors')} onPress={() => router.navigate('/doctors')} />
        <Button label={t('visit.title')} onPress={() => router.navigate('/visit-guide')} />
      </GlassSurface>
    </Page>
  );
}

export function VisitGuideScreen() {
  const { t } = useMobileLocalization();
  return (
    <Page>
      <Title>{t('visit.title')}</Title>
      <Body>{t('visit.intro')}</Body>
      <Block title={t('visit.step1')} body={t('visit.body1')} />
      <Block title={t('visit.step2')} body={t('visit.body2')} />
      <Block title={t('visit.step3')} body={t('visit.body3')} />
      <View><Body muted>{t('visit.notice')}</Body></View>
      <Button hint={t('services.bookHint')} label={t('visit.book')} onPress={() => openWebsite('/appointment')} />
    </Page>
  );
}

export function AppointmentsScreen() {
  return <Page><BookingGuide /></Page>;
}

const styles = StyleSheet.create({
  card: { padding: spacing.md, gap: spacing.sm },
  heading: { fontSize: type.heading, fontWeight: '700' },
  link: { minHeight: 44, justifyContent: 'center' },
});
