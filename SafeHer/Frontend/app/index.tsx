import { useEffect } from "react";
import { useRouter } from "expo-router";
import { View } from "react-native";

import { storage } from "@/src/utils/storage";
import { PIN_KEY } from "@/src/lib/pin";
import { useTheme } from "@/src/theme";

// Entry gate: route to PIN setup (first launch), the lock screen, or straight in.
export default function Gate() {
  const router = useRouter();
  const { colors } = useTheme();

  useEffect(() => {
    (async () => {
      const pin = await storage.secureGet(PIN_KEY, null);
      if (pin) router.replace("/lock");
      else router.replace("/setup-pin");
    })();
  }, [router]);

  return <View style={{ flex: 1, backgroundColor: colors.surface }} testID="gate-splash" />;
}
