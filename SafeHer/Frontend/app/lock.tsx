import { useState } from "react";
import { Text, View } from "react-native";
import { useRouter } from "expo-router";
import Ionicons from "@react-native-vector-icons/ionicons";
import { Image } from "expo-image";

import { Btn, Card, Field, Screen, SectionLabel } from "@/src/components/ui";
import { useApp } from "@/src/store/app";
import { JOURNAL } from "@/src/data/content";
import { makeStyles, radius, spacing, fonts } from "@/src/theme";

export default function Journal() {
  const { journalRsvp, saveJournalRsvp, showToast } = useApp();
  const router = useRouter();
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const s = useStyles();

  async function reserve() {
    if (!name.trim() || !contact.trim()) {
      showToast("Add your name and a way to reach you");
      return;
    }
    await saveJournalRsvp();
    showToast("You're on the list — we'll reach out when it ships");
  }

  return (
    <Screen scroll contentContainerStyle={{ paddingBottom: spacing["2xl"] }} >
      <View testID="journal-screen">
        <Image
          source={{ uri: "https://images.unsplash.com/photo-1585842630354-c6766ebf210d?w=800&q=70" }}
          style={s.hero}
          resizeMode="cover"
        />
        <View style={{ marginTop: spacing.lg }}>
          <Text style={s.title}>{JOURNAL.title}</Text>
          <Text style={s.tagline}>{JOURNAL.tagline}</Text>
        </View>

        <Card style={{ marginTop: spacing.lg }} testID="journal-description-card">
          <Text style={s.desc}>{JOURNAL.description}</Text>
        </Card>

        <SectionLabel>What&apos;s inside</SectionLabel>
        <View style={s.grid}>
          {JOURNAL.modules.map((m) => (
            <Card key={m.title} style={s.module} testID={`journal-module-${m.title.toLowerCase().replace(/[^a-z]+/g, "-")}`}>
              <View style={s.moduleIcon}>
                <Ionicons name={m.icon as any} size={22} color="#FF8A84" />
              </View>
              <Text style={s.moduleTitle}>{m.title}</Text>
              <Text style={s.moduleDesc}>{m.desc}</Text>
            </Card>
          ))}
        </View>

        <SectionLabel>Reserve your copy</SectionLabel>
        {journalRsvp ? (
          <Card style={{ alignItems: "center" }} testID="journal-reserved-card">
            <Ionicons name="checkmark-circle" size={40} color="#10B981" />
            <Text style={s.reservedTitle}>You&apos;re on the list!</Text>
            <Text style={s.reservedText}>
              Saved on your device. We&apos;ll reach out on launch — no internet was needed for any of this.
            </Text>
            <Btn
              label="Back to safety tools"
              variant="secondary"
              small
              testID="journal-back-button"
              onPress={() => router.back()}
              style={{ marginTop: spacing.md, alignSelf: "stretch" }}
            />
          </Card>
        ) : (
          <Card testID="journal-reserve-card">
            <Field
              label="Your name"
              testID="journal-rsvp-name"
              placeholder="What should we call you?"
              value={name}
              onChangeText={setName}
            />
            <View style={{ height: spacing.md }} />
            <Field
              label="Phone or email"
              testID="journal-rsvp-contact"
              placeholder="How do we reach you?"
              value={contact}
              onChangeText={setContact}
              autoCapitalize="none"
            />
            <Btn
              label="Reserve my copy"
              variant="primary"
              icon="book-outline"
              testID="journal-rsvp-submit"
              onPress={reserve}
              style={{ marginTop: spacing.lg }}
            />
            <Text style={s.privateNote}>Stored on this device only — fully offline.</Text>
          </Card>
        )}
      </View>
    </Screen>
  );
}

const useStyles = makeStyles((colors) => ({
  hero: { width: "100%", height: 180, borderRadius: radius.lg, backgroundColor: colors.surfaceTertiary },
  title: { color: colors.onSurface, fontFamily: fonts.display, fontSize: 32 },
  tagline: { color: colors.onBrandTertiary, fontFamily: fonts.text, fontSize: 13, marginTop: 4 },
  desc: { color: colors.onSurfaceSecondary, fontFamily: fonts.text, fontSize: 14, lineHeight: 22 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: spacing.md },
  module: { flexBasis: "47.5%", flexGrow: 1, padding: spacing.md },
  moduleIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.brandTertiary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.md,
  },
  moduleTitle: { color: colors.onSurface, fontFamily: fonts.text, fontSize: 14, fontWeight: "700" },
  moduleDesc: { color: colors.muted, fontFamily: fonts.text, fontSize: 12, marginTop: 4, lineHeight: 17 },
  reservedTitle: { color: colors.onSurface, fontFamily: fonts.display, fontSize: 22, marginTop: spacing.sm },
  reservedText: { color: colors.muted, fontFamily: fonts.text, fontSize: 13, textAlign: "center", lineHeight: 20, marginTop: spacing.xs },
  privateNote: { color: colors.muted, fontFamily: fonts.text, fontSize: 11, textAlign: "center", marginTop: spacing.md },
}));
