import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import Ionicons from "@react-native-vector-icons/ionicons";

import { Card, Chip, Field, Screen } from "@/src/components/ui";
import { ARTICLES, CATEGORIES } from "@/src/data/content";
import { makeStyles, spacing, fonts } from "@/src/theme";

export default function Learn() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("All");
  const s = useStyles();

  const filtered = ARTICLES.filter((a) => {
    const inCat = cat === "All" || a.category === cat;
    const needle = q.trim().toLowerCase();
    const inQ =
      !needle ||
      a.title.toLowerCase().includes(needle) ||
      a.intro.toLowerCase().includes(needle);
    return inCat && inQ;
  });

  return (
    <Screen scroll contentContainerStyle={{ paddingBottom: spacing["2xl"] }}>
      <View style={{ paddingTop: spacing.md }}>
        <Text style={s.title} testID="learn-title">Safety Library</Text>
        <Text style={s.subtitle}>8 offline guides — read them before you need them</Text>
      </View>

      <Field
        label="Search guides"
        testID="learn-search-input"
        placeholder="e.g. passwords, stalking, cab safety…"
        value={q}
        onChangeText={setQ}
      />

      {/* Category chips — one horizontal scroller, chips never wrap */}
      <View style={{ height: 56, marginTop: spacing.md }}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: spacing.sm, alignItems: "center", paddingRight: spacing.lg }}
        >
          {CATEGORIES.map((c) => (
            <Chip
              key={c}
              label={c}
              active={cat === c}
              onPress={() => setCat(c)}
              testID={`learn-chip-${c.toLowerCase().replace(/[^a-z]+/g, "-")}`}
            />
          ))}
        </ScrollView>
      </View>

      {filtered.length === 0 ? (
        <Text style={s.none} testID="learn-empty">No guides match your search.</Text>
      ) : (
        filtered.map((a) => (
          <Card
            key={a.slug}
            onPress={() => router.push(`/article?slug=${a.slug}`)}
            testID={`learn-article-${a.slug}`}
            style={{ marginBottom: spacing.md }}
          >
            <View style={s.cardRow}>
              <View style={{ flex: 1 }}>
                <Text style={s.cardTitle}>{a.title}</Text>
                <View style={s.metaRow}>
                  <Text style={s.category}>{a.category}</Text>
                  <View style={s.dot} />
                  <Text style={s.category}>{a.readMins} min read</Text>
                </View>
                <Text style={s.intro} numberOfLines={2}>{a.intro}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#8C93A3" />
            </View>
          </Card>
        ))
      )}
    </Screen>
  );
}

const useStyles = makeStyles((colors) => ({
  title: { color: colors.onSurface, fontFamily: fonts.display, fontSize: 30 },
  subtitle: { color: colors.muted, fontFamily: fonts.text, fontSize: 12, marginTop: 4, marginBottom: spacing.lg },
  cardRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  cardTitle: { color: colors.onSurface, fontFamily: fonts.text, fontSize: 16, fontWeight: "700" },
  metaRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm, marginTop: spacing.xs },
  category: { color: colors.onBrandTertiary, fontFamily: fonts.text, fontSize: 11, fontWeight: "600" },
  dot: { width: 3, height: 3, borderRadius: 2, backgroundColor: colors.muted },
  intro: { color: colors.muted, fontFamily: fonts.text, fontSize: 13, marginTop: spacing.sm, lineHeight: 19 },
  none: { color: colors.muted, fontFamily: fonts.text, fontSize: 13, textAlign: "center", marginTop: spacing.xl },
}));
