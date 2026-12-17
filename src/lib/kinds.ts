import type { Listing, ListingKind } from "./types";

/* ------------------------------------------------------------------ */
/*  What a listing is, and how it's priced.                           */
/*  Homes and hotels are booked by the night and block their dates;    */
/*  experiences are priced per person and services per booking, on a  */
/*  single day, without blocking anyone else.                          */
/* ------------------------------------------------------------------ */

export type PriceUnit = "night" | "person" | "booking";

export const KINDS: { id: ListingKind; label: string; plural: string; unit: PriceUnit }[] = [
  { id: "home", label: "Home", plural: "Homes", unit: "night" },
  { id: "hotel", label: "Hotel", plural: "Hotels", unit: "night" },
  { id: "experience", label: "Experience", plural: "Experiences", unit: "person" },
  { id: "service", label: "Service", plural: "Services", unit: "booking" },
];

export const kindOf = (l: Listing): ListingKind => l.kind ?? "home";
export const unitOf = (l: Listing): PriceUnit => KINDS.find((k) => k.id === kindOf(l))!.unit;
/** nightly stays block dates; day bookings don't */
/** Label shown after a price: "night", "per person", "per booking". */
export const unitLabel = (l: Listing) => (unitOf(l) === "night" ? "night" : `per ${unitOf(l)}`);

export const isStay = (l: Listing) => unitOf(l) === "night";

export const SERVICE_FEE = 0.12;

export function quote(l: Listing, nights: number, guests: number) {
  const unit = unitOf(l);
  const base = unit === "night" ? l.price * nights : unit === "person" ? l.price * guests : l.price;
  const cleaning = unit === "night" ? l.cleaningFee : 0;
  const service = Math.round(base * SERVICE_FEE);
  return { base, cleaning, service, total: base + cleaning + service };
}
