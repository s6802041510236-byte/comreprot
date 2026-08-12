import React, {
    createContext,
    useContext,
    useMemo,
    useState,
} from 'react';

type ThemeMode = 'dark' | 'light';

type ThemeColors = {
  background: string;
  card: string;
  cardBorder: string;
  input: string;
  inputBorder: string;
  text: string;
  textSecondary: string;
  muted: string;
  primary: string;
  primaryDark: string;
  primarySoft: string;
  banner: string;
  bannerBorder: string;
  filter: string;
  filterBorder: string;
  danger: string;
  dangerSoft: string;
  success: string;
  warning: string;
};

const darkColors: ThemeColors = {
  background: '#080F1D',
  card: '#151F34',
  cardBorder: '#263655',
  input: '#0B1425',
  inputBorder: '#2A3D5C',
  text: '#F7FAFF',
  textSecondary: '#B8C7DA',
  muted: '#7185A3',
  primary: '#55C7FF',
  primaryDark: '#071522',
  primarySoft: '#123A58',
  banner: '#103B5A',
  bannerBorder: '#1D5478',
  filter: '#0D1729',
  filterBorder: '#293C5B',
  danger: '#FB7185',
  dangerSoft: 'rgba(251,113,133,0.12)',
  success: '#34D399',
  warning: '#FBBF24',
};

const lightColors: ThemeColors = {
  background: '#F3F7FC',
  card: '#FFFFFF',
  cardBorder: '#DCE5F0',
  input: '#F8FAFD',
  inputBorder: '#CBD8E8',
  text: '#162235',
  textSecondary: '#52647D',
  muted: '#71839B',
  primary: '#159BD3',
  primaryDark: '#FFFFFF',
  primarySoft: '#E2F5FF',
  banner: '#DDF3FF',
  bannerBorder: '#B9E4F8',
  filter: '#FFFFFF',
  filterBorder: '#CBD8E8',
  danger: '#E54862',
  dangerSoft: '#FDECEF',
  success: '#16A579',
  warning: '#D99200',
};

type ThemeContextType = {
  theme: ThemeMode;
  colors: ThemeColors;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(
  undefined
);

export function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [theme, setTheme] = useState<ThemeMode>('dark');

  const toggleTheme = () => {
    setTheme((current) =>
      current === 'dark' ? 'light' : 'dark'
    );
  };

  const colors =
    theme === 'dark' ? darkColors : lightColors;

  const value = useMemo(
    () => ({
      theme,
      colors,
      toggleTheme,
    }),
    [theme]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error(
      'useTheme must be used inside ThemeProvider'
    );
  }

  return context;
}