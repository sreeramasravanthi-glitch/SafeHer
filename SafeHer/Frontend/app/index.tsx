import { useEffect, useState } from "react";
import { useRouter } from "expo-router";
import { View } from "react-native";

import { storage } from "@/src/utils/storage";
import { PIN_KEY } from "@/src/lib/pin";
import { useTheme } from "@/src/theme";
import SetupPin from "./set-up";

export default function Gate() {
  const router = useRouter();
  const { colors } = useTheme();
  const [status, setStatus] = useState<"loading" | "setup">("loading");

  useEffect(() => {
    (async () => {
      const pin = await storage.secureGet(PIN_KEY, null);
      if (pin) router.replace("/lock");
      else setStatus("setup");
    })();
  }, [router]);

  if (status === "setup") return <SetupPin />;
  return <View style={{ flex: 1, backgroundColor: colors.surface }} testID="gate-splash" />;
}
