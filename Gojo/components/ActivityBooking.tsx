import { useState } from "react";
import { ArrowLeft, CalendarDays, Clock3, MapPin, Mountain } from "lucide-react";
import { useLocale } from "../lib/locale";
import { dayAfter, isoDay, rate, type Trip } from "../lib/booking";
import { operators, regions, travelPhoto, levels, type LocalEvent, type Tour } from "../lib/experiences";
import { Modal, Stepper } from "./Shared";
import { PaymentMethods, Receipt, methods } from "./Payment";

export function EventFacts({ item }: { item: LocalEvent }) {
  const { t, label } = useLocale();
  return (
    <div className="facts">
      <span>
        <Clock3 />
        {label(item.duration)}
      </span>
      {item.trail && (
        <span title={t("Approximate elevation above sea level", "ግምታዊ ከፍታ ከባሕር ወለል በላይ")}>
          <Mountain />≈{item.trail.altitude.toLocaleString("en-US")} {t("m", "ሜ")}
        </span>
      )}
    </div>
  );
}
export function difficulty(item: LocalEvent, am: boolean) {
  return item.trail?.levels.map((k) => levels[k][am ? 1 : 0]).join(" / ");
}
export function Itinerary({ tour }: { tour: Tour }) {
  const { t, label } = useLocale();
  return (
    <div className="plan">
      <h3>{t("Itinerary", "የጉዞ መርሐ ግብር")}</h3>
      <ol>
        {tour.itinerary.map((d, i) => (
          <li key={i}>
            <b>{t("Day " + (i + 1), i + 1 + "ኛ ቀን")}</b>
            <span>{label(d)}</span>
          </li>
        ))}
      </ol>
      <h3>{t("What’s included", "በዋጋው የተካተተው")}</h3>
      <p>{label(tour.included)}</p>
    </div>
  );
}
type Props = {
  item: LocalEvent | Tour;
  trips: Trip[];
  close: () => void;
  back?: () => void;
  book: (trip: Trip) => void;
  showTrips: () => void;
};
export default function ActivityBooking({ item, trips, close, back, book, showTrips }: Props) {
  const { t, label, am, date, money, guestLabel, usd } = useLocale();
  const [start, choose] = useState(() => dayAfter(isoDay(new Date())));
  const [guests, setGuests] = useState(1);
  const [method, payWith] = useState(methods[0].name);
  const [reference, confirm] = useState("");
  const today = isoDay(new Date());
  const valid = !!start && start >= today && /^\d{4}-\d{2}-\d{2}$/.test(start);
  let end = start;
  if (valid) for (let i = 1; i < item.days; i++) end = dayAfter(end);
  const booked = trips.some((p) => p.activity === item.id && p.start <= end && p.end >= start);
  const tour = "operator" in item;
  const provider = tour ? operators.find((o) => o.id === item.operator) : undefined;
  const total = item.price * guests;
  function reserve() {
    if (!valid || booked || reference) return;
    const id = "GOJO-" + Date.now().toString(36).toUpperCase();
    book({ id, start, end, guests, total, method, activity: item.id });
    confirm(id);
  }
  const summary = (
    <div className="hint">
      {date(start, true)}
      {end !== start && " – " + date(end, true)} · {guestLabel(guests)}
    </div>
  );
  const title = reference
    ? t("Your trip", "ጉዞዎ")
    : !tour && item.trail
      ? t("Join Hike", "ጉዞውን ይቀላቀሉ")
      : t("Checkout", "ክፍያ");
  return (
    <Modal key={reference || item.id} drawer title={title} close={close}>
      <div className="drawer-content">
        {reference ? (
          <Receipt
            title={label(item.title)}
            recap={summary}
            total={total}
            method={method}
            reference={reference}
            showTrips={showTrips}
          />
        ) : (
          <>
            {back && (
              <button className="text-link flex gap-2 items-center" onClick={back}>
                <ArrowLeft size={16} />
                {t("Back to packages", "ወደ ፓኬጆች ይመለሱ")}
              </button>
            )}
            <div className="item-intro">
              <img src={travelPhoto(item.photo)} alt="" />
              <div>
                <span className="location">
                  <MapPin size={14} />
                  {label(regions[item.region])}
                </span>
                <h2>{label(item.title)}</h2>
                {provider ? (
                  <p className="hint">
                    {label(provider.name)} · {item.days} {t(item.days === 1 ? "day" : "days", "ቀን")}
                  </p>
                ) : (
                  !tour && <p className="hint">{difficulty(item, am)}</p>
                )}
              </div>
            </div>
            {tour ? (
              <details>
                <summary>{t("Itinerary & inclusions", "መርሐ ግብርና የተካተቱ አገልግሎቶች")}</summary>
                <Itinerary tour={item} />
              </details>
            ) : (
              <>
                <EventFacts item={item} />
                <p className="hint">{label(item.description)}</p>
              </>
            )}
            <label className="date-field">
              {t("Start date", "የመነሻ ቀን")}
              <input type="date" min={today} value={start} onChange={(e) => choose(e.target.value)} />
            </label>
            {valid && item.days > 1 && (
              <span className="hint flex items-center gap-2">
                <CalendarDays size={15} />
                {date(start, true)} – {date(end, true)}
              </span>
            )}
            {(!valid || booked) && (
              <p role="alert" className="text-rust">
                {!valid
                  ? t("Choose today or a future date.", "የዛሬን ወይም መጪውን ቀን ይምረጡ።")
                  : t(
                      "You already booked this activity for these dates. Pick another date.",
                      "ለዚህ ጉዞ በእነዚህ ቀናት ቦታ ይዘዋል። ሌላ ቀን ይምረጡ።",
                    )}
              </p>
            )}
            <Stepper name={t("Travelers", "ተጓዦች")} value={guests} set={setGuests} max={12} />
            <div className="breakdown" aria-live="polite">
              <p>
                <span>
                  {money(item.price, true)} × {guestLabel(guests)}
                </span>
                {money(total, true)}
              </p>
              <p>
                <strong>{t("Total", "ጠቅላላ")}</strong>
                <strong>{money(total, true)}</strong>
              </p>
              {usd && (
                <small>
                  {t("Sample rate", "የሙከራ ምንዛሬ")} · $1 = {rate} ETB
                </small>
              )}
            </div>
            <PaymentMethods method={method} payWith={payWith} />
            <p className="hint text-center">
              {t(
                "Sample dates and prices. No payment or reservation will be sent.",
                "ቀናትና ዋጋዎች የሙከራ ናቸው። ክፍያ አይፈጸምም፤ ቦታም አይያዝም።",
              )}
            </p>
            <button className="primary w-full" disabled={!valid || booked} onClick={reserve}>
              {t("Confirm demo booking", "የሙከራ ቦታ ማስያዝ ያረጋግጡ")}
            </button>
          </>
        )}
      </div>
    </Modal>
  );
}
