import { Text, View } from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons";

import { callNumber, Card, Header, Screen, SectionLabel } from "@/src/components/ui";
import { FIND_HELP_OFFLINE_TIPS, HELPLINES_ABROAD, HELPLINES_INDIA } from "@/src/data/content";
import { makeStyles, radius, spacing, fonts } from "@/src/theme";

export default function Resources() {
  const s = useStyles();
  return (
    <Screen scroll contentContainerStyle={{ paddingBottom: spacing["2xl"] }}>
      <Header
        title="Emergency Help"
        subtitle="Tap a number to call — works without internet"
        back={false}
      />

      <SectionLabel>India — emergency numbers</SectionLabel>
      {HELPLINES_INDIA.map((h) => (
        <Card key={h.number} testID={`helpline-card-${h.number}`} style={{ marginBottom: spacing.md }}>
          <View style={s.row}>
            <View style={s.iconWrap}>
              <Ionicons name="call" size={20} color="#10B981" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.name}>{h.name}</Text>
              <Text style={s.desc} numberOfLines={2}>{h.desc}</Text>
            </View>
            <Text style={s.number}>{h.number}</Text>
          </View>
          <Text
            testID={`helpline-call-${h.number}`}
            style={s.callBtn}
            onPress={() => callNumber(h.number)}
          >
            Call now
          </Text>
        </Card>
      ))}

      <SectionLabel>Traveling abroad?</SectionLabel>
      <Card testID="helpline-abroad-card">
        <View style={s.abroadWrap}>
          {HELPLINES_ABROAD.map((h) => (
            <View key={h.country} style={s.abroadRow}>
              <Text style={s.abroadCountry}>{h.country}</Text>
              <Text style={s.abroadNumber}>{h.number}</Text>
            </View>
          ))}
        </View>
        <Text style={s.abroadNote}>Save the local number before you land.</Text>
      </Card>

      <SectionLabel>Finding help offline</SectionLabel>
      <Card testID="helpline-offline-tips-card">
        {FIND_HELP_OFFLINE_TIPS.map((t, i) => (
          <View key={i} style={s.tipRow}>
            <View style={s.tipDot} />
            <Text style={s.tipText}>{t}</Text>
          </View>
        ))}
      </Card>
    </Screen>
  );
}

const useStyles = makeStyles((colors) => ({
  row: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: "rgba(16, 185, 129, 0.15)",
    alignItems: "center",
    justifyContent: "center",
  },
  name: { color: colors.onSurface, fontFamily: fonts.text, fontSize: 15, fontWeight: "700" },
  desc: { color: colors.muted, fontFamily: fonts.text, fontSize: 12, marginTop: 2, lineHeight: 17 },
  number: { color: colors.onBrandTertiary, fontFamily: fonts.display, fontSize: 24 },
  callBtn: {
    color: colors.success,
    fontFamily: fonts.text,
    fontWeight: "700",
    fontSize: 13,
    textAlign: "right",
    marginTop: spacing.md,
  },
  abroadWrap: { gap: spacing.md },
  abroadRow: { flexDirection: "row", justifyContent: "space-between" },
  abroadCountry: { color: colors.onSurfaceSecondary, fontFamily: fonts.text, fontSize: 14 },
  abroadNumber: { color: colors.onSurface, fontFamily: fonts.display, fontSize: 16 },
  abroadNote: { color: colors.muted, fontFamily: fonts.text, fontSize: 12, marginTop: spacing.md },
  tipRow: { flexDirection: "row", gap: spacing.md, marginBottom: spacing.md },
  tipDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.brandSecondary, marginTop: 7 },
  tipText: { flex: 1, color: colors.onSurfaceSecondary, fontFamily: fonts.text, fontSize: 13, lineHeight: 20 },
}));
