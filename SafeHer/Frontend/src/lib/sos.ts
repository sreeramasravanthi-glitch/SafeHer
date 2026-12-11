// SOS message building + native SMS dispatch (opens the phone's Messages app
// pre-filled — no SMS gateway, no setup, works offline via cellular).

import { Platform } from "react-native";
import * as SMS from "expo-sms";
import type { Contact, DispatchResult } from "./types";
import { getCurrentLocation, mapsUrl } from "./location";

export async function dispatchSMS(contacts: Contact[], message: string): Promise<DispatchResult> {
  if (!contacts.length) return "no_contacts";
  if (Platform.OS === "web") return "unsupported";
  try {
    const available = await SMS.isAvailableAsync();
    if (!available) return "unsupported";
    const res = await SMS.sendSMSAsync(
      contacts.map((c) => c.phone),
      message,
    );
    switch (res.result) {
      case "sent":
        return "sent";
      case "cancelled":
        return "cancelled";
      default:
        return "failed";
    }
  } catch {
    return "failed";
  }
}

export function buildSOSMessage(locationUrl: string | null, note?: string | null): string {
  let msg = "SOS! I need help right now. This alert was sent from the SafeHer app.";
  if (note) msg += `\nLast context I shared: ${note}.`;
  msg += locationUrl
    ? `\nMy live location: ${locationUrl}`
    : "\nMy location was unavailable right now — please try calling me.";
  return msg;
}

export async function getLocationUrl(): Promise<string | null> {
  const loc = await getCurrentLocation();
  return loc ? mapsUrl(loc) : null;
}
