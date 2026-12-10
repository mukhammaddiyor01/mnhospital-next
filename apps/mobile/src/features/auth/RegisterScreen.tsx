import { router } from 'expo-router';
import { ActivityIndicator, StyleSheet, Text, TextInput } from 'react-native';
import { radius, spacing, type } from '@mnhospital/design-tokens';
import { Body, Button, Title } from '../../ui/components';
import { GlassSurface } from '../../ui/glass';
import { Page } from '../../ui/page';
import { useTheme } from '../../ui/theme';
import { useMobileLocalization } from '../localization/MobileLocalizationProvider';
import { useRegistrationViewModel } from './useRegistrationViewModel';

export function RegisterScreen() {
  const { t } = useMobileLocalization();
  const theme = useTheme();
  const registration = useRegistrationViewModel();
  const inputStyle = [styles.input, { color: theme.text, borderColor: theme.line, backgroundColor: theme.card }];
  const signIn = () => router.replace('/my-page');

  return (
    <Page>
      <GlassSurface style={styles.card}>
        <Title>{t('auth.join')}</Title>
        {registration.completed ? (
          <>
            <Body>{t('auth.registeredNative')}</Body>
            <Button label={t('auth.signIn')} onPress={signIn} />
          </>
        ) : (
          <>
            <Body muted>{t('auth.joinNativeHelp')}</Body>
            <TextInput accessibilityLabel={t('auth.fullName')} autoComplete="name" editable={!registration.pending} maxLength={100}
              onChangeText={(value) => registration.change('fullName', value)} placeholder={t('auth.fullName')}
              placeholderTextColor={theme.muted} style={inputStyle} value={registration.form.fullName} />
            <TextInput accessibilityLabel={t('profile.phone')} autoComplete="tel" editable={!registration.pending} keyboardType="phone-pad" maxLength={24}
              onChangeText={(value) => registration.change('phone', value)} placeholder={t('profile.phone')}
              placeholderTextColor={theme.muted} style={inputStyle} value={registration.form.phone} />
            <TextInput accessibilityLabel={t('auth.nick')} autoCapitalize="none" autoComplete="username" autoCorrect={false} editable={!registration.pending} maxLength={30}
              onChangeText={(value) => registration.change('nick', value)} placeholder={t('auth.nick')}
              placeholderTextColor={theme.muted} style={inputStyle} value={registration.form.nick} />
            <TextInput accessibilityLabel={t('auth.password')} autoCapitalize="none" autoComplete="new-password" editable={!registration.pending} maxLength={32}
              onChangeText={(value) => registration.change('password', value)} placeholder={t('auth.password')}
              placeholderTextColor={theme.muted} secureTextEntry style={inputStyle} value={registration.form.password} />
            {registration.issue && <Text accessibilityRole="alert" style={[styles.message, { color: theme.text }]}>
              {t(registration.issue === 'unconfirmed' ? 'auth.registrationUnconfirmed' :
                registration.issue === 'fullName' ? 'auth.invalidFullName' :
                registration.issue === 'phone' ? 'profile.invalidPhone' :
                registration.issue === 'nick' ? 'auth.invalidNick' : 'auth.invalidPassword')}
            </Text>}
            {registration.pending ? <ActivityIndicator accessibilityLabel={t('common.loading')} color={theme.primary} /> :
              <Button label={t('auth.join')} onPress={() => { void registration.submit(); }} />}
            <Button secondary disabled={registration.pending} label={t('auth.signIn')} onPress={signIn} />
          </>
        )}
      </GlassSurface>
    </Page>
  );
}

const styles = StyleSheet.create({
  card: { padding: spacing.md, gap: spacing.sm },
  input: { minHeight: 48, borderWidth: 1, borderRadius: radius.control, paddingHorizontal: spacing.md, fontSize: type.body },
  message: { fontSize: type.body },
});
