import type { Category, Perk, Stay } from "./stays";

export type Dates = { start: string; end: string };
export type Criteria = Dates & { where: string; guests: number; type: Category | "" };
export type Filters = {
  minimum: number;
  maximum: number;
  beds: number;
  amenities: Perk[];
  instant: boolean;
  rooms: number;
  baths: number;
  privacy: number;
};
export type Trip = Dates & {
  id: string;
  guests: number;
  method: string;
  total: number;
  pricing?: ReturnType<typeof quote>;
} & ({ stay: number; activity?: never } | { activity: string; stay?: never });

export const rate = 160; // Illustrative ETB per USD, never a live exchange rate.
export const emptySearch: Criteria = { where: "", start: "", end: "", guests: 0, type: "" };
export const noFilters: Filters = {
  minimum: 0,
  maximum: 20000,
  beds: 0,
  rooms: 0,
  baths: 0,
  instant: false,
  privacy: 0,
  amenities: [],
};

export function isoDay(d: Date) {
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
export const dayAfter = (d: string) => {
  const next = new Date(d + "T12:00:00");
  next.setDate(next.getDate() + 1);
  return isoDay(next);
};
export const nights = ({ start, end }: Dates) =>
  start && end && end > start ? (Date.parse(end) - Date.parse(start)) / 86400000 : 0;
export const available = (stay: Stay, dates: Dates, trips: Trip[]) =>
  !nights(dates) || !trips.some((b) => b.stay === stay.id && dates.start < b.end && b.start < dates.end);

export function quote(stay: Stay, dates: Dates) {
  const count = nights(dates);
  const room = count * stay.price;
  const fee = Math.round(room * (stay.serviceRate ?? 0.08));
  // Display-only VAT on the nightly subtotal for demo reservations.
  const vat = Math.round(room * 0.15);
  return { count, room, cleaning: stay.cleaning, fee, vat, total: room + vat + fee + stay.cleaning };
}

// Bookings saved by earlier versions predate the VAT example. Respect the amount paid.
export function receiptFor(stay: Stay, booking: Trip) {
  if (booking.pricing) return booking.pricing;
  const { count, room, cleaning } = quote(stay, booking);
  return { count, room, cleaning, fee: booking.total - room - cleaning, vat: 0, total: booking.total };
}

export const normalize = (s: string) =>
  s.toLowerCase().replace(/[.,-]/g, " ").replace(/\s+/g, " ").trim();
export function matches(stay: Stay, s: Criteria, f: Filters, trips: Trip[]) {
  const words = normalize([...stay.title, ...stay.city, ...stay.area, "Ethiopia", "ኢትዮጵያ"].join(" "));
  return (
    words.includes(normalize(s.where)) &&
    (!s.type || s.type === stay.type) &&
    s.guests <= stay.capacity &&
    stay.price >= f.minimum &&
    stay.price <= f.maximum &&
    f.beds <= stay.beds &&
    f.rooms <= stay.bedrooms &&
    f.baths <= stay.bathrooms &&
    (!f.instant || stay.instant) &&
    (!f.privacy || (f.privacy === 2) === stay.privateRoom) &&
    f.amenities.every((a) => stay.perks.includes(a)) &&
    available(stay, s, trips)
  );
}
