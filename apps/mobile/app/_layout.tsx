import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SessionProvider } from '../src/features/auth/SessionProvider';
import { MobileLocalizationProvider } from '../src/features/localization/MobileLocalizationProvider';
import { ThemeProvider, useTheme, useThemeMode } from '../src/ui/theme';

export default function RootLayout() {
  return (
    <ThemeProvider>
      <MobileLocalizationProvider>
        <SessionProvider>
          <Navigator />
          <ThemedStatusBar />
        </SessionProvider>
      </MobileLocalizationProvider>
    </ThemeProvider>
  );
}

function ThemedStatusBar() {
  const { mode } = useThemeMode();
  return <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />;
}

function Navigator() {
  const theme = useTheme();
  // Detail screens draw their own top bar.
  return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: theme.page } }} />;
}
