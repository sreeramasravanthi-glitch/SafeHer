import { useState } from "react";
import { Text, View } from "react-native";
import { useRouter } from "expo-router";
import Ionicons from "@react-native-vector-icons/ionicons";

import { Btn, Card, Field, Header, Screen, SectionLabel } from "@/src/components/ui";
import { useApp } from "@/src/store/app";
import { buildSOSMessage } from "@/src/lib/sos";
import { makeStyles, spacing, fonts } from "@/src/theme";

export default function Settings() {
  const { fakeCaller, saveFakeCaller, resetAll, showToast, pinHash, contacts } = useApp();
  const router = useRouter();
  const [caller, setCaller] = useState(fakeCaller);
  const [confirmReset, setConfirmReset] = useState(false);
  const s = useStyles();

  const preview = buildSOSMessage("https://maps.google.com/?q=12.9716,77.5946", "Late shift at the office, cab home by 11");

  return (
    <Screen scroll contentContainerStyle={{ paddingBottom: spacing["2xl"] }}>
      <Header title="Settings" subtitle="Everything works offline, always" />

      <SectionLabel>Security</SectionLabel>
      <Card testID="settings-pin-card">
        <View style={s.row}>
          <Ionicons name="lock-closed-outline" size={22} color="#FF8A84" />
          <View style={{ flex: 1 }}>
            <Text style={s.rowTitle}>{pinHash ? "PIN lock is on" : "No PIN set"}</Text>
            <Text style={s.rowDesc}>SafeHer re-locks itself every time it goes to the background.</Text>
          </View>
        </View>
        <Btn
          label="Change PIN"
          variant="secondary"
          small
          testID="settings-change-pin"
          onPress={() => router.push("/setup-pin?mode=change")}
          style={{ marginTop: spacing.md, alignSelf: "stretch" }}
        />
      </Card>

      <SectionLabel>Fake call</SectionLabel>
      <Card testID="settings-caller-card">
        <Field
          label="Default caller name"
          testID="settings-caller-input"
          placeholder="Mom"
          value={caller}
          onChangeText={setCaller}
        />
        <Btn
          label="Save caller name"
          variant="secondary"
          small
          testID="settings-caller-save"
          onPress={async () => {
            await saveFakeCaller(caller);
            showToast("Caller name saved");
          }}
          style={{ marginTop: spacing.md, alignSelf: "stretch" }}
        />
      </Card>

      <SectionLabel>Your SOS message</SectionLabel>
      <Card testID="settings-sos-preview-card">
        <Text style={s.preview} testID="settings-sos-preview">{preview}</Text>
        <Text style={s.previewNote}>
          Sent to {contacts.length || 0} trusted contact{contacts.length === 1 ? "" : "s"} with a live Google Maps link.
        </Text>
      </Card>

      <SectionLabel>The SafeHer Journal</SectionLabel>
      <Card
        onPress={() => router.push("/journal")}
        testID="settings-journal-card"
        style={s.rowCard}
      >
        <Ionicons name="book-outline" size={22} color="#FF8A84" />
        <View style={{ flex: 1 }}>
          <Text style={s.rowTitle}>Recycled-paper safety journal</Text>
          <Text style={s.rowDesc}>Coming soon — reserve your copy</Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color="#8C93A3" />
      </Card>

      <SectionLabel>Danger zone</SectionLabel>
      <Card testID="settings-reset-card">
        <View style={s.row}>
          <Ionicons name="warning-outline" size={22} color="#EF4444" />
          <View style={{ flex: 1 }}>
            <Text style={s.rowTitle}>Reset SafeHer</Text>
            <Text style={s.rowDesc}>Erases your PIN, contacts, timers and reservations from this device.</Text>
          </View>
        </View>
        <Btn
          label={confirmReset ? "Tap again to confirm reset" : "Reset everything"}
          variant="danger"
          small
          testID="settings-reset-button"
          onPress={async () => {
            if (!confirmReset) {
              setConfirmReset(true);
              return;
            }
            await resetAll();
            router.replace("/setup-pin");
          }}
          style={{ marginTop: spacing.md, alignSelf: "stretch" }}
        />
      </Card>

      <Text style={s.about} testID="settings-about">
        SafeHer v1.0.0 · 100% offline · No account, no tracking — your data never leaves this device.
      </Text>
    </Screen>
  );
}

const useStyles = makeStyles((colors) => ({
  row: { flexDirection: "row", gap: spacing.md, alignItems: "flex-start" },
  rowCard: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  rowTitle: { color: colors.onSurface, fontFamily: fonts.text, fontSize: 15, fontWeight: "700" },
  rowDesc: { color: colors.muted, fontFamily: fonts.text, fontSize: 12, lineHeight: 18, marginTop: 2 },
  preview: { color: colors.onSurfaceSecondary, fontFamily: fonts.text, fontSize: 13, lineHeight: 20 },
  previewNote: { color: colors.muted, fontFamily: fonts.text, fontSize: 11, marginTop: spacing.md },
  about: {
    color: colors.muted,
    fontFamily: fonts.text,
    fontSize: 11,
    textAlign: "center",
    marginTop: spacing.xl,
    lineHeight: 18,
  },
}));
