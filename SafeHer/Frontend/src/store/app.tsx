// Global app store: offline-first persistence for contacts, PIN, fake-caller
// default, check-in timer and the journal reservation — plus the toast host.

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "expo-router";
import { Animated, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { storage } from "@/src/utils/storage";
import { PIN_KEY } from "@/src/lib/pin";
import {
  cancelCheckinNotification,
  saveCheckin,
  readCheckin,
} from "@/src/lib/checkin";
import type { CheckinState, Contact } from "@/src/lib/types";
import { makeStyles, radius, spacing, fonts } from "@/src/theme";

const CONTACTS_KEY = "safeher_contacts";
const CALLER_KEY = "safeher_caller";
const RSVP_KEY = "safeher_journal_rsvp";

type AppCtx = {
  ready: boolean;
  contacts: Contact[];
  saveContact: (c: Contact) => Promise<void>;
  removeContact: (id: string) => Promise<void>;
  pinHash: string | null;
  setPin: (hash: string | null) => Promise<void>;
  fakeCaller: string;
  saveFakeCaller: (name: string) => Promise<void>;
  checkin: CheckinState;
  startCheckin: (minutes: number, note: string) => Promise<boolean>;
  cancelCheckin: () => Promise<void>;
  extendCheckin: (minutes: number) => Promise<void>;
  journalRsvp: boolean;
  saveJournalRsvp: () => Promise<void>;
  resetAll: () => Promise<void>;
  showToast: (msg: string) => void;
};

const Ctx = createContext<AppCtx | null>(null);

export function useApp(): AppCtx {
  const v = useContext(Ctx);
  if (!v) throw new Error("useApp must be used inside AppProvider");
  return v;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [pinHash, setPinHash] = useState<string | null>(null);
  const [fakeCaller, setFakeCaller] = useState("Mom");
  const [checkin, setCheckin] = useState<CheckinState>(null);
  const [journalRsvp, setJournalRsvp] = useState(false);
  const [toastMsg, setToastMsg] = useState<{ msg: string; id: number } | null>(null);

  const checkinRef = useRef<CheckinState>(null);

  // ---- hydration -----------------------------------------------------------
  useEffect(() => {
    (async () => {
      const [rawContacts, ph, caller, ci, rsvp] = await Promise.all([
        storage.getItem(CONTACTS_KEY, ""),
        storage.secureGet(PIN_KEY, null as string | null),
        storage.getItem(CALLER_KEY, "Mom"),
        readCheckin(),
        storage.getItem(RSVP_KEY, false),
      ]);
      if (rawContacts) {
        try {
          const parsed = JSON.parse(rawContacts) as Contact[];
          if (Array.isArray(parsed)) setContacts(parsed);
        } catch {}
      }
      setPinHash(ph ?? null);
      if (caller) setFakeCaller(caller);
      setCheckin(ci);
      setJournalRsvp(!!rsvp);
      setReady(true);
    })();
  }, []);

  useEffect(() => {
    checkinRef.current = checkin;
  }, [checkin]);

  // ---- check-in expiry watcher ----------------------------------------------
  useEffect(() => {
    if (!ready) return;
    const t = setInterval(() => {
      const c = checkinRef.current;
      if (c && Date.now() >= c.endsAt) {
        checkinRef.current = null;
        setCheckin(null);
        saveCheckin(null);
        cancelCheckinNotification();
        const noteParam = c.note ? `&note=${encodeURIComponent(c.note)}` : "";
        router.replace(`/sos?auto=1${noteParam}`);
      }
    }, 1000);
    return () => clearInterval(t);
  }, [ready, router]);

  // ---- actions ---------------------------------------------------------------
  const saveContact = useCallback(
    async (c: Contact) => {
      setContacts((prev) => {
        const next = prev.some((p) => p.id === c.id)
          ? prev.map((p) => (p.id === c.id ? c : p))
          : [...prev, c];
        storage.setItem(CONTACTS_KEY, JSON.stringify(next));
        return next;
      });
    },
    [],
  );

  const removeContact = useCallback(
    async (id: string) => {
      setContacts((prev) => {
        const next = prev.filter((p) => p.id !== id);
        storage.setItem(CONTACTS_KEY, JSON.stringify(next));
        return next;
      });
    },
    [],
  );

  const setPin = useCallback(async (hash: string | null) => {
    setPinHash(hash);
    if (hash === null) await storage.secureRemove(PIN_KEY);
    else await storage.secureSet(PIN_KEY, hash);
  }, []);

  const saveFakeCaller = useCallback(async (name: string) => {
    const clean = name.trim() || "Mom";
    setFakeCaller(clean);
    await storage.setItem(CALLER_KEY, clean);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMsg({ msg, id: Date.now() });
  }, []);

  const startCheckin = useCallback(async (minutes: number, note: string) => {
    const state = { endsAt: Date.now() + minutes * 60_000, startedAt: Date.now(), note };
    checkinRef.current = state;
    setCheckin(state);
    await saveCheckin(state);
    return true;
  }, []);

  const cancelCheckin = useCallback(async () => {
    checkinRef.current = null;
    setCheckin(null);
    await saveCheckin(null);
    await cancelCheckinNotification();
  }, []);

  const extendCheckin = useCallback(async (minutes: number) => {
    const c = checkinRef.current;
    if (!c) return;
    const next = { ...c, endsAt: Math.max(Date.now(), c.endsAt) + minutes * 60_000 };
    checkinRef.current = next;
    setCheckin(next);
    await saveCheckin(next);
  }, []);

  const saveJournalRsvp = useCallback(async () => {
    setJournalRsvp(true);
    await storage.setItem(RSVP_KEY, true);
  }, []);

  const resetAll = useCallback(async () => {
    await Promise.all([
      storage.removeItem(CONTACTS_KEY),
      storage.removeItem(CALLER_KEY),
      storage.removeItem(RSVP_KEY),
      storage.removeItem("safeher_last_location"),
      saveCheckin(null),
      storage.secureRemove(PIN_KEY),
    ]);
    cancelCheckinNotification();
    setContacts([]);
    setPinHash(null);
    setFakeCaller("Mom");
    setCheckin(null);
    setJournalRsvp(false);
  }, []);

  const value: AppCtx = {
    ready,
    contacts,
    saveContact,
    removeContact,
    pinHash,
    setPin,
    fakeCaller,
    saveFakeCaller,
    checkin,
    startCheckin,
    cancelCheckin,
    extendCheckin,
    journalRsvp,
    saveJournalRsvp,
    resetAll,
    showToast,
  };

  return (
    <Ctx.Provider value={value}>
      {children}
      <ToastHost toast={toastMsg} onDone={() => setToastMsg(null)} />
    </Ctx.Provider>
  );
}

// ---- Toast -------------------------------------------------------------------
// Mounted at the very top of the tree (after the Stack) so it is never covered.

function ToastHost({ toast, onDone }: { toast: { msg: string; id: number } | null; onDone: () => void }) {
  const insets = useSafeAreaInsets();
  const s = useStyles();
  const opacity = useRef(new Animated.Value(0)).current;
  const lastId = useRef<number | null>(null);

  useEffect(() => {
    if (!toast) return;
    lastId.current = toast.id;
    opacity.setValue(0);
    Animated.sequence([
      Animated.timing(opacity, { toValue: 1, duration: 160, useNativeDriver: true }),
      Animated.delay(2200),
      Animated.timing(opacity, { toValue: 0, duration: 220, useNativeDriver: true }),
    ]).start(({ finished }) => {
      if (finished) onDone();
    });
  }, [toast?.id]);

  if (!toast) return null;
  return (
    <Animated.View
      pointerEvents="none"
      style={[s.toast, { top: insets.top + 12, opacity }]}
      testID="app-toast"
    >
      <Text style={s.toastText}>{toast.msg}</Text>
    </Animated.View>
  );
}

const useStyles = makeStyles(() => ({
  toast: {
    position: "absolute",
    left: spacing.xl,
    right: spacing.xl,
    backgroundColor: "rgba(244, 245, 247, 0.98)",
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    shadowColor: "#000",
    shadowOpacity: 0.35,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },
  toastText: {
    color: "#0C0E12",
    fontSize: 14,
    fontFamily: fonts.text,
    textAlign: "center",
  },
}));
