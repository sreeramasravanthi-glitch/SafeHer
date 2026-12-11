import { QueryClientProvider } from "@tanstack/react-query";
import { useRouter, Stack } from "expo-router";
import * as Font from "expo-font";
import * as Notifications from "expo-notifications";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import {
  AppState,
  LogBox,
  StyleSheet,
  View,
} from "react-native";
import { useEffect, useRef } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { KeyboardProvider } from "react-native-keyboard-controller";
import Ionicons from "@react-native-vector-icons/ionicons";

import { ErrorBoundary } from "@/src/components/error-boundary";
import { queryClient } from "@/src/query-client";
import { AppProvider } from "@/src/store/app";
import { storage } from "@/src/utils/storage";
import { ensureAndroidChannel } from "@/src/lib/checkin";
import { sosSession } from "@/src/lib/session";

// Disable logbox errors etc so that users can see the app
// and agent works as expected.
LogBox.ignoreAllLogs(true);

// Present scheduled check-in alerts on the lock screen.
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const router = useRouter();
  const [loaded] = Font.useFonts({
    "BarlowCondensed-Bold": require("../assets/fonts/BarlowCondensed-Bold.ttf"),
    "Satoshi-Regular": require("../assets/fonts/Satoshi-Regular.ttf"),
  });
  const appState = useRef(AppState.currentState);

  useEffect(() => {
    if (loaded) SplashScreen.hideAsync().catch(() => {});
  }, [loaded]);

  useEffect(() => {
    ensureAndroidChannel();
  }, []);

  // Tapping the "check-in missed" lock-screen notification jumps straight to SOS.
  useEffect(() => {
    const sub = Notifications.addNotificationResponseReceivedListener(() => {
      setTimeout(() => router.replace("/sos?auto=1"), 60);
    });
    return () => sub.remove();
  }, [router]);

  // Privacy: lock the app again whenever it goes to the background.
  // Skipped while an SOS is active so the SMS composer doesn't trigger a lock.
  useEffect(() => {
    const sub = AppState.addEventListener("change", async (next) => {
      const prev = appState.current;
      appState.current = next;
      if (prev === "active" && next === "background") {
        const pin = await storage.secureGet("safeher_pin", null);
        if (pin && !sosSession.active) router.replace("/lock");
      }
    });
    return () => sub.remove();
  }, [router]);

  if (!loaded) return <View style={styles.splash} />;

  return (
    <GestureHandlerRootView style={styles.root}>
      <StatusBar style="light" />
      <ErrorBoundary>
        <QueryClientProvider client={queryClient}>
          <KeyboardProvider>
            <AppProvider>
              <Stack
                screenOptions={{
                  headerShown: false,
                  contentStyle: { backgroundColor: "#0C0E12" },
                }}
              >
                <Stack.Screen name="(tabs)" />
                <Stack.Screen name="sos" />
                <Stack.Screen name="fake-call" />
                <Stack.Screen name="checkin" />
                <Stack.Screen name="journal" />
                <Stack.Screen name="settings" />
                <Stack.Screen name="setup-pin" />
                <Stack.Screen name="lock" />
                <Stack.Screen name="contact-edit" />
                <Stack.Screen name="article" />
              </Stack>
            </AppProvider>
          </KeyboardProvider>
        </QueryClientProvider>
      </ErrorBoundary>
      {/* Prewarm the icon font so vector icons never flash blank in Expo Go */}
      <View style={styles.prewarm} pointerEvents="none">
        <Ionicons name="shield" size={1} color="transparent" />
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  splash: { flex: 1, backgroundColor: "#0C0E12" },
  prewarm: { position: "absolute", opacity: 0, width: 0, height: 0 },
});
