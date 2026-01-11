import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import "../global.css";

// 👇 Keep splash visible while we load
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useEffect(() => {
    async function prepare() {
      try {
        // Example: simulate loading fonts or API data
        await new Promise((resolve) => setTimeout(resolve, 2000)); // 2s delay
      } catch (e) {
        console.warn(e);
      } finally {
        // 👇 Hide splash screen when ready
        await SplashScreen.hideAsync();
      }
    }

    prepare();
  }, []);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
