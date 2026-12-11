// Shared domain types.

export type Contact = {
  id: string;
  name: string;
  phone: string;
};

export type CheckinState = {
  endsAt: number;
  startedAt: number;
  note: string;
} | null;

export type DispatchResult =
  | "sent"
  | "queued"
  | "cancelled"
  | "unsupported"
  | "no_contacts"
  | "failed";
