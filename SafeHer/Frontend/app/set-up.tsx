import { useState, useRef } from "react";
import { View } from "react-native";
import * as Haptics from "expo-haptics";
import { useRouter, useLocalSearchParams } from "expo-router";

import { PinPad } from "@/src/components/pin-pad";
import { Screen } from "@/src/components/ui";
import { useApp } from "@/src/store/app";
import { hashPin } from "@/src/lib/pin";

type Step = "verify" | "new" | "confirm";

export default function SetupPin() {
  const { mode } = useLocalSearchParams<{ mode?: string }>();
  const { pinHash, setPin, showToast } = useApp();
  const router = useRouter();
  const [step, setStep] = useState<Step>(mode === "change" ? "verify" : "new");
  const [error, setError] = useState<string | null>(null);
  const newPin = useRef<string | null>(null);

  async function onComplete(pin: string) {
    if (step === "verify") {
      if (hashPin(pin) === pinHash) {
        setError(null);
        setStep("new");
      } else {
        setError("Incorrect PIN. Try again.");
      }
      return;
    }
    if (step === "new") {
      newPin.current = pin;
      setError(null);
      setStep("confirm");
      return;
    }
    // confirm
    if (pin === newPin.current) {
      await setPin(hashPin(pin));
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      if (mode === "change") {
        showToast("PIN updated");
        router.back();
      } else {
        showToast("PIN saved — SafeHer is locked to you only");
        router.replace("/(tabs)");
      }
    } else {
      setError("PINs didn't match — set a new one");
      newPin.current = null;
      setStep("new");
    }
  }

  const copy: Record<Step, { title: string; subtitle: string }> = {
    verify: { title: "Verify your PIN", subtitle: "Enter your current PIN to continue." },
    new: {
      title: "Create your PIN",
      subtitle: "4 digits. You'll enter this every time you open SafeHer. Nothing leaves this device.",
    },
    confirm: { title: "Confirm your PIN", subtitle: "Enter the same 4 digits once more." },
  };

  return (
    <Screen style={{ justifyContent: "center", flex: 1 }}>
      <View testID="setup-pin-screen">
        <PinPad
          title={copy[step].title}
          subtitle={copy[step].subtitle}
          error={error}
          onComplete={onComplete}
          testPrefix="setup-pin"
        />
      </View>
    </Screen>
  );
}
