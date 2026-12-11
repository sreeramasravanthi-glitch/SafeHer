// Check-in timer persistence + the lock-screen notification that fires when it
// expires (a scheduled LOCAL notification — visible on the lock screen even when
// SafeHer is not the active app).

import { Platform } from "react-native";
import * as Notifications from "expo-notifications";
import { storage } from "@/src/utils/storage";

export const CHECKIN_KEY = "safeher_checkin";

export type StoredCheckin = { endsAt: number; startedAt: number; note: string };

export async function saveCheckin(c: StoredCheckin | null) {
  if (c === null) await storage.removeItem(CHECKIN_KEY);
  else await storage.setItem(CHECKIN_KEY, JSON.stringify(c));
}

export async function readCheckin(): Promise<StoredCheckin | null> {
  const raw = await storage.getItem(CHECKIN_KEY, "");
  if (!raw) return null;
  try {
    return JSON.parse(raw) as StoredCheckin;
  } catch {
    return null;
  }
}

export async function ensureAndroidChannel() {
  if (Platform.OS !== "android") return;
  try {
    await Notifications.setNotificationChannelAsync("safeher", {
      name: "SafeHer alerts",
      importance: Notifications.AndroidImportance.HIGH,
      vibrationPattern: [0, 400, 200, 400],
      lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
    });
  } catch {}
}

export async function requestNotificationPermission(): Promise<boolean> {
  try {
    const cur = await Notifications.getPermissionsAsync();
    if (cur.status === "granted") return true;
    if (!cur.canAskAgain) return false;
    const req = await Notifications.requestPermissionsAsync();
    return req.status === "granted";
  } catch {
    return false;
  }
}

export async function scheduleCheckinNotification(endsAt: number): Promise<boolean> {
  try {
    if (!(await requestNotificationPermission())) return false;
    await cancelCheckinNotification();
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "SafeHer check-in missed",
        body: "Your safety timer expired. Open SafeHer to alert your trusted contacts.",
        sound: "default",
        ...(Platform.OS === "android" ? { channelId: "safeher" } : {}),
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: new Date(endsAt),
      },
    });
    return true;
  } catch {
    return false;
  }
}

export async function cancelCheckinNotification() {
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
  } catch {}
}
