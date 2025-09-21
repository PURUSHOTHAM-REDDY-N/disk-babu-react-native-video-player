import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/useColorScheme';
import React, { useEffect } from 'react';
import {
  RNAatkit,
  RNAatkitBanner,
} from '@addapptr/react-native-aatkit';
export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }
  // mobileAds()
  //   .initialize()
  //   .then((adapterStatuses) => {
  //     console.log('Mobile Ads SDK initialized with adapter statuses:', adapterStatuses);
  //   });
  useEffect(() => {
    // Initialize AATKit once when component mounts
    RNAatkit.initWithConfiguration({
      testModeAccountID: 136, // ⚠️ remove this for production
      consent: {
        type: RNAatkit.ConsentType_ManagedCMPGoogle,
      },
    });
  }, []);
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: true, title: 'videos' }} />
        <Stack.Screen name="+not-found" />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
