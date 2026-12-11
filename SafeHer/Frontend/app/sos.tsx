import { useEffect, useRef, useState } from "react";
import { ActivityIndicator, Pressable, Text, View, Vibration } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import * as Haptics from "expo-haptics";
import { activateKeepAwakeAsync, deactivateKeepAwake } from "expo-keep-awake";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Ionicons from "@react-native-vector-icons/ionicons";

import { Btn, Card } from "@/src/components/ui";
import { useApp } from "@/src/store/app";
import { sosSession } from "@/src/lib/session";
import { startSiren, stopSiren } from "@/src/lib/sound";
import { getCurrentLocation, mapsUrl } from "@/src/lib/location";
import { buildSOSMessage, dispatchSMS } from "@/src/lib/sos";
import { makeStyles, spacing, fonts, useTheme } from "@/src/theme";

const COUNTDOWN_SECONDS = 5;

export default function SosScreen() {
  const { auto, note } = useLocalSearchParams<{ auto?: string; note?: string }>();
  const { contacts } = useApp();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  const [phase, setPhase] = useState<"countdown" | "dispatching" | "sent">("countdown");
  const [count, setCount] = useState(COUNTDOWN_SECONDS);
  const [logs, setLogs] = useState<string[]>([]);
  const [sirenOn, setSirenOn] = useState(true);
  const dispatched = useRef(false);
  const contactsRef = useRef(contacts);

  useEffect(() => {
    contactsRef.current = contacts;
  }, [contacts]);

  useEffect(() => {
    sosSession.active = true;
    activateKeepAwakeAsync();
    startSiren();
    Vibration.vibrate([0, 700, 400, 700, 400, 700, 2500], true);
    return () => {
      sosSession.active = false;
      stopSiren();
      Vibration.cancel();
      deactivateKeepAwake();
    };
  }, []);

  useEffect(() => {
    if (phase !== "countdown") return;
    if (count <= 0) {
      if (!dispatched.current) {
        dispatched.current = true;
        void dispatch();
      }
      return;
    }
    const t = setTimeout(() => setCount((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [count, phase]);

  function addLog(line: string) {
    setLogs((l) => [...l, line]);
  }

  async function dispatch() {
    setPhase("dispatching");
    addLog("Siren active — drawing attention around you");
    const list = contactsRef.current;
    if (!list.length) {
      addLog("No trusted contacts added — add one below, the siren stays on");
    } else {
      addLog(`Opening Messages with your SOS for ${list.length} trusted contact${list.length > 1 ? "s" : ""}…`);
    }
    const loc = await getCurrentLocation(7000);
    if (loc) addLog(`Live location attached: ${loc.lat.toFixed(5)}, ${loc.lng.toFixed(5)}`);
    else addLog("Location unavailable — sending without a map link");
    const msg = buildSOSMessage(loc ? mapsUrl(loc) : null, note || null);
    const res = await dispatchSMS(list, msg);
    switch (res) {
      case "sent":
        addLog("Messages opened — press SEND on each SMS now");
        break;
      case "queued":
        addLog("SMS queued — your phone will send it automatically");
        break;
      case "cancelled":
        addLog("SMS window closed — tap “Send SMS again” to retry");
        break;
      case "no_contacts":
        addLog("SMS not sent — no trusted contacts saved yet");
        break;
      case "unsupported":
        addLog("SMS not available here — on your phone this opens Messages pre-filled");
        break;
      default:
        addLog("Could not open Messages — tap “Send SMS again”");
    }
    setPhase("sent");
  }

  function end() {
    router.replace("/(tabs)");
  }

  function toggleSiren() {
    if (sirenOn) {
      stopSiren();
      setSirenOn(false);
    } else {
      void startSiren();
      setSirenOn(true);
    }
  }

  const s = useStyles();
  return (
    <View style={[s.root, { paddingTop: insets.top, paddingBottom: insets.bottom + spacing.lg }]} testID="sos-screen">
      {/* Urgency header */}
      <View style={s.header}>
        <Text style={s.headerTitle}>{auto === "1" ? "CHECK-IN MISSED" : "SOS ACTIVE"}</Text>
        <Text style={s.headerSub}>
          {auto === "1"
            ? "Your safety timer expired without a check-in"
            : "Your alert is being sent to trusted contacts"}
        </Text>
        <View style={s.pulseRow} pointerEvents="none">
          <Ionicons name="warning" size={22} color="#FFFFFF" />
        </View>
      </View>

      {phase === "countdown" && (
        <View style={s.center} testID="sos-countdown">
          <Text style={s.countNumber}>{count}</Text>
          <Text style={s.countLabel}>Sending alert in {count} second{count === 1 ? "" : "s"}</Text>
          <Text style={s.countHint}>Siren is ON — people around you can hear it</Text>
          <Btn
            label="Cancel — I'm safe"
            variant="secondary"
            icon="close"
            testID="sos-cancel-button"
            onPress={end}
            style={{ marginTop: spacing.xl, alignSelf: "stretch", marginHorizontal: spacing.xl }}
          />
        </View>
      )}

      {phase === "dispatching" && (
        <View style={s.center} testID="sos-dispatching">
          <ActivityIndicator size="large" color={colors.brandPrimary} />
          <Text style={s.countLabel} testID="sos-dispatching-text">Dispatching emergency SMS & location link…</Text>
        </View>
      )}

      {phase === "sent" && (
        <View style={{ flex: 1 }} testID="sos-sent">
          <Card style={{ marginHorizontal: spacing.lg }} testID="sos-log-card">
            {logs.map((l, i) => (
              <View key={i} style={s.logRow} testID={`sos-log-${i}`}>
                <Ionicons name={i === 0 ? "megaphone-outline" : "checkmark-circle-outline"} size={16} color={colors.onBrandTertiary} />
                <Text style={s.logText}>{l}</Text>
              </View>
            ))}
          </Card>

          <View style={s.actions}>
            <Btn
              label="I'm safe — end alert"
              variant="success"
              icon="shield-checkmark-outline"
              testID="sos-safe-button"
              onPress={end}
              style={{ alignSelf: "stretch" }}
            />
            <Btn
              label="Send SMS again"
              variant="secondary"
              icon="chatbubble-ellipses-outline"
              testID="sos-resend-button"
              onPress={() => void dispatch()}
              style={{ alignSelf: "stretch" }}
            />
            <Btn
              label={sirenOn ? "Stop siren" : "Start siren"}
              variant="secondary"
              icon={sirenOn ? "volume-mute-outline" : "volume-high-outline"}
              testID="sos-siren-toggle"
              onPress={toggleSiren}
              style={{ alignSelf: "stretch" }}
            />
            {contactsRef.current.length === 0 && (
              <Btn
                label="Add a trusted contact"
                variant="ghost"
                icon="person-add-outline"
                testID="sos-add-contact-button"
                onPress={() => router.push("/contact-edit")}
                style={{ alignSelf: "stretch" }}
              />
            )}
          </View>
        </View>
      )}

      {/* Extra haptic pulse during countdown */}
      {phase === "countdown" && <Pressable style={{ flex: 1 }} onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy)} />}
    </View>
  );
}

const useStyles = makeStyles((colors) => ({
  root: { flex: 1, backgroundColor: colors.surface },
  header: {
    backgroundColor: colors.brandPrimary,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
    alignItems: "center",
  },
  headerTitle: { color: colors.onBrandPrimary, fontFamily: fonts.display, fontSize: 44, letterSpacing: 2 },
  headerSub: { color: "rgba(255,255,255,0.85)", fontFamily: fonts.text, fontSize: 13, marginTop: 4, textAlign: "center" },
  pulseRow: { marginTop: spacing.md, opacity: 0.9 },
  center: { flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: spacing.xl },
  countNumber: { color: colors.brandPrimary, fontFamily: fonts.display, fontSize: 120 },
  countLabel: { color: colors.onSurface, fontFamily: fonts.text, fontSize: 16, fontWeight: "700", marginTop: spacing.sm, textAlign: "center" },
  countHint: { color: colors.muted, fontFamily: fonts.text, fontSize: 13, marginTop: spacing.sm, textAlign: "center" },
  logRow: { flexDirection: "row", gap: spacing.sm, marginBottom: spacing.md, alignItems: "flex-start" },
  logText: { flex: 1, color: colors.onSurfaceSecondary, fontFamily: fonts.text, fontSize: 13, lineHeight: 19 },
  actions: {
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
}));
