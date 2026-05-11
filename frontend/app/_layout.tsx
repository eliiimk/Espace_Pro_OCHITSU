import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import '../global.css';

import { AuthProvider } from '@/contexts/auth-context';
import {
  ThemePreferenceProvider,
  useResolvedColorScheme,
} from '@/contexts/theme-preference-context';

export const unstable_settings = {
  initialRouteName: 'index',
};

function RootNavigation() {
  const colorScheme = useResolvedColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <ThemeProvider value={isDark ? DarkTheme : DefaultTheme}>
      <View className="flex-1 bg-[#F2F1FA]">
        <Stack screenOptions={{ headerShown: false }} />
      </View>
      <StatusBar style={isDark ? 'light' : 'dark'} />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <ThemePreferenceProvider>
        <RootNavigation />
      </ThemePreferenceProvider>
    </AuthProvider>
  );
}
