import { Platform } from "react-native";

export function usesNativeTabs(): boolean {
  return Platform.OS === "ios";
}
