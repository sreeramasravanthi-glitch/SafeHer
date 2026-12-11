// Location with an offline safety net: permission-respectful, timeout-guarded,
// and always falls back to the last cached fix so SOS messages still carry a
// usable map link without internet.

import { Linking } from "react-native";
import * as Location from "expo-location";
import { storage } from "@/src/utils/storage";

const LAST_LOC_KEY = "safeher_last_location";

export type Loc = { lat: number; lng: number; ts: number };

export async function ensureLocationPermission(): Promise<boolean> {
  const cur = await Location.getForegroundPermissionsAsync();
  if (cur.status === "granted") return true;
  if (!cur.canAskAgain) return false;
  const req = await Location.requestForegroundPermissionsAsync();
  return req.status === "granted";
}

export async function getCachedLocation(): Promise<Loc | null> {
  const raw = await storage.getItem(LAST_LOC_KEY, "");
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Loc;
  } catch {
    return null;
  }
}

export async function getCurrentLocation(timeoutMs = 6000): Promise<Loc | null> {
  try {
    const ok = await ensureLocationPermission();
    if (!ok) return getCachedLocation();
    const pos = (await Promise.race([
      Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced }),
      new Promise<null>((resolve) => setTimeout(() => resolve(null), timeoutMs)),
    ])) as { coords: { latitude: number; longitude: number } } | null;
    if (!pos) return getCachedLocation();
    const loc: Loc = { lat: pos.coords.latitude, lng: pos.coords.longitude, ts: Date.now() };
    await storage.setItem(LAST_LOC_KEY, JSON.stringify(loc));
    return loc;
  } catch {
    return getCachedLocation();
  }
}

export function mapsUrl(loc: Loc): string {
  return `https://maps.google.com/?q=${loc.lat.toFixed(6)},${loc.lng.toFixed(6)}`;
}

export function openMaps(loc: Loc) {
  Linking.openURL(mapsUrl(loc)).catch(() => {});
}
