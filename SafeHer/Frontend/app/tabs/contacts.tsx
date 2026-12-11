import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { useRouter } from "expo-router";
import Ionicons from "@react-native-vector-icons/ionicons";

import { Btn, callNumber, Card, Empty, Header, OfflineBadge, Screen } from "@/src/components/ui";
import { useApp } from "@/src/store/app";
import { makeStyles, radius, spacing, fonts } from "@/src/theme";

export default function Contacts() {
  const { contacts, removeContact, showToast } = useApp();
  const router = useRouter();
  const [pendingDelete, setPendingDelete] = useState<string | null>(null);
  const s = useStyles();

  function onDelete(id: string) {
    if (pendingDelete === id) {
      removeContact(id);
      setPendingDelete(null);
      showToast("Contact removed");
    } else {
      setPendingDelete(id);
      setTimeout(() => setPendingDelete((p) => (p === id ? null : p)), 3000);
    }
  }

  return (
    <Screen scroll contentContainerStyle={{ paddingBottom: spacing["2xl"] }}>
      <Header
        title="Trusted Contacts"
        subtitle="They receive your SOS SMS with your live location"
        back={false}
        right={
          <Btn
            label="Add"
            icon="person-add-outline"
            small
            testID="contacts-add-button"
            onPress={() => router.push("/contact-edit")}
          />
        }
      />
      <View style={{ marginBottom: spacing.md, alignSelf: "flex-start" }}>
        <OfflineBadge />
      </View>

      {contacts.length === 0 ? (
        <Empty
          icon="people-outline"
          title="No trusted contacts yet"
          text="Add at least one contact so your SOS SMS reaches someone you trust."
        />
      ) : (
        contacts.map((c) => (
          <Card key={c.id} testID={`contact-card-${c.phone}`} style={{ marginBottom: spacing.md }}>
            <View style={s.row}>
              <View style={s.avatar}>
                <Text style={s.avatarText}>{c.name.slice(0, 1).toUpperCase()}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={s.name} numberOfLines={1}>{c.name}</Text>
                <Text style={s.phone}>{c.phone}</Text>
              </View>
              <Pressable
                testID={`contact-call-${c.phone}`}
                onPress={() => callNumber(c.phone)}
                style={s.iconBtn}
                hitSlop={8}
              >
                <Ionicons name="call" size={20} color="#10B981" />
              </Pressable>
              <Pressable
                testID={`contact-edit-${c.phone}`}
                onPress={() => router.push(`/contact-edit?id=${c.id}`)}
                style={s.iconBtn}
                hitSlop={8}
              >
                <Ionicons name="create-outline" size={20} color="#9BA1AF" />
              </Pressable>
              <Pressable
                testID={`contact-delete-${c.phone}`}
                onPress={() => onDelete(c.id)}
                style={s.iconBtn}
                hitSlop={8}
              >
                <Ionicons
                  name="trash-outline"
                  size={20}
                  color={pendingDelete === c.id ? "#EF4444" : "#9BA1AF"}
                />
              </Pressable>
            </View>
            {pendingDelete === c.id ? (
              <Text style={s.confirmDelete} testID={`contact-delete-confirm-${c.phone}`}>
                Tap the bin again to remove {c.name}
              </Text>
            ) : null}
          </Card>
        ))
      )}

      {contacts.length > 0 && (
        <Text style={s.hint}>When you trigger SOS, every contact here gets an SMS with a live map link.</Text>
      )}
    </Screen>
  );
}

const useStyles = makeStyles((colors) => ({
  row: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: radius.pill,
    backgroundColor: colors.brandTertiary,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: colors.onBrandTertiary, fontFamily: fonts.display, fontSize: 20 },
  name: { color: colors.onSurface, fontFamily: fonts.text, fontSize: 15, fontWeight: "700" },
  phone: { color: colors.muted, fontFamily: fonts.text, fontSize: 13, marginTop: 2 },
  iconBtn: { width: 40, height: 40, borderRadius: radius.sm, alignItems: "center", justifyContent: "center" },
  confirmDelete: {
    color: colors.error,
    fontFamily: fonts.text,
    fontSize: 12,
    marginTop: spacing.md,
    textAlign: "right",
  },
  hint: { color: colors.muted, fontFamily: fonts.text, fontSize: 12, textAlign: "center", lineHeight: 19 },
}));
