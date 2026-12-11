import { Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import Ionicons from "@react-native-vector-icons/ionicons";

import { Card, Empty, Header, Screen } from "@/src/components/ui";
import { ARTICLES } from "@/src/data/content";
import { makeStyles, radius, spacing, fonts } from "@/src/theme";

export default function Article() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const article = ARTICLES.find((a) => a.slug === slug);
  const s = useStyles();

  if (!article) {
    return (
      <Screen>
        <Header title="Guide" />
        <Empty icon="alert-circle-outline" title="Guide not found" text="Head back to the library and pick another guide." />
      </Screen>
    );
  }

  return (
    <Screen scroll contentContainerStyle={{ paddingBottom: spacing["2xl"] }}>
      <View testID={`article-screen-${article.slug}`}>
        <Header title={article.title} subtitle={`${article.category} · ${article.readMins} min read`} />
        <Card testID="article-intro-card">
          <Text style={s.intro}>{article.intro}</Text>
        </Card>

        {article.sections.map((sec, i) => (
          <View key={i} style={{ marginTop: spacing.xl }}>
            <Text style={s.sectionHeading} testID={`article-section-${i}`}>{sec.heading}</Text>
            {sec.points.map((p, j) => (
              <View key={j} style={s.pointRow}>
                <View style={s.pointDot}>
                  <Ionicons name="checkmark" size={12} color="#F97316" />
                </View>
                <Text style={s.pointText}>{p}</Text>
              </View>
            ))}
          </View>
        ))}

        <View style={s.footer}>
          <Ionicons name="cloud-offline-outline" size={16} color="#8C93A3" />
          <Text style={s.footerText}>From the offline SafeHer safety library — always available, even with no signal.</Text>
        </View>
      </View>
    </Screen>
  );
}

const useStyles = makeStyles((colors) => ({
  intro: { color: colors.onSurfaceSecondary, fontFamily: fonts.text, fontSize: 14, lineHeight: 22 },
  sectionHeading: { color: colors.onSurface, fontFamily: fonts.display, fontSize: 22, marginBottom: spacing.md },
  pointRow: { flexDirection: "row", gap: spacing.md, marginBottom: spacing.md, alignItems: "flex-start" },
  pointDot: {
    width: 20,
    height: 20,
    borderRadius: radius.pill,
    backgroundColor: colors.brandTertiary,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },
  pointText: { flex: 1, color: colors.onSurfaceSecondary, fontFamily: fonts.text, fontSize: 14, lineHeight: 21 },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    marginTop: spacing["2xl"],
    paddingHorizontal: spacing.xs,
  },
  footerText: { flex: 1, color: colors.muted, fontFamily: fonts.text, fontSize: 12, lineHeight: 18 },
}));
