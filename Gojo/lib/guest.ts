import type { Dispatch, SetStateAction } from "react";
import type { Dates, Trip } from "./booking";
import type { Stay } from "./stays";

export type Party = Dates & { guests: number };
export type GuestStage = "detail" | "chat" | "checkout" | "booked" | "trip";
export type Selection = { id: number; stage: GuestStage; ref: string };
export type Message = { at: number } & (
  { mine: true; text: string } | { mine: false; response: number }
);
export type Inbox = Record<number, Message[]>;
export type MailProps = {
  threads: Inbox;
  setThreads: Dispatch<SetStateAction<Inbox>>;
  trips: Trip[];
  jump: (s: Stay, stage?: GuestStage, ref?: string, replace?: boolean) => void;
  go: (page: "explore" | "messages" | "trips") => void;
  stay?: Stay;
  reference?: string;
  back?: () => void;
};
export type GuestProps = MailProps & {
  stay: Stay;
  stage: GuestStage;
  q: Party;
  setDates: (d: Party) => void;
  saved: boolean;
  save: () => void;
  book: (b: Trip) => void;
  cancel: (b: Trip) => void;
  back: () => void;
};
export function readStage(value: string): GuestStage {
  switch (value) {
    case "chat":
    case "checkout":
    case "booked":
    case "trip":
      return value;
    default:
      return "detail";
  }
}
