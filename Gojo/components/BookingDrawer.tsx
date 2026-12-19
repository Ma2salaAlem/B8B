import { useState, useRef } from "react";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { available, dayAfter, isoDay, quote, rate, type Criteria, type Trip } from "../lib/booking";
import { categories, perks, type Stay } from "../lib/stays";
import { useLocale } from "../lib/locale";
import { Modal, Stepper } from "./Shared";
import { Gallery, Rating, Verified } from "./PropertyGrid";

import { PaymentMethods, Receipt, methods } from "./Payment";
type Props = {
  stay: Stay;
  initial: Criteria;
  trips: Trip[];
  saved: boolean;
  toggle: () => void;
  close: () => void;
  book: (trip: Trip) => void;
  showTrips: () => void;
};
export default function BookingDrawer({
  stay,
  initial,
  trips,
  saved,
  toggle,
  close,
  book,
  showTrips,
}: Props) {
  const { t, label, date, guestLabel, money, usd } = useLocale();
  const today = isoDay(new Date());
  const [start, setStart] = useState(initial.start >= today ? initial.start : "");
  const [end, setEnd] = useState(start ? initial.end : "");
  const [guests, setGuests] = useState(Math.min(stay.capacity, initial.guests || 1));
  const [stage, setStage] = useState<"stay" | "pay" | "done">("stay");
  const [method, payWith] = useState(methods[0].name);
  const [reference, setReference] = useState("");
  const body = useRef<HTMLDivElement>(null);
  const arrival = useRef<HTMLInputElement>(null);
  const departure = useRef<HTMLInputElement>(null);
  const blocked = !available(stay, { start, end }, trips);
  const { count, room, fee, total } = quote(stay, { start, end });
  const ready = count > 0 && !blocked && start >= today;
  function chooseDates() {
    const field = start >= today && !blocked ? departure.current : arrival.current;
    field?.scrollIntoView({ block: "center" });
    field?.focus({ preventScroll: true });
  }
  const title =
    stage === "stay"
      ? t("Stay details", "የማረፊያ ዝርዝር")
      : stage === "pay"
        ? t("Checkout", "ክፍያ")
        : t("Your trip", "ጉዞዎ");
  function move(next: typeof stage) {
    setStage(next);
    body.current?.closest("dialog")?.scrollTo(0, 0);
    body.current?.focus({ preventScroll: true });
  }
  function confirm() {
    if (!count || start < isoDay(new Date()) || blocked || stage !== "pay") return;
    const id = "GOJO-" + Date.now().toString(36).toUpperCase();
    book({ id, stay: stay.id, start, end, guests, method, total });
    setReference(id);
    move("done");
  }
  const recap = (
    <div className="hint">
      {date(start, true)} – {date(end, true)} · {guestLabel(guests)}
    </div>
  );
  return (
    <Modal drawer close={close} title={title}>
      <div className="drawer-content" ref={body} tabIndex={-1}>
        {stage === "done" ? (
          <Receipt
            title={label(stay.title)}
            recap={recap}
            method={method}
            total={total}
            reference={reference}
            showTrips={showTrips}
          />
        ) : (
          <>
            {stage === "stay" ? (
              <Gallery stay={stay} toggle={toggle} saved={saved} />
            ) : (
              <button className="text-link flex items-center gap-2" onClick={() => move("stay")}>
                <ArrowLeft size={15} />
                {t("Edit stay", "ምርጫዎን ያስተካክሉ")}
              </button>
            )}
            <div>
              <span className="location">
                <MapPin size={15} />
                {label(stay.area)}, {label(stay.city)} · {label(categories[stay.type].name)}
              </span>
              <h2 className="mt-1">{label(stay.title)}</h2>
              {stage === "pay" ? (
                recap
              ) : (
                <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
                  <Rating stay={stay} /> ({stay.reviews} {t("reviews", "ግምገማዎች")}) ·{" "}
                  {guestLabel(stay.capacity)} · {stay.beds} {t(stay.beds === 1 ? "bed" : "beds", "አልጋ")}
                </div>
              )}
            </div>
            {stage === "stay" && (
              <>
                <div className="flex flex-wrap items-center gap-2">
                  <b>
                    {t("Hosted by ", "አስተናጋጅ ")}
                    {label(stay.host)}
                  </b>
                  <Verified />
                </div>
                <p className="leading-6 text-muted">{label(stay.description)}</p>
                <div className="flex flex-wrap gap-2">
                  {stay.perks.map((k) => {
                    const { name, icon: Icon } = perks[k];
                    return (
                      <span key={k} className="chip">
                        <Icon size={15} />
                        {label(name)}
                      </span>
                    );
                  })}
                </div>
                <hr />
                <div className="stay-rate flex items-baseline gap-1">
                  <h2>{money(stay.price, usd)}</h2> / {t("night", "ሌሊት")}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <label className="date-field">
                    {t("Check-in", "መግቢያ")}
                    <input
                      ref={arrival}
                      type="date"
                      min={today}
                      value={start}
                      onChange={(e) => {
                        const next = e.target.value;
                        setStart(next);
                        if (!next || next >= end) setEnd("");
                      }}
                    />
                  </label>
                  <label className="date-field">
                    {t("Check-out", "መውጫ")}
                    <input
                      ref={departure}
                      type="date"
                      disabled={!start}
                      min={start ? dayAfter(start) : today}
                      value={end}
                      onChange={(e) => setEnd(e.target.value)}
                    />
                  </label>
                </div>
                <Stepper
                  name={t("Guests", "እንግዶች")}
                  value={guests}
                  set={setGuests}
                  max={stay.capacity}
                />
                {(blocked || (!!start && start < today) || (!!end && end <= start)) && (
                  <p className="text-rust" role="alert">
                    {blocked
                      ? t(
                          "You already have this stay booked for those dates. Please choose other dates.",
                          "እነዚህን ቀናት አስቀድመው ይዘዋል። ሌሎች ቀናትን ይምረጡ።",
                        )
                      : t(
                          "Choose a valid arrival and a later departure.",
                          "ትክክለኛ የመግቢያና ቀጥሎ የሚመጣ የመውጫ ቀን ይምረጡ።",
                        )}
                  </p>
                )}
              </>
            )}
            {ready && (
              <div className="breakdown" aria-live="polite">
                <p>
                  <span>
                    {money(stay.price, true)} × {count} {t(count === 1 ? "night" : "nights", "ሌሊት")}
                  </span>
                  {money(room, true)}
                </p>
                <p>
                  <span>{t("Cleaning fee", "የጽዳት ክፍያ")}</span>
                  {money(stay.cleaning, true)}
                </p>
                <p>
                  <span>{t("Service fee", "የአገልግሎት ክፍያ")} (8%)</span>
                  {money(fee, true)}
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
            )}
            {stage === "pay" && <PaymentMethods method={method} payWith={payWith} />}
            <p className="hint text-center">
              {t(
                "Demo only. No payment or real reservation will be made.",
                "ለሙከራ ብቻ። ክፍያ አይፈጸምም፤ እውነተኛ ቦታም አይያዝም።",
              )}
            </p>
            {stage === "stay" && (
              <div className="stay-action phone-only">
                <div>
                  <small>{ready ? t("Total", "ጠቅላላ") : t("Per night", "በሌሊት")}</small>
                  <strong>{money(ready ? total : stay.price, usd)}</strong>
                </div>
                <button className="primary" onClick={ready ? () => move("pay") : chooseDates}>
                  {ready ? t("Checkout", "ወደ ክፍያ") : t("Select dates", "ቀኖችን ይምረጡ")}
                  <ArrowRight size={17} />
                </button>
              </div>
            )}
            <button
              className={`primary w-full ${stage === "stay" ? "desktop-stay-action" : ""}`}
              disabled={!ready}
              onClick={() => (stage === "stay" ? move("pay") : confirm())}
            >
              {stage === "pay"
                ? t("Confirm demo booking", "የሙከራ ቦታ ማስያዝ ያረጋግጡ")
                : !count
                  ? t("Choose dates to continue", "ለመቀጠል ቀኖችን ይምረጡ")
                  : t("Continue to checkout", "ወደ ክፍያ ይቀጥሉ")}
              <ArrowRight size={17} />
            </button>
          </>
        )}
      </div>
    </Modal>
  );
}
