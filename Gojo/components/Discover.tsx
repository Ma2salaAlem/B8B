import { TiletBorder } from "./TiletBorder";
import { useState, type ReactNode } from "react";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  ChevronDown,
  Clock3,
  Coffee,
  Copy,
  ExternalLink,
  Footprints,
  MapPin,
  Mountain,
  Music,
  Palette,
  Route,
  Star,
  Ticket,
  X,
} from "lucide-react";
import { useLocale } from "../lib/locale";
import {
  events,
  operators,
  eventTypes,
  levels,
  regions,
  tourTypes,
  travelPhoto,
  type Operator,
  type LocalEvent,
  type Tour,
  type Region,
  type Level,
  type TourType,
  type EventType,
} from "../lib/experiences";
import { matchingTours } from "../lib/packages";
import { Modal, Weave } from "./Shared";
import { EventFacts, difficulty, Itinerary } from "./ActivityBooking";
import type { Label } from "../lib/stays";

const icons = { hiking: Footprints, music: Music, coffee: Coffee, art: Palette };
const keys = <T extends object>(o: T) => Object.keys(o) as (keyof T)[];
function Select<K extends string>({
  title,
  all,
  value,
  choices,
  set,
  icon,
}: {
  title: string;
  all: string;
  choices: Record<K, Label>;
  value: K | "";
  set: (n: K | "") => void;
  icon: ReactNode;
}) {
  const { label } = useLocale();
  return (
    <label className="travel-select">
      {icon}
      <span>{title}</span>
      <select aria-label={title} value={value} onChange={(e) => set(e.target.value as K | "")}>
        <option value="">{all}</option>
        {keys(choices).map((k) => (
          <option key={k} value={k}>
            {label(choices[k])}
          </option>
        ))}
      </select>
      <ChevronDown size={16} />
    </label>
  );
}

function Banner({ tour }: { tour: boolean }) {
  const { t, am } = useLocale();
  return (
    <header className="travel-banner">
      <img src={travelPhoto(tour ? "tours" : "events")} alt="" />
      <div className="wrap">
        <Weave />
        <h1>
          {tour ? (
            am ? (
              <>
                ጉዞዎችና <em>አስጎብኚዎች</em>
              </>
            ) : (
              <>
                Tours &amp; <em>tour companies</em>
              </>
            )
          ) : am ? (
            <>
              የኢትዮጵያ <em>ሁነቶች</em>
            </>
          ) : (
            <>
              Events in <em>Ethiopia</em>
            </>
          )}
        </h1>
        <p>
          {tour
            ? t("Explore Ethiopia with local guides.", "ኢትዮጵያን ከአካባቢው አስጎብኚዎች ጋር ያስሱ።")
            : t("From crater lake trails to live Ethio-jazz.", "ከሐይቅ ዳር የእግር ጉዞ እስከ የቀጥታ ኢትዮ ጃዝ።")}
        </p>
        <span className="photo-label">
          <MapPin size={14} />
          {tour ? t("Gheralta, Tigray", "ገረዓልታ፣ ትግራይ") : t("Wenchi, Oromia", "ወንጪ፣ ኦሮሚያ")}
        </span>
      </div>
      <TiletBorder height={9} />
    </header>
  );
}
function Price({ value, from = false }: { value: number; from?: boolean }) {
  const { t, money } = useLocale();
  return (
    <span className="travel-price">
      {from && <small>{t("From", "ከ")}</small>} <b>{money(value, true)}</b>{" "}
      <small>{t("/ person", "/ ለአንድ ሰው")}</small>
    </span>
  );
}
function Clear({ onClick }: { onClick: () => void }) {
  const { t } = useLocale();
  return (
    <button className="clear-travel text-link" onClick={onClick}>
      <X size={15} />
      {t("Clear filters", "ማጣሪያዎችን አጽዳ")}
    </button>
  );
}
function EventCard({ item, join }: { item: LocalEvent; join: () => void }) {
  const { t, am, label } = useLocale();
  const Icon = icons[item.category];
  return (
    <article className="travel-card event-card">
      <div className="travel-cover">
        <img src={travelPhoto(item.photo)} alt="" />
        <span className="glass-label">
          <Icon size={15} />
          {label(eventTypes[item.category])}
        </span>
      </div>
      <div className="travel-copy">
        <div className="event-meta">
          <span>
            <MapPin size={14} />
            {label(regions[item.region])}
          </span>
          {item.trail && <b data-color={item.trail.levels[0]}>{difficulty(item, am)}</b>}
        </div>
        <h3>{label(item.title)}</h3>
        <EventFacts item={item} />
        <p>{label(item.description)}</p>
        <div className="book-line">
          <Price value={item.price} />
          <button className="primary compact" onClick={join}>
            {item.trail ? t("Join Hike", "ጉዞውን ይቀላቀሉ") : t("Join Event", "ሁነቱን ይቀላቀሉ")}
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}
export function Events({
  join,
  hiking,
  pickHiking,
}: {
  join: (item: LocalEvent) => void;
  hiking: boolean;
  pickHiking: (val: boolean) => void;
}) {
  const { t, label } = useLocale();
  const [other, setOther] = useState<EventType | "">("");
  const [level, setLevel] = useState<Level | "">("");
  const [length, setLength] = useState<"short" | "long" | "">("");
  const category = hiking ? "hiking" : other;
  const shortNames = {
    hiking: t("Hiking", "የእግር ጉዞ"),
    coffee: t("Food", "ምግብ"),
    music: t("Music", "ሙዚቃ"),
    art: t("Crafts", "ዕደ ጥበብ"),
  };
  function pick(next: EventType | "") {
    setOther(next === "hiking" ? "" : next);
    setLevel("");
    setLength("");
    pickHiking(next === "hiking");
  }
  const list = events.filter(
    (item) =>
      (!category || category === item.category) &&
      (!hiking ||
        ((!level || item.trail?.levels.includes(level)) &&
          (!length || (length === "short" ? item.days === 1 : item.days > 1)))),
  );
  if (!category) list.splice(2, 0, ...list.splice(5, 3));
  return (
    <section className="discover">
      <Banner tour={false} />
      <div className="wrap">
        <div className="event-filters" role="group" aria-label={t("Event categories", "የሁነት ዓይነቶች")}>
          <button aria-label={t("All events", "ሁሉም ሁነቶች")} aria-pressed={!category} onClick={() => pick("")}>
            <Ticket />
            <span className="full-label">{t("All events", "ሁሉም ሁነቶች")}</span>
            <span className="phone-only">{t("All", "ሁሉም")}</span>
          </button>
          {keys(eventTypes).map((k) => {
            const Icon = icons[k];
            return (
              <button aria-label={label(eventTypes[k])} aria-pressed={category === k} key={k} onClick={() => pick(k)}>
                <Icon />
                <span className="full-label">{label(eventTypes[k])}</span>
                <span className="phone-only">{shortNames[k]}</span>
              </button>
            );
          })}
        </div>
        <div className="discover-heading">
          <h2 aria-live="polite">
            {hiking
              ? t("Hikes & treks", "የእግርና የተራራ ጉዞዎች")
              : category
                ? label(eventTypes[category])
                : t("Featured events", "ተመራጭ ሁነቶች")}{" "}
            <small>{list.length}</small>
          </h2>
          {hiking && (
            <div className="hike-filters">
              <Select
                title={t("Difficulty", "የክብደት ደረጃ")}
                all={t("All levels", "ሁሉም ደረጃዎች")}
                choices={levels}
                value={level}
                set={setLevel}
                icon={<Mountain />}
              />
              <Select
                title={t("Duration", "ቆይታ")}
                all={t("Any duration", "ማንኛውም ጊዜ")}
                choices={{ short: ["Day hikes", "የአንድ ቀን ጉዞ"], long: ["Multi-day", "የብዙ ቀናት ጉዞ"] }}
                value={length}
                set={setLength}
                icon={<Clock3 />}
              />
            </div>
          )}
        </div>
        {!!(hiking && (length || level)) && (
          <Clear
            onClick={() => {
              setLength("");
              setLevel("");
            }}
          />
        )}
        {!list.length && (
          <p className="empty">
            {t(
              "No hikes match both filters. Try another duration or level.",
              "ከሁለቱ ምርጫዎች ጋር የሚዛመድ ጉዞ የለም። ሌላ ቆይታ ወይም ደረጃ ይምረጡ።",
            )}
          </p>
        )}
        <div className="event-grid">
          {list.map((item) => (
            <EventCard item={item} key={item.id} join={() => join(item)} />
          ))}
        </div>
        {list.some((item) => item.trail) && (
          <p className="travel-note">
            {t(
              "Elevations are approximate heights above sea level at a point on each trail. Routes and dates are illustrative.",
              "ከፍታው በመንገዱ ላይ ያለን ነጥብ ከባሕር ወለል አንጻር በግምት ያሳያል። መንገዶችና ቀናት ምሳሌዎች ናቸው።",
            )}
          </p>
        )}
      </div>
    </section>
  );
}

function Contact({ operator, close }: { operator: Operator; close: () => void }) {
  const { t, label } = useLocale();
  const [draft, edit] = useState(
    t(
      "Hello " +
        operator.name[0] +
        ", could you share your available itineraries, dates and prices per person?",
      "ሰላም " + operator.name[1] + "፣ የጉዞ መርሐ ግብሮችን፣ ቀናትንና የአንድ ሰው ዋጋ ይልኩልኝ?",
    ),
  );
  const [copied, setCopied] = useState("");
  return (
    <Modal title={t("Contact Operator", "አስጎብኚውን ያግኙ")} close={close}>
      <div className="contact-content">
        <h3>{label(operator.name)}</h3>
        <p>
          {t(
            "Copy your enquiry, then use the public contact page. Gojo won’t send your message.",
            "ጥያቄዎን ቀድተው በአስጎብኚው መገኛ ገጽ ይጠቀሙ። ጎጆ መልዕክት አይልክም።",
          )}
        </p>
        <label>
          {t("Your enquiry", "ጥያቄዎ")}
          <textarea
            rows={4}
            value={draft}
            onChange={(e) => {
              edit(e.target.value);
              setCopied("");
            }}
          />
        </label>
        <button
          disabled={!draft.trim()}
          className="secondary-action"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(draft);
              setCopied(t("Copied", "ተቀድቷል"));
            } catch {
              setCopied(t("Select and copy the text above.", "ከላይ ያለውን ጽሑፍ መርጠው ይቅዱ።"));
            }
          }}
        >
          <Copy size={16} />
          <span aria-live="polite">{copied || t("Copy message", "መልዕክቱን ቅዳ")}</span>
        </button>
        <a className="primary" target="_blank" rel="noreferrer" href={operator.contact}>
          {operator.directory
            ? t("Open 2merkato listing", "የ2merkato መረጃ ይክፈቱ")
            : t("Open contact page", "የመገኛ ገጽ ይክፈቱ")}
          <ExternalLink size={16} />
        </a>
      </div>
    </Modal>
  );
}

function Packages({
  id,
  setId,
  operator,
  list,
  join,
  close,
}: {
  id: string;
  setId: (id: string) => void;
  operator: Operator;
  list: Tour[];
  join: (p: Tour) => void;
  close: () => void;
}) {
  const { t, label } = useLocale();
  const active = list.find((p) => p.id === id) ?? list[0];
  return (
    <Modal drawer title={label(operator.name)} close={close}>
      <div className="drawer-content package-content">
        <h2>{t("Tour packages", "የጉዞ ፓኬጆች")}</h2>
        <div className="package-options">
          {list.map((p) => (
            <button key={p.id} aria-pressed={p.id === active.id} onClick={() => setId(p.id)}>
              <img src={travelPhoto(p.photo)} alt="" />
              <span>
                <b>{label(p.title)}</b>
                <small>
                  {label(regions[p.region])} · {p.days} {t(p.days === 1 ? "day" : "days", "ቀን")}
                </small>
              </span>
              <Price value={p.price} />
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <h3>{label(active.title)}</h3>
          <Itinerary tour={active} />
        </div>
        <p className="hint">
          {t(
            "Sample package and price. Confirm actual offers with the operator.",
            "ፓኬጁና ዋጋው ምሳሌ ናቸው። ዝርዝሩን ከአስጎብኚው ጋር ያረጋግጡ።",
          )}
        </p>
        <button className="primary w-full" onClick={() => join(active)}>
          <CalendarDays size={17} />
          {t("Book now", "አሁን ያስይዙ")}
        </button>
      </div>
    </Modal>
  );
}

export function Tours({ join, checkout }: { join: (p: Tour) => void; checkout: boolean }) {
  const { t, label } = useLocale();
  const [type, setType] = useState<TourType | "">("");
  const [region, setRegion] = useState<Region | "">("");
  const [contact, reach] = useState<Operator | null>(null);
  const [packageId, setPackageId] = useState("");
  const [selected, view] = useState<Operator | null>(null);
  const entries = operators
    .map((op) => ({ op, list: matchingTours(op.id, type, region) }))
    .filter((e) => e.list.length);
  const packages = t("View Packages", "ፓኬጆችን ይመልከቱ"),
    enquire = t("Contact Operator", "አስጎብኚውን ያግኙ");
  return (
    <section className="discover">
      <Banner tour />
      <div className="wrap">
        <div className="company-filters">
          <Select
            title={t("Tour Type", "የጉዞ ዓይነት")}
            all={t("All tour types", "ሁሉም የጉዞ ዓይነቶች")}
            value={type}
            set={setType}
            choices={tourTypes}
            icon={<Route />}
          />
          <Select
            title={t("Region", "ክልል")}
            all={t("All regions", "ሁሉም ክልሎች")}
            value={region}
            set={setRegion}
            choices={regions}
            icon={<MapPin />}
          />
          {(type || region) && (
            <Clear
              onClick={() => {
                setRegion("");
                setType("");
              }}
            />
          )}
        </div>
        <div className="discover-heading">
          <h2 aria-live="polite">
            {t("Featured tour companies", "ተመራጭ የጉዞ ድርጅቶች")} <small>{entries.length}</small>
          </h2>
          <p className="hint">
            {t("Sample ratings, badges and prices", "ደረጃዎች፣ ምልክቶችና ዋጋዎች ምሳሌዎች ናቸው")}
          </p>
        </div>
        {!entries.length && (
          <p className="empty">
            {t(
              "No packages match both filters. Try a different region or tour type.",
              "ለዚህ ምርጫ ፓኬጅ የለም። ሌላ ክልል ወይም የጉዞ ዓይነት ይምረጡ።",
            )}
          </p>
        )}
        <div className="company-grid">
          {entries.map(({ op, list }) => (
            <article className="travel-card operator" key={op.id}>
              <div className="travel-cover">
                <img src={travelPhoto(type || region ? list[0].photo : op.photo)} alt="" />
                <span className="glass-label">
                  <BadgeCheck size={16} />
                  {t("Verified Operator", "የተረጋገጠ አስጎብኚ")}
                </span>
                <Weave />
              </div>
              <div className="travel-copy">
                <div className="operator-name">
                  <h3>{label(op.name)}</h3>
                  <span className="rating">
                    <Star size={16} fill="currentColor" />
                    {op.rating.toFixed(2)}
                  </span>
                </div>
                <span className="location">
                  <MapPin size={14} />
                  {label(op.base)}
                </span>
                <div className="specialties">
                  {op.specialties.map((k) => (
                    <span key={k[0]}>{label(k)}</span>
                  ))}
                </div>
                <div className="operator-meta">
                  <Price from value={list[0].price} />
                  <span>
                    {list.length}{" "}
                    {t(list.length === 1 ? "package" : "packages", list.length === 1 ? "ፓኬጅ" : "ፓኬጆች")}
                  </span>
                </div>
                <div className="operator-actions">
                  <button
                    className="primary compact"
                    onClick={() => {
                      setPackageId(list[0].id);
                      view(op);
                    }}
                  >
                    {packages}
                    <ArrowRight size={16} />
                  </button>
                  <button className="secondary-action" onClick={() => reach(op)}>
                    {enquire}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      {contact && <Contact operator={contact} close={() => reach(null)} />}
      {selected && !checkout && (
        <Packages
          id={packageId}
          setId={setPackageId}
          operator={selected}
          list={matchingTours(selected.id, type, region)}
          join={join}
          close={() => view(null)}
        />
      )}
    </section>
  );
}
