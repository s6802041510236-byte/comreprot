import { ThemeProvider } from '@/theme/ThemeContext';
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <ThemeProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="addRepair" />
        <Stack.Screen name="editRepair" />
      </Stack>
    </ThemeProvider>
  );
}