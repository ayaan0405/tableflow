import React, { createContext, useContext, useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';

export type ThemeMode = 'light' | 'dark';

export const lightThemeColors = {
  background: '#faf8f5',
  surface: '#ffffff',
  surfaceHighlight: '#f3ece1',
  text: '#1a1a1a',
  textMuted: '#6b7280',
  border: '#e8e2d9',
  status: {
    available: '#dcfce7',
    occupied: '#fee2e2',
    reserved: '#dbeafe',
    cleaning: '#fef3c7',
    waitlist: '#c8783a',
    estWait: '#8b3a1a',
  },
  statusText: {
    available: '#166534',
    occupied: '#991b1b',
    reserved: '#1e40af',
    cleaning: '#854d0e',
  },
  primary: '#8b3a1a',
  secondary: '#c8783a',
};

export const darkThemeColors = {
  background: '#0d0d0f',
  surface: '#16161a',
  surfaceHighlight: '#222228',
  text: '#f0f0f5',
  textMuted: '#9ca3af',
  border: '#2d2d35',
  status: {
    available: '#4ade80',
    occupied: '#f87171',
    reserved: '#60a5fa',
    cleaning: '#facc15',
    waitlist: '#c8783a', // Keep amber 
    estWait: '#8b3a1a', // Keep deep brown
  },
  statusText: {
    available: '#14532d',
    occupied: '#7f1d1d',
    reserved: '#1e3a8a',
    cleaning: '#713f12',
  },
  primary: '#8b3a1a', // Keep deep brown
  secondary: '#c8783a', // Keep amber
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const typography = {
  fontFamily: 'Lato_400Regular',
  headingFamily: 'PlayfairDisplay_700Bold',
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 20,
    xl: 24,
    xxl: 32,
    xxxl: 42,
  },
  weights: {
    regular: '400' as const,
    medium: '500' as const,
    bold: '700' as const,
  }
};

interface ThemeContextType {
  mode: ThemeMode;
  toggleTheme: () => void;
  colors: typeof lightThemeColors;
}

const ThemeContext = createContext<ThemeContextType>({
  mode: 'light',
  toggleTheme: () => {},
  colors: lightThemeColors,
});

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const systemColorScheme = useColorScheme();
  const [mode, setMode] = useState<ThemeMode>(systemColorScheme === 'dark' ? 'dark' : 'light');

  const toggleTheme = () => {
    setMode(prev => prev === 'light' ? 'dark' : 'light');
  };

  const colors = mode === 'light' ? lightThemeColors : darkThemeColors;

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
