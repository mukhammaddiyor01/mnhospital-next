import { StyleSheet, Text } from 'react-native';
import { spacing, type } from '@mnhospital/design-tokens';
import { Body } from '../../ui/components';
import { GlassSurface } from '../../ui/glass';
import { useTheme } from '../../ui/theme';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';
import { Loading, PrivatePage } from './PrivatePage';
import { fetchReports } from './recordsApi';
import { usePrivate } from './usePrivate';

function Reports() {
  const theme = useTheme();
  const { t, locale } = useMobileLocalization();
  const { data, failed, reload } = usePrivate(fetchReports, 'reports');
  const date = (value: string | null) => (value ? new Date(value).toLocaleDateString(locale, { timeZone: 'Asia/Seoul' }) : '');
  return (
    <>
      <Loading pending={!data} failed={failed} onRetry={reload} />
      {data?.length === 0 && <Body muted>{t('common.empty')}</Body>}
      {data?.map((report) => (
        <GlassSurface key={report.id} style={styles.card}>
          <Text style={[styles.heading, { color: theme.navy }]}>{report.serviceName ?? t('records.report')}</Text>
          <Body muted>{date(report.visitAt ?? report.createdAt)}</Body>
          {([
            ['records.diagnosis', report.diagnosis], ['records.symptoms', report.symptoms],
            ['records.observations', report.observations], ['records.recommendation', report.recommendation],
            ['records.medication', report.medication], ['records.followUp', report.followUp],
            ['records.followUpDate', date(report.followUpDate)],
          ] as const).filter(([, value]) => value).map(([key, value]) => (
            <Text key={key} selectable style={[styles.body, { color: theme.text }]}>
              <Text style={styles.label}>{t(key)}: </Text>{value}
            </Text>
          ))}
        </GlassSurface>
      ))}
    </>
  );
}

export function ReportsScreen() {
  const { t } = useMobileLocalization();
  return <PrivatePage title={t('records.reports')}><Reports /></PrivatePage>;
}

const styles = StyleSheet.create({
  card: { padding: spacing.md, gap: spacing.sm },
  heading: { fontSize: type.heading, fontWeight: '700' },
  body: { fontSize: type.body, lineHeight: 22 },
  label: { fontWeight: '700' },
});
