import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { palettes, type Palette } from '@mnhospital/design-tokens';

type Mode = 'light' | 'dark';

const ThemeContext = createContext<{ mode: Mode; toggle: () => void } | null>(null);

// Follows the system until the user picks a mode; the choice lives in memory like the language.
export function ThemeProvider({ children }: { children: ReactNode }) {
  const system = useColorScheme() === 'dark' ? 'dark' : 'light';
  const [choice, setChoice] = useState<Mode | null>(null);
  const mode = choice ?? system;
  const value = useMemo(() => ({ mode, toggle: () => setChoice(mode === 'dark' ? 'light' : 'dark') }), [mode]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useThemeMode() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error('ThemeProvider is missing');
  return value;
}

export function useTheme(): Palette {
  return palettes[useThemeMode().mode];
}
