// PIN hashing — a light obfuscation for an offline privacy lock. The PIN never
// leaves the device and is stored hashed in the device keychain / secure prefs.

const SALT = "safeher::v1::";

export function hashPin(pin: string): string {
  const s = SALT + pin;
  let h = 5381;
  for (let i = 0; i < s.length; i++) {
    h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  }
  let h2 = 52711;
  for (let i = s.length - 1; i >= 0; i--) {
    h2 = ((h2 << 5) + h2 + s.charCodeAt(i)) | 0;
  }
  return `h${(h >>> 0).toString(16)}-${(h2 >>> 0).toString(16)}`;
}

export const PIN_KEY = "safeher_pin";
