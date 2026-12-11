import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { useRouter } from "expo-router";

import { Btn, Card, Chip, Field, Screen, SectionLabel } from "@/src/components/ui";
import { useApp } from "@/src/store/app";
import { scheduleCheckinNotification } from "@/src/lib/checkin";
import { makeStyles, spacing, fonts } from "@/src/theme";

const PRESETS = [15, 30, 60, 120];

function fmt(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const sec = total % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(sec)}` : `${pad(m)}:${pad(sec)}`;
}

export default function CheckIn() {
  const { checkin, startCheckin, cancelCheckin, extendCheckin, showToast } = useApp();
  const router = useRouter();
  const [now, setNow] = useState(Date.now());
  const [preset, setPreset] = useState<number>(30);
  const [custom, setCustom] = useState("");
  const [note, setNote] = useState("");

  const s = useStyles();

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const remaining = checkin ? checkin.endsAt - now : 0;
  const active = !!checkin && remaining > 0;

  async function start() {
    const mins = custom ? parseInt(custom, 10) : preset;
    if (!mins || mins < 1) {
      showToast("Pick a duration first");
      return;
    }
    await startCheckin(mins, note.trim());
    const scheduled = await scheduleCheckinNotification(Date.now() + mins * 60_000);
    showToast(
      scheduled
        ? "Safety timer armed — a lock-screen alert fires if you miss it"
        : "Timer started",
    );
  }

  return (
    <Screen scroll contentContainerStyle={{ paddingBottom: spacing["2xl"] }}>
      <View style={{ paddingTop: spacing.md }} testID="checkin-screen">
        <Text style={s.title}>Check-in Timer</Text>
        <Text style={s.subtitle}>
          Tell SafeHer where you&apos;re going. If you don&apos;t check in when the timer ends, your trusted contacts are alerted automatically.
        </Text>

        {active ? (
          <Card style={[s.activeCard, { borderColor: "#F59E0B" }]} testID="checkin-active-card">
            <Text style={s.activeLabel}>TIMER RUNNING</Text>
            <Text style={s.activeValue} testID="checkin-countdown">{fmt(remaining)}</Text>
            {checkin?.note ? <Text style={s.activeNote}>“{checkin.note}”</Text> : null}
            <View style={s.activeBtns}>
              <Btn
                label="+5 min"
                variant="secondary"
                small
                testID="checkin-extend-button"
                onPress={() => {
                  extendCheckin(5);
                  showToast("Added 5 minutes");
                }}
                style={{ flex: 1 }}
              />
              <Btn
                label="I'm safe — end"
                variant="success"
                small
                testID="checkin-end-button"
                onPress={() => {
                  cancelCheckin();
                  showToast("Check-in ended — you're safe");
                }}
                style={{ flex: 2 }}
              />
            </View>
            <Btn
              label="Send SOS now"
              variant="danger"
              icon="warning-outline"
              testID="checkin-sos-now-button"
              onPress={() =>
                router.push({
                  pathname: "/sos",
                  params: { note: checkin?.note ?? "" },
                })
              }
              style={{ marginTop: spacing.md }}
            />
          </Card>
        ) : (
          <>
            <SectionLabel>How long will you be?</SectionLabel>
            <View style={s.presets}>
              {PRESETS.map((p) => (
                <Chip
                  key={p}
                  label={p >= 60 ? `${p / 60} hr` : `${p} min`}
                  active={!custom && preset === p}
                  onPress={() => {
                    setPreset(p);
                    setCustom("");
                  }}
                  testID={`checkin-preset-${p}`}
                />
              ))}
            </View>
            <Field
              label="Or custom minutes"
              testID="checkin-custom-input"
              placeholder="e.g. 45"
              keyboardType="number-pad"
              value={custom}
              onChangeText={(v) => setCustom(v.replace(/[^0-9]/g, "").slice(0, 3))}
            />
            <Field
              label="Where are you going? (shared in your SOS)"
              testID="checkin-note-input"
              placeholder="e.g. Late shift at the office, cab home by 11"
              value={note}
              onChangeText={setNote}
              multiline
              style={{ minHeight: 72, paddingTop: 14 }}
            />
            <Btn
              label="Start safety timer"
              variant="primary"
              icon="timer-outline"
              testID="checkin-start-button"
              onPress={start}
              style={{ marginTop: spacing.lg }}
            />
            <Text style={s.autoNote} testID="checkin-auto-note">
              When the timer ends: siren starts and your SOS SMS (with live location) opens for your trusted contacts — automatically.
            </Text>
          </>
        )}
      </View>
    </Screen>
  );
}

const useStyles = makeStyles((colors) => ({
  title: { color: colors.onSurface, fontFamily: fonts.display, fontSize: 30 },
  subtitle: { color: colors.muted, fontFamily: fonts.text, fontSize: 13, lineHeight: 20, marginTop: spacing.sm },
  activeCard: { marginTop: spacing.lg },
  activeLabel: { color: colors.warning, fontFamily: fonts.text, fontSize: 11, fontWeight: "700", letterSpacing: 1.2 },
  activeValue: { color: colors.onSurface, fontFamily: fonts.display, fontSize: 64, marginTop: spacing.sm },
  activeNote: { color: colors.onSurfaceTertiary, fontFamily: fonts.text, fontSize: 13, marginTop: spacing.xs },
  activeBtns: { flexDirection: "row", gap: spacing.sm, marginTop: spacing.lg },
  presets: { flexDirection: "row", gap: spacing.sm, flexWrap: "wrap", marginBottom: spacing.lg },
  autoNote: {
    color: colors.muted,
    fontFamily: fonts.text,
    fontSize: 12,
    lineHeight: 19,
    textAlign: "center",
    marginTop: spacing.lg,
  },
}));
