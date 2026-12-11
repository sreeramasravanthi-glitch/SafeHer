import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { useRouter } from "expo-router";
import Ionicons from "@react-native-vector-icons/ionicons";
import { Image } from "expo-image";

import { SosButton } from "@/src/components/sos-button";
import { Btn, Card, OfflineBadge, Screen, SectionLabel } from "@/src/components/ui";
import { useApp } from "@/src/store/app";
import { isSirenPlaying, startSiren, stopSiren } from "@/src/lib/sound";
import { getCurrentLocation, mapsUrl } from "@/src/lib/location";
import { dispatchSMS } from "@/src/lib/sos";
import { makeStyles, radius, spacing, fonts, useTheme } from "@/src/theme";

function fmt(ms: number): string {
  const total = Math.floor(ms / 1000);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const sec = total % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(sec)}` : `${pad(m)}:${pad(sec)}`;
}

export default function Home() {
  const { colors } = useTheme();
  const s = useStyles();
  const router = useRouter();
  const { contacts, checkin, cancelCheckin, extendCheckin, showToast } = useApp();
  const [now, setNow] = useState(Date.now());
  const [sirenOn, setSirenOn] = useState(isSirenPlaying());

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const remaining = checkin ? Math.max(0, checkin.endsAt - now) : 0;
  const timerActive = !!checkin && remaining > 0;

  async function toggleSiren() {
    if (isSirenPlaying()) {
      stopSiren();
      setSirenOn(false);
      showToast("Siren stopped");
    } else {
      await startSiren();
      setSirenOn(true);
      showToast("Siren on — tap again to stop");
    }
  }

  async function shareLocation() {
    if (!contacts.length) {
      showToast("Add a trusted contact first");
      return;
    }
    const loc = await getCurrentLocation();
    if (!loc) {
      showToast("Location unavailable — check permissions");
      return;
    }
    const res = await dispatchSMS(contacts, `I'm sharing my location with you: ${mapsUrl(loc)} — sent from SafeHer.`);
    if (res === "sent") showToast("Messages opened — press send");
    else if (res === "unsupported") showToast("Open SafeHer on your phone to send SMS");
  }

  return (
    <Screen scroll contentContainerStyle={{ paddingBottom: spacing.xl }}>
      {/* Top row */}
      <View style={s.topRow}>
        <View style={{ flex: 1 }}>
          <Text style={s.brand} testID="home-title">SafeHer</Text>
          <Text style={s.brandSub}>Your safety command center</Text>
        </View>
        <OfflineBadge />
        <Pressable
          testID="home-settings-button"
          onPress={() => router.push("/settings")}
          style={s.gear}
          hitSlop={8}
        >
          <Ionicons name="settings-outline" size={22} color={colors.onSurfaceTertiary} />
        </Pressable>
      </View>

      {/* Check-in status */}
      {timerActive ? (
        <Card style={[s.timerCard, { borderColor: colors.warning }]} testID="home-checkin-active-card">
          <View style={s.timerRow}>
            <View style={{ flex: 1 }}>
              <Text style={s.timerLabel}>CHECK-IN TIMER ACTIVE</Text>
              <Text style={s.timerValue}>{fmt(remaining)}</Text>
              {checkin?.note ? <Text style={s.timerNote}>“{checkin.note}”</Text> : null}
            </View>
            <Ionicons name="timer" size={30} color={colors.warning} />
          </View>
          <View style={s.timerBtns}>
            <Btn
              label="+5 min"
              variant="secondary"
              small
              testID="home-checkin-extend-button"
              onPress={() => {
                extendCheckin(5);
                showToast("Added 5 minutes");
              }}
              style={{ flex: 1 }}
            />
            <Btn
              label="End timer"
              variant="secondary"
              small
              testID="home-checkin-end-button"
              onPress={() => {
                cancelCheckin();
                showToast("Check-in ended — you're safe");
              }}
              style={{ flex: 1 }}
            />
            <Btn
              label="SOS now"
              variant="danger"
              small
              testID="home-checkin-sos-button"
              onPress={() =>
                router.push({
                  pathname: "/sos",
                  params: { note: checkin?.note ?? "" },
                })
              }
              style={{ flex: 1 }}
            />
          </View>
        </Card>
      ) : (
        <Card onPress={() => router.push("/checkin")} testID="home-checkin-idle-card" style={s.timerIdle}>
          <View style={s.timerRow}>
            <View style={{ flex: 1 }}>
              <Text style={s.timerLabelIdle}>Going somewhere?</Text>
              <Text style={s.timerIdleText}>
                Start a check-in timer — we alert your contacts automatically if you don&apos;t check in.
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.muted} />
          </View>
        </Card>
      )}

      {/* SOS */}
      <View style={s.sosZone}>
        <SosButton />
      </View>

      {/* Quick actions */}
      <SectionLabel>Quick actions</SectionLabel>
      <View style={s.grid}>
        <ActionCard
          testID="home-action-fake-call"
          icon="call-outline"
          title="Fake Call"
          desc="Exit any situation"
          onPress={() => router.push("/fake-call")}
        />
        <ActionCard
          testID="home-action-siren"
          icon={sirenOn ? "volume-mute-outline" : "volume-high-outline"}
          title={sirenOn ? "Stop Siren" : "Siren"}
          desc="Loud attention alarm"
          onPress={toggleSiren}
          danger={sirenOn}
        />
        <ActionCard
          testID="home-action-checkin"
          icon="timer-outline"
          title="Check-in"
          desc="Auto-alert timer"
          onPress={() => router.push("/checkin")}
        />
        <ActionCard
          testID="home-action-share-location"
          icon="location-outline"
          title="Share Location"
          desc="SMS live map link"
          onPress={shareLocation}
        />
      </View>

      {/* Journal banner */}
      <Card onPress={() => router.push("/journal")} testID="home-journal-card" style={{ marginTop: spacing.lg }}>
        <View style={s.journalRow}>
          <Image
            source={{ uri: "https://images.unsplash.com/photo-1585842630354-c6766ebf210d?w=200&q=60" }}
            style={s.journalThumb}
          />
          <View style={{ flex: 1 }}>
            <Text style={s.journalTitle}>The SafeHer Journal</Text>
            <Text style={s.journalText} numberOfLines={2}>
              Our recycled-paper safety journal is coming soon — reserve your copy.
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.muted} />
        </View>
      </Card>

      <Text style={s.footer} testID="home-footer-note">
        100% offline · No account · Your data never leaves this device
      </Text>
    </Screen>
  );
}

function ActionCard({
  icon,
  title,
  desc,
  onPress,
  testID,
  danger = false,
}: {
  icon: string;
  title: string;
  desc: string;
  onPress: () => void;
  testID: string;
  danger?: boolean;
}) {
  const { colors } = useTheme();
  const s = useStyles();
  return (
    <Card onPress={onPress} testID={testID} style={s.actionCard}>
      <View style={[s.actionIcon, danger && { backgroundColor: colors.brandTertiary }]}>
        <Ionicons name={icon as any} size={24} color={danger ? colors.brandPrimary : colors.onBrandTertiary} />
      </View>
      <Text style={s.actionTitle}>{title}</Text>
      <Text style={s.actionDesc}>{desc}</Text>
    </Card>
  );
}

const useStyles = makeStyles((colors) => ({
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
  },
  brand: { color: colors.onSurface, fontFamily: fonts.display, fontSize: 34, letterSpacing: 0.5 },
  brandSub: { color: colors.muted, fontFamily: fonts.text, fontSize: 11, letterSpacing: 1.4, textTransform: "uppercase" },
  gear: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceSecondary,
    alignItems: "center",
    justifyContent: "center",
  },

  timerCard: { borderColor: colors.warning },
  timerRow: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  timerLabel: {
    color: colors.warning,
    fontFamily: fonts.text,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2,
  },
  timerValue: {
    color: colors.onSurface,
    fontFamily: fonts.display,
    fontSize: 44,
    marginTop: 2,
  },
  timerNote: { color: colors.onSurfaceTertiary, fontFamily: fonts.text, fontSize: 13, marginTop: 2 },
  timerBtns: { flexDirection: "row", gap: spacing.sm, marginTop: spacing.lg },
  timerIdle: {},
  timerLabelIdle: { color: colors.onSurface, fontFamily: fonts.display, fontSize: 20 },
  timerIdleText: { color: colors.muted, fontFamily: fonts.text, fontSize: 13, marginTop: 2, lineHeight: 19 },

  sosZone: { alignItems: "center", paddingVertical: spacing["2xl"] },

  grid: { flexDirection: "row", flexWrap: "wrap", gap: spacing.md },
  actionCard: { flexBasis: "47.5%", flexGrow: 1, padding: spacing.md },
  actionIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceTertiary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.md,
  },
  actionTitle: { color: colors.onSurface, fontFamily: fonts.text, fontSize: 15, fontWeight: "700" },
  actionDesc: { color: colors.muted, fontFamily: fonts.text, fontSize: 12, marginTop: 2 },

  journalRow: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  journalThumb: { width: 56, height: 56, borderRadius: radius.md },
  journalTitle: { color: colors.onSurface, fontFamily: fonts.display, fontSize: 18 },
  journalText: { color: colors.muted, fontFamily: fonts.text, fontSize: 12, marginTop: 2, lineHeight: 17 },

  footer: {
    color: colors.muted,
    fontFamily: fonts.text,
    fontSize: 11,
    textAlign: "center",
    marginTop: spacing.xl,
    letterSpacing: 0.4,
  },
}));
