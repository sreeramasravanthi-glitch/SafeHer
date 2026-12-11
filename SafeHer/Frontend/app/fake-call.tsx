import { useEffect, useState } from "react";
import { Pressable, Text, Vibration, View } from "react-native";
import { useRouter } from "expo-router";
import { activateKeepAwakeAsync, deactivateKeepAwake } from "expo-keep-awake";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Ionicons from "@react-native-vector-icons/ionicons";
import { Btn, Card, Chip, Field, Screen, SectionLabel } from "@/src/components/ui";
import { useApp } from "@/src/store/app";
import { startRingtone, stopRingtone } from "@/src/lib/sound";
import { makeStyles, radius, spacing, fonts } from "@/src/theme";

const PRESETS = ["Mom", "Dad", "Bestie", "Office", "Partner"];

function fmt(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function FakeCall() {
  const { fakeCaller, saveFakeCaller } = useApp();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [name, setName] = useState(fakeCaller);
  const [phase, setPhase] = useState<"setup" | "incoming" | "active">("setup");
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (phase === "incoming") {
      startRingtone();
      Vibration.vibrate([0, 1000, 1000, 1000, 1000], true);
      activateKeepAwakeAsync();
    }
    if (phase === "active") {
      stopRingtone();
      Vibration.cancel();
      const t = setInterval(() => setSeconds((s) => s + 1), 1000);
      return () => clearInterval(t);
    }
    return () => {};
  }, [phase]);

  useEffect(() => {
    return () => {
      stopRingtone();
      Vibration.cancel();
      deactivateKeepAwake();
    };
  }, []);

  async function start() {
    await saveFakeCaller(name);
    setSeconds(0);
    setPhase("incoming");
  }

  function accept() {
    setPhase("active");
  }

  function hangup() {
    router.back();
  }

  const initials = (name || "Mom").slice(0, 1).toUpperCase();
  const s = useStyles();

  if (phase === "setup") {
    return (
      <Screen scroll contentContainerStyle={{ paddingBottom: spacing["2xl"] }}>
        <View testID="fake-call-setup">
          <View style={{ paddingTop: spacing.md }}>
            <Text style={s.title}>Fake Call</Text>
            <Text style={s.subtitle}>
              A believable way out. Your phone rings with a real call screen — pretend to answer and step away.
            </Text>
          </View>

          <SectionLabel>Quick caller presets</SectionLabel>
          <View style={{ height: 56 }}>
            <View style={s.presets}>
              {PRESETS.map((p) => (
                <Chip
                  key={p}
                  label={p}
                  active={name === p}
                  onPress={() => setName(p)}
                  testID={`fakecall-preset-${p.toLowerCase()}`}
                />
              ))}
            </View>
          </View>

          <Field
            label="Caller name on your screen"
            testID="fakecall-name-input"
            placeholder="Who should call you?"
            value={name}
            onChangeText={setName}
          />

          <Card style={{ marginTop: spacing.lg }} testID="fakecall-info-card">
            <View style={s.infoRow}>
              <Ionicons name="information-circle-outline" size={20} color="#F97316" />
              <Text style={s.infoText}>
                The ringtone and vibration look and feel exactly like a real call. Decline ends it silently.
              </Text>
            </View>
          </Card>

          <Btn
            label="Start fake call"
            variant="primary"
            icon="call"
            testID="fakecall-start-button"
            onPress={start}
            style={{ marginTop: spacing.xl }}
          />
        </View>
      </Screen>
    );
  }

  // incoming / active — full-bleed dark call screen
  return (
    <View style={[s.callRoot, { paddingTop: insets.top + spacing["3xl"], paddingBottom: insets.bottom + spacing["2xl"] }]} testID="fake-call-screen">
      {phase === "incoming" ? (
        <View testID="fakecall-incoming" style={{ flex: 1, alignItems: "center" }}>
          <Text style={s.callLabel}>Mobile…</Text>
          <View style={s.avatarBig}>
            <Text style={s.avatarBigText}>{initials}</Text>
          </View>
          <Text style={s.callerName}>{name}</Text>
          <Text style={s.callerSub}>SafeHer fake call</Text>
          <View style={{ flex: 1 }} />
          <View style={s.answerRow}>
            <View style={{ alignItems: "center", gap: spacing.sm }}>
              <Pressable
                testID="fakecall-decline-button"
                onPress={hangup}
                style={[s.circleBtn, { backgroundColor: "#EF4444" }]}
              >
                <Ionicons name="close" size={34} color="#FFFFFF" />
              </Pressable>
              <Text style={s.circleLabel}>Decline</Text>
            </View>
            <View style={{ alignItems: "center", gap: spacing.sm }}>
              <Pressable
                testID="fakecall-accept-button"
                onPress={accept}
                style={[s.circleBtn, { backgroundColor: "#10B981" }]}
              >
                <Ionicons name="call" size={32} color="#FFFFFF" />
              </Pressable>
              <Text style={s.circleLabel}>Accept</Text>
            </View>
          </View>
        </View>
      ) : (
        <View testID="fakecall-active" style={{ flex: 1, alignItems: "center" }}>
          <Text style={s.callerNameSmall}>{name}</Text>
          <Text style={s.timer} testID="fakecall-timer">{fmt(seconds)}</Text>
          <View style={{ flex: 1 }} />
          <View style={s.grid}>
            {[
              { icon: "mic-off-outline", label: "mute" },
              { icon: "keypad-outline", label: "keypad" },
              { icon: "volume-high-outline", label: "speaker" },
              { icon: "person-add-outline", label: "add" },
            ].map((b) => (
              <View key={b.label} style={s.gridBtn}>
                <Ionicons name={b.icon as any} size={26} color="#F4F5F7" />
                <Text style={s.gridLabel}>{b.label}</Text>
              </View>
            ))}
          </View>
          <Pressable testID="fakecall-end-button" onPress={hangup} style={[s.circleBtn, { backgroundColor: "#EF4444", marginTop: spacing["2xl"] }]}>
            <Ionicons name="call" size={32} color="#FFFFFF" style={{ transform: [{ rotate: "135deg" }] }} />
          </Pressable>
        </View>
      )}
    </View>
  );
}

const useStyles = makeStyles((colors) => ({
  title: { color: colors.onSurface, fontFamily: fonts.display, fontSize: 30 },
  subtitle: { color: colors.muted, fontFamily: fonts.text, fontSize: 13, lineHeight: 20, marginTop: spacing.sm },
  presets: { flexDirection: "row", gap: spacing.sm, alignItems: "center", paddingRight: spacing.lg },
  infoRow: { flexDirection: "row", gap: spacing.sm, alignItems: "flex-start" },
  infoText: { flex: 1, color: colors.onSurfaceSecondary, fontFamily: fonts.text, fontSize: 13, lineHeight: 19 },

  callRoot: { flex: 1, backgroundColor: "#000000", alignItems: "center" },
  callLabel: { color: "rgba(255,255,255,0.6)", fontFamily: fonts.text, fontSize: 14, marginTop: spacing.xl },
  avatarBig: {
    width: 110,
    height: 110,
    borderRadius: radius.pill,
    backgroundColor: "#202430",
    alignItems: "center",
    justifyContent: "center",
    marginTop: spacing["3xl"],
  },
  avatarBigText: { color: "#F4F5F7", fontFamily: fonts.display, fontSize: 48 },
  callerName: { color: "#FFFFFF", fontFamily: fonts.display, fontSize: 40, marginTop: spacing.lg },
  callerSub: { color: "rgba(255,255,255,0.5)", fontFamily: fonts.text, fontSize: 13, marginTop: spacing.xs },
  answerRow: { flexDirection: "row", justifyContent: "space-around", alignSelf: "stretch", paddingHorizontal: spacing["2xl"] },
  circleBtn: { width: 72, height: 72, borderRadius: radius.pill, alignItems: "center", justifyContent: "center" },
  circleLabel: { color: "rgba(255,255,255,0.7)", fontFamily: fonts.text, fontSize: 12 },
  callerNameSmall: { color: "#FFFFFF", fontFamily: fonts.display, fontSize: 28 },
  timer: { color: "rgba(255,255,255,0.7)", fontFamily: fonts.display, fontSize: 20, marginTop: spacing.xs },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: spacing.xl,
    paddingHorizontal: spacing.xl,
  },
  gridBtn: { alignItems: "center", gap: 4 },
  gridLabel: { color: "rgba(255,255,255,0.6)", fontFamily: fonts.text, fontSize: 11 },
}));
