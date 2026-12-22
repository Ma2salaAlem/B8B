import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import type { GuestProps, Party } from "../lib/guest";
import type { Dates, Trip } from "../lib/booking";
import type { Stay } from "../lib/stays";
import { useState } from "react";
import {
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  Heart,
  CalendarCheck,
  MessageCircle,
  ShieldCheck,
  Flag,
  BedDouble,
  MapPin,
  Share,
  KeyRound,
  CheckCircle2,
  ArrowRight,
  Smartphone,
  Landmark,
  CreditCard,
  Wallet,
  Images,
  Users,
  Copy,
} from "lucide-react";
import { useLocale } from "../lib/locale";
import { photo, perks, stays } from "../lib/stays";
import { isoDay, available, quote, nights } from "../lib/booking";
import { TiletBorder } from "./TiletBorder";
import { Modal, Stepper } from "./Shared";
import { Gallery, Rating, Verified } from "./PropertyGrid";
import Calendar from "./Calendar";
import { Mail } from "./Mail";
import Atlas from "./Atlas";
import { Bill, Price } from "./Amounts";
const shift = (str: string, n: number) => {
  let d = new Date(str + "T12:00:00");
  d.setDate(d.getDate() + n);
  return isoDay(d);
};
function initial(q: Party, s: Stay, trips: Trip[]) {
  let start = q.start || shift(isoDay(new Date()), 14);
  while (!q.start && !available(s, { start, end: shift(start, 3) }, trips)) start = shift(start, 3);
  return {
    start,
    end: q.end || shift(start, 3),
    guests: Math.max(1, Math.min(s.capacity, q.guests || 2)),
  };
}
export function refund(b: Trip) {
  const s = stays.find((x) => x.id === b.stay);
  if (!s) return b.total;
  return isoDay(new Date()) < shift(b.start, -5)
    ? b.total
    : Math.max(
        0,
        b.total - (b.pricing ? Math.round((b.pricing.room / b.pricing.count) * 1.15) : s.price),
      );
}
function Row({
  icon: Icon,
  title,
  children,
  edit,
}: {
  icon?: LucideIcon;
  title: string;
  children: ReactNode;
  edit?: () => void;
}) {
  const { t } = useLocale();
  return (
    <div className="g-row">
      {Icon && <Icon size={21} />}
      <div>
        <strong>{title}</strong>
        <p>{children}</p>
      </div>
      {edit && (
        <button className="text-link" onClick={edit}>
          {t("Edit", "አስተካክል")}
        </button>
      )}
    </div>
  );
}
function Editor({
  s,
  d,
  step,
  close,
  save,
  trips,
}: {
  s: Stay;
  d: Party;
  step: "start" | "guests";
  close: () => void;
  save: (value: Party) => void;
  trips: Trip[];
}) {
  const { t, date, money } = useLocale(),
    [v, set] = useState(d),
    [field, select] = useState<"start" | "end" | "guests">(step);
  const valid = nights(v) && available(s, v, trips);
  return (
    <Modal title={t("Dates and guests", "ቀናትና እንግዶች")} close={close}>
      <div className="g-padding">
        <div className="g-fields">
          {(["start", "end"] as const).map((k, i) => (
            <button key={k} aria-pressed={field === k} onClick={() => select(!v.start ? "start" : k)}>
              <small>{i ? t("Check-out", "መውጫ") : t("Check-in", "መግቢያ")}</small>
              <b>{date(v[k], true) || t("Add date", "ቀን ይምረጡ")}</b>
            </button>
          ))}
        </div>
        {field !== "guests" && (
          <Calendar
            key={field}
            dates={v}
            selecting={field}
            onSelect={(day) => {
              if (field === "start") {
                set({ ...v, start: day, end: "" });
                select("end");
              } else {
                set({ ...v, end: day });
                select("guests");
              }
            }}
            clear={() => {
              set({ ...v, start: "", end: "" });
              select("start");
            }}
          />
        )}
        <Stepper
          name={t("Guests", "እንግዶች")}
          value={v.guests}
          set={(guests) => set({ ...v, guests })}
          max={s.capacity}
        />
        {!!nights(v) && !valid && (
          <p className="g-error">
            {t(
              "These dates overlap another booking. Choose different dates.",
              "በእነዚህ ቀናት ቦታው ተይዟል። ሌላ ቀን ይምረጡ።",
            )}
          </p>
        )}
      </div>
      <div className="panel-foot">
        <b>{valid ? money(quote(s, v).total, true) : t("Choose dates", "ቀናት ይምረጡ")}</b>
        <button
          className="primary"
          disabled={!valid}
          onClick={() => {
            save(v);
            close();
          }}
        >
          {t("Save changes", "አስቀምጥ")}
        </button>
      </div>
    </Modal>
  );
}
function Pictures({ s, saved, save }: { s: Stay; saved: boolean; save: () => void }) {
  const { t, label } = useLocale(),
    [i, set] = useState<number | null>(null);
  return (
    <>
      <div className="g-mosaic">
        {[0, 1, 2].map((k) => (
          <button key={k} onClick={() => set(k)}>
            <img src={photo(s.id, k)} alt={label(s.title) + " · " + (k + 1)} />
          </button>
        ))}
        <button onClick={() => set(0)}>
          <Images size={17} />
          {t("All photos", "ሁሉም ፎቶዎች")}
        </button>
      </div>
      <div className="g-slider">
        <Gallery stay={s} saved={saved} toggle={save} />
        <button className="g-expand" onClick={() => set(0)}>
          <Images size={17} /> 3
        </button>
      </div>
      {i !== null && (
        <Modal title={label(s.title)} close={() => set(null)}>
          <div className="g-photos">
            <img src={photo(s.id, i)} alt={label(s.title)} />
            <div className="panel-foot">
              <button
                aria-label={t("Previous photo", "ያለፈው ፎቶ")}
                className="circle"
                onClick={() => set((i + 2) % 3)}
              >
                <ChevronLeft />
              </button>
              <b>{i + 1} / 3</b>
              <button
                aria-label={t("Next photo", "ቀጣይ ፎቶ")}
                className="circle"
                onClick={() => set((i + 1) % 3)}
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}
function Details({
  s,
  d,
  chat,
  show,
}: {
  s: Stay;
  d: Party;
  chat: ReactNode;
  show: (modal: string) => void;
}) {
  const { t, label, date, guestLabel } = useLocale(),
    [expanded, set] = useState(false);
  return (
    <section className="g-info">
      <h2>
        {s.privateRoom ? t("Private room", "የግል ክፍል") : t("Entire home", "ሙሉ ቤት")} · {label(s.area)}
      </h2>
      <p>
        {guestLabel(s.capacity)} · {s.bedrooms} {t(s.bedrooms > 1 ? "bedrooms" : "bedroom", "መኝታ ክፍል")} ·{" "}
        {s.beds} {t(s.beds > 1 ? "beds" : "bed", "አልጋ")} · {s.bathrooms}{" "}
        {t(s.bathrooms > 1 ? "baths" : "bath", "መታጠቢያ ክፍል")}
      </p>
      <hr />
      <div className="g-flex g-host">
        <span className="g-avatar">{label(s.host)[0]}</span>
        <div>
          <strong>{t("Hosted by " + s.host[0], "አስተናጋጅ " + s.host[1])}</strong>
          <Verified />
        </div>
        {chat}
      </div>
      <hr />
      <h2>{t("About this stay", "ስለ ማረፊያው")}</h2>
      <p>{label(s.description)}</p>
      <hr />
      <h2>{t("Where you’ll sleep", "የመኝታ ክፍሎች")}</h2>
      <div className="g-beds">
        {Array.from({ length: s.bedrooms }, (_, i) => (
          <div className="g-box" key={i}>
            <BedDouble />
            <b>
              {t("Bedroom ", "መኝታ ክፍል ")}
              {i + 1}
            </b>
            <p>
              {s.beds > s.bedrooms && i === s.bedrooms - 1
                ? t("2 single beds", "2 ነጠላ አልጋዎች")
                : t("1 queen bed", "1 ባለሁለት አልጋ")}
            </p>
          </div>
        ))}
      </div>
      <hr />
      <h2>{t("What this home offers", "የቤቱ አገልግሎቶች")}</h2>
      <div className="g-amenities">
        {s.perks.slice(0, expanded ? 20 : 4).map((k) => {
          const { icon: I, name } = perks[k];
          return (
            <span key={k} className="g-flex">
              <I size={21} />
              {label(name)}
            </span>
          );
        })}
      </div>
      {s.perks.length > 4 && (
        <button className="text-link" onClick={() => set(!expanded)}>
          {expanded
            ? t("Show less", "ቀንስ")
            : t("Show all " + s.perks.length + " amenities", "ሁሉንም " + s.perks.length + " አገልግሎቶች አሳይ")}
        </button>
      )}
      <hr />
      <h2 id="g-location">{t("Where you’ll be", "የሚያርፉበት ቦታ")}</h2>
      <p>
        {label(s.area)}, {label(s.city)} ·{" "}
        {t("Exact location after booking", "ትክክለኛው ቦታ ቦታ ከያዙ በኋላ ይታያል")}
      </p>
      <Atlas items={[s]} detail />
      <hr />
      <h2 id="g-reviews" className="g-flex">
        <Rating stay={s} /> · {s.reviews} {t("reviews", "አስተያየቶች")}
      </h2>
      <div className="g-ratings">
        {[
          t("Cleanliness", "ንጽህና"),
          t("Accuracy", "ትክክለኛነት"),
          t("Check-in", "መግቢያ"),
          t("Communication", "ግንኙነት"),
          t("Location", "አካባቢ"),
          t("Value", "ዋጋ"),
        ].map((v, i) => {
          const n = Math.min(5, s.rating + [0, 0.05, -0.1, 0.03, 0.05, -0.03][i]);
          return (
            <div key={i} className="g-flex">
              {v}
              <span>
                <i style={{ width: n * 20 + "%" }} />
              </span>
              <b>{n.toFixed(1)}</b>
            </div>
          );
        })}
      </div>
      <Row title={t("Meron · November 2026", "ሜሮን · ኖቬምበር 2026")}>
        {t(
          "The home looked just like the pictures. Our host sent clear directions and met us at the gate.",
          "ቤቱ ልክ እንደ ፎቶዎቹ ነበር። አስተናጋጃችን ግልጽ አድራሻ ልኮ በሩ ላይ ተቀበለን።",
        )}
      </Row>
      <Row title={t("Daniel · October 2026", "ዳንኤል · ኦክቶበር 2026")}>
        {t(
          "A comfortable bed and a warm welcome. My favorite part was the peace and quiet in the morning.",
          "ምቹ አልጋና ሞቅ ያለ አቀባበል። በጣም የወደድኩት የጠዋቱን ጸጥታ ነው።",
        )}
      </Row>
      <hr />
      <h2>{t("Things to know", "ማወቅ ያለብዎት")}</h2>
      <Row title={t("House rules", "የቤት ሕጎች")} icon={KeyRound}>
        {t(
          "Check in from 2 PM · Check out by 11 AM · No parties",
          "መግቢያ ከቀኑ 8 ሰዓት ጀምሮ · መውጫ ከጠዋቱ 5 ሰዓት በፊት · ድግስ አይፈቀድም",
        )}
      </Row>
      <Row title={t("Safety", "ደህንነት")} icon={ShieldCheck}>
        {t("First aid kit and fire extinguisher provided.", "የመጀመሪያ እርዳታ ዕቃና እሳት ማጥፊያ አሉ።")}
      </Row>
      <Policy d={d} />
      <button className="text-link g-flex" onClick={() => show("report")}>
        <Flag size={15} />
        {t("Report this listing", "ስለዚህ ቤት ሪፖርት ያድርጉ")}
      </button>
    </section>
  );
}
function Policy({ d }: { d: Dates }) {
  const { t, date } = useLocale(),
    when = date(shift(d.start, -5), true);
  return (
    <Row title={t("Cancellation policy", "የስረዛ ፖሊሲ")} icon={CalendarCheck}>
      {t(
        "Full refund before " + when + ". After that, the first night and its VAT are non-refundable.",
        "ከ" + when + " በፊት ሙሉ ክፍያ ይመለሳል። ከዚያ በኋላ የመጀመሪያው ሌሊት ዋጋና ተ.እ.ታ አይመለስም።",
      )}
    </Row>
  );
}
export default function Guest(props: GuestProps) {
  const {
    stay: s,
    stage,
    reference,
    go,
    trips,
    q,
    setDates,
    back,
    book,
    save,
    saved,
    jump,
    cancel,
  } = props;
  const { t, date, label, guestLabel, money } = useLocale();
  const [modal, show] = useState(""),
    [method, pay] = useState("Telebirr"),
    [code, enter] = useState(""),
    [error, warn] = useState(false),
    [copied, copy] = useState<boolean | "manual">(false);
  const done = stage === "booked",
    trip = stage === "trip" || done,
    checkout = stage === "checkout";
  const b = trips.find((x) => x.id === reference && x.stay === s.id);
  const d = trip && b ? b : initial(q, s, trips),
    { total, count } = quote(s, d);
  const host = label(s.host),
    title = label(s.title),
    dates = date(d.start) + " – " + date(d.end, true),
    where = label(s.area) + ", " + label(s.city);
  const edit = (step: string) => show(step),
    close = () => show(""),
    allowed = available(s, d, trips);
  const chat = (
    <button className="g-pill" onClick={() => jump(s, "chat", reference)}>
      <MessageCircle size={17} />
      {t("Message " + host, "ለ" + host + " ይጻፉ")}
    </button>
  );
  const mini = (
    <button className="g-summary" onClick={() => jump(s)}>
      <img src={photo(s.id)} alt="" />
      <span>
        <strong>{title}</strong>
        <small>{where}</small>
        <Rating stay={s} />
      </span>
    </button>
  );
  const methodGroups: [LucideIcon, string, string[]][] = [
    [Smartphone, t("Mobile money", "የሞባይል ክፍያ"), ["Telebirr", "CBE Birr", "M-Pesa"]],
    [Landmark, t("Bank transfer", "የባንክ ዝውውር"), ["CBE", "Bank of Abyssinia"]],
    [Wallet, "Chapa", ["Chapa"]],
    [CreditCard, t("Card", "ካርድ"), ["Visa", "Mastercard"]],
  ];
  function confirm() {
    if (code !== "482136") {
      warn(true);
      return;
    }
    if (!allowed) return;
    const ref = "GJ-" + Date.now().toString(36).slice(-6).toUpperCase();
    book({
      id: ref,
      stay: s.id,
      start: d.start,
      end: d.end,
      guests: d.guests,
      total,
      method,
      pricing: quote(s, d),
    });
    jump(s, "booked", ref, true);
  }
  const reserve = (
    <button
      className="primary"
      onClick={() => {
        if (!allowed) {
          edit("start");
          return;
        }
        setDates(d);
        jump(s, "checkout");
      }}
    >
      {allowed ? t("Reserve", "ቦታ ያዙ") : t("Change dates", "ቀናት ይቀይሩ")}
      <ArrowRight size={17} />
    </button>
  );
  const cta = (
    <div className="g-pay">
      <button className="primary" disabled={!allowed} onClick={() => show("payment")}>
        {t("Pay ", "ክፈል ")}
        {money(total, true)}
        <ArrowRight size={17} />
      </button>
      <small>{t("Demo payment · No money will be taken", "ለሙከራ ብቻ · ክፍያ አይፈጸምም")}</small>
    </div>
  );
  const returnLink = (
    <button className="g-back" onClick={back}>
      <ArrowLeft size={18} />
      {t("Back", "ተመለስ")}
    </button>
  );
  const direction = t(
    "Meet " + host + " at the green gate beside the café, house " + (s.id + 3) + ".",
    "ከካፌው ጎን ባለው አረንጓዴ በር፣ ቤት ቁጥር " + (s.id + 3) + " ላይ " + host + " ይጠብቅዎታል።",
  );
  if (stage === "chat") return <Mail {...props} />;
  if (trip && !b)
    return (
      <section className="empty">
        <h2>{t("Booking unavailable", "ቦታ ማስያዣው አልተገኘም")}</h2>
        <button className="primary" onClick={() => go("trips")}>
          {t("My bookings", "የያዝኳቸው ቦታዎች")}
        </button>
      </section>
    );
  if (trip && b)
    return (
      <section className="wrap g-page g-confirm">
        <div className="g-box">
          <div className="g-cover">
            <img src={photo(s.id)} alt="" />
            <div>
              {done && <CheckCircle2 size={40} />}
              <h2>{done ? t("You’re booked!", "ቦታ ተይዟል!") : title}</h2>
              <p>
                {done
                  ? t(
                      host + " is expecting you on " + date(d.start, true) + ".",
                      host + " በ" + date(d.start, true) + " ይጠብቅዎታል።",
                    )
                  : where}
              </p>
            </div>
          </div>
          <TiletBorder height={9} />
          <div className="g-padding">
            <div className="g-between g-wrap">
              <strong>{done ? title : dates}</strong>
              <span className="g-code">
                {t("Booking", "ማስያዣ")} · {reference}
              </span>
            </div>
            <p>
              {done ? dates + " · " : ""}
              {guestLabel(d.guests)} · {money(b.total, true)} ·{" "}
              <span style={{ whiteSpace: "nowrap" }}>{b.method}</span>
            </p>
            <div className="g-buttons">
              {done ? (
                <button className="primary" onClick={() => jump(s, "trip", reference)}>
                  {t("View trip", "ጉዞ ይመልከቱ")}
                  <ArrowRight size={16} />
                </button>
              ) : (
                <button className="primary" onClick={() => go("trips")}>
                  {t("All bookings", "ሁሉም ማስያዣዎች")}
                </button>
              )}
              {chat}
            </div>
            <hr />
            <h3>{done ? t("What happens next", "ቀጣይ እርምጃዎች") : t("Your trip", "ጉዞዎ")}</h3>
            <Row icon={MapPin} title={where}>
              {direction}
            </Row>
            {!done && <Atlas items={[s]} detail booked />}
            <Row icon={KeyRound} title={t("Arrange your arrival", "የመድረሻ ሰዓት ይስማሙ")}>
              {t(
                "Check in from 2 PM. Message " + host + " to agree on a time. Check out by 11 AM.",
                "መግቢያ ከቀኑ 8 ሰዓት ጀምሮ ነው። ለ" + host + " መልዕክት ይላኩ። መውጫ ከጠዋቱ 5 ሰዓት በፊት ነው።",
              )}
            </Row>
            <Policy d={d} />
            {!done && (
              <>
                <hr />
                <h3>{t("Payment summary", "የክፍያ ዝርዝር")}</h3>
                <Bill stay={s} dates={d} receipt={b} />
                <button className="text-link g-cancel" onClick={() => cancel(b)}>
                  {t("Cancel trip", "ጉዞ ሰርዝ")}
                </button>
              </>
            )}
            <small>
              {t(
                "Sample booking and directions · No payment was taken.",
                "የሙከራ ቦታ ማስያዣና አድራሻ · ክፍያ አልተፈጸመም።",
              )}
            </small>
          </div>
        </div>
      </section>
    );
  return (
    <section className={"wrap g-page " + (checkout ? "g-checkout" : "g-detail")}>
      <div className="g-between">
        {returnLink}
        {!checkout && (
          <div className="g-flex">
            <button className="g-flex" onClick={() => show("share")}>
              <Share size={17} />
              {t("Share", "አጋራ")}
            </button>
            <button className="g-flex" aria-pressed={saved} onClick={save}>
              <Heart size={18} fill={saved ? "currentColor" : "none"} />
              {saved ? t("Saved", "ተቀምጧል") : t("Save", "አስቀምጥ")}
            </button>
          </div>
        )}
      </div>
      <h1>{checkout ? t("Review and pay", "ይከልሱና ይክፈሉ") : title}</h1>
      {!checkout && (
        <>
          <div className="g-flex g-wrap g-sub">
            <button
              onClick={() => document.getElementById("g-reviews")?.scrollIntoView()}
              className="g-flex"
            >
              <Rating stay={s} />
              <u>
                {s.reviews} {t("reviews", "አስተያየቶች")}
              </u>
            </button>
            <button
              className="g-flex"
              onClick={() => document.getElementById("g-location")?.scrollIntoView()}
            >
              <MapPin size={16} />
              {where}
            </button>
            {s.instant && <span className="g-code">{t("Instant book", "ፈጣን ቦታ ማስያዝ")}</span>}
          </div>
          <Pictures s={s} saved={saved} save={save} />
        </>
      )}
      <div className="g-columns">
        {checkout ? (
          <section>
            <h2>{t("Your trip", "ጉዞዎ")}</h2>
            <Row icon={CalendarCheck} title={t("Dates", "ቀናት")} edit={() => edit("start")}>
              {dates} · {count} {t(count === 1 ? "night" : "nights", "ሌሊት")}
            </Row>
            <Row icon={Users} title={t("Guests", "እንግዶች")} edit={() => edit("guests")}>
              {guestLabel(d.guests)}
            </Row>
            <hr />
            <h2>{t("Pay with", "የክፍያ አማራጮች")}</h2>
            {methodGroups.map(([Icon, name, list]) => {
              const on = list.includes(method);
              return (
                <div className="g-method g-box" key={name} data-active={on}>
                  <label className="g-flex">
                    <input type="radio" name="option" checked={on} onChange={() => pay(list[0])} />
                    <Icon size={21} />
                    <b>{name}</b>
                  </label>
                  {on && list.length > 1 ? (
                    <div className="g-flex g-wrap">
                      {list.map((m) => (
                        <button
                          key={m}
                          className="g-pill"
                          aria-pressed={method === m}
                          onClick={() => pay(m)}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  ) : list.length > 1 ? (
                    <small>{list.join(" · ")}</small>
                  ) : null}
                </div>
              );
            })}
            <Policy d={d} />
            <Row
              icon={ShieldCheck}
              title={s.instant ? t("Instant book", "ፈጣን ቦታ ማስያዝ") : t("Host approval", "የአስተናጋጅ ፈቃድ")}
            >
              {s.instant
                ? t("Your booking is confirmed as soon as you pay.", "እንደከፈሉ ቦታዎ ይረጋገጣል።")
                : t(
                    "In this demo the host accepts your request immediately.",
                    "በዚህ ሙከራ አስተናጋጁ ጥያቄዎን ወዲያው ይቀበላል።",
                  )}
            </Row>
          </section>
        ) : (
          <Details s={s} d={d} show={show} chat={chat} />
        )}
        <aside className="g-box g-reserve">
          <TiletBorder height={8} />
          <div className="g-padding">
            {checkout ? (
              <>
                {mini}
                <hr />
                <h3>{t("Price details", "የዋጋ ዝርዝር")}</h3>
              </>
            ) : (
              <>
                <Price stay={s} />
                <div className="g-fields">
                  <button onClick={() => edit("start")}>
                    <small>{t("Dates", "ቀናት")}</small>
                    <b>
                      {date(d.start)} – {date(d.end)}
                    </b>
                  </button>
                  <button onClick={() => edit("guests")}>
                    <small>{t("Guests", "እንግዶች")}</small>
                    <b>{guestLabel(d.guests)}</b>
                  </button>
                </div>
                {reserve}
                <small>{t("You won’t be charged yet", "አሁን ክፍያ አይጠየቁም")}</small>
              </>
            )}
            <Bill stay={s} dates={d} />
            {checkout && cta}
          </div>
        </aside>
      </div>
      {!checkout && (
        <div className="g-bottom g-between">
          <button onClick={() => show("bill")}>
            <strong>
              {money(total, true)} {t("total", "ጠቅላላ")}
            </strong>
            <small>
              <u>
                {date(d.start)} – {date(d.end)} · {guestLabel(d.guests)}
              </u>
            </small>
          </button>
          {reserve}
        </div>
      )}
      {(modal === "start" || modal === "guests") && (
        <Editor step={modal} s={s} d={d} save={setDates} close={close} trips={trips} />
      )}
      {modal === "bill" && (
        <Modal title={t("Price details", "የዋጋ ዝርዝር")} close={close}>
          <div className="g-padding">
            <Bill stay={s} dates={d} />
          </div>
          <div className="panel-foot">
            <button className="primary" onClick={() => edit("start")}>
              {t("Edit dates and guests", "ቀናትንና እንግዶችን ይቀይሩ")}
            </button>
          </div>
        </Modal>
      )}
      {modal === "payment" && (
        <Modal title={t("Confirm payment", "ክፍያ ያረጋግጡ")} close={close}>
          <div className="g-padding">
            <h3>
              {method} · {money(total, true)}
            </h3>
            <p>
              {t(
                "Use the sample code to finish this booking. No money or verification text will be sent.",
                "ለማጠናቀቅ የሙከራ ኮዱን ይጠቀሙ። ገንዘብ ወይም የማረጋገጫ ጽሑፍ አይላክም።",
              )}
            </p>
            <input
              className="g-input g-otp"
              autoComplete="off"
              maxLength={6}
              inputMode="numeric"
              placeholder="000000"
              aria-label={t("Sample code", "የሙከራ ኮድ")}
              value={code}
              onChange={(e) => {
                warn(false);
                enter(e.target.value.replace(/[^0-9]/g, ""));
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") confirm();
              }}
            />
            {error && (
              <p role="alert">{t("Enter the six-digit code below.", "ከታች ያለውን ባለስድስት አሃዝ ኮድ ያስገቡ።")}</p>
            )}
            <button
              className="text-link"
              onClick={() => {
                warn(false);
                enter("482136");
              }}
            >
              {t("Use sample code 482136", "የሙከራ ኮድ 482136 ይጠቀሙ")}
            </button>
          </div>
          <div className="panel-foot">
            <button className="text-link" onClick={close}>
              {t("Back", "ተመለስ")}
            </button>
            <button className="primary" onClick={confirm}>
              {t("Confirm booking", "ቦታ ማስያዝ ያረጋግጡ")}
            </button>
          </div>
        </Modal>
      )}
      {modal === "share" && (
        <Modal title={t("Share this stay", "ማረፊያውን ያጋሩ")} close={close}>
          <div className="g-padding">
            <b>{title}</b>
            <p>
              {t("Send this link to share the property details.", "የማረፊያውን ዝርዝር ለማጋራት ይህን ማገናኛ ይላኩ።")}
            </p>
            <input
              className="g-input"
              value={location.href}
              readOnly
              onFocus={(e) => e.target.select()}
            />
            <button
              className="primary"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(location.href);
                  copy(true);
                } catch {
                  copy("manual");
                }
              }}
            >
              <Copy size={16} />
              {copied === "manual"
                ? t("Select and copy link above", "ከላይ ያለውን ይቅዱ")
                : copied
                  ? t("Copied", "ተቀድቷል")
                  : t("Copy link", "ማገናኛ ቅዳ")}
            </button>
          </div>
        </Modal>
      )}
      {modal === "report" && (
        <Modal title={t("Report this listing", "ስለ ማረፊያው ያሳውቁ")} close={close}>
          <div className="g-padding">
            {[
              t("Incorrect details", "የተሳሳተ መረጃ"),
              t("Misleading price", "የተሳሳተ ዋጋ"),
              t("Safety concern", "የደህንነት ስጋት"),
            ].map((r, i) => (
              <label className="g-flex g-report" key={i}>
                <input name="report" type="radio" defaultChecked={!i} />
                {r}
              </label>
            ))}
            <p>{t("Demo only. No report will be sent.", "ለሙከራ ብቻ። ሪፖርት አይላክም።")}</p>
            <button className="primary" onClick={close}>
              {t("Done", "ጨርስ")}
            </button>
          </div>
        </Modal>
      )}
    </section>
  );
}
