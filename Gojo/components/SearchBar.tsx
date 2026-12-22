import { useEffect, useRef, useState, type FormEvent } from "react";
import { CalendarDays, Check, ChevronDown, House, MapPin, Search, UsersRound, X } from "lucide-react";
import { categories, categoryKeys, destinations, areas } from "../lib/stays";
import { isoDay, normalize, type Criteria } from "../lib/booking";
import { useLocale } from "../lib/locale";
import Calendar from "./Calendar";
import { Modal, Stepper } from "./Shared";

const places = [destinations[0], ...areas, ...destinations.slice(1)];
type Props = { value: Criteria; submit: (criteria: Criteria) => void };
type Field = "where" | "start" | "end" | "guests" | "type";

function Form({ value, submit, mobile = false }: Props & { mobile?: boolean }) {
  const { t, label, guestLabel, date } = useLocale();
  const [draft, set] = useState(value);
  const [active, open] = useState<Field | null>(null);
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => set(value), [value]);
  useEffect(() => {
    const outside = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) open(null);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  const patch = (part: Partial<Criteria>) => set((prev) => ({ ...prev, ...part }));
  const toggle = (f: Field) => open(f === active ? null : f);
  const place = places.find((p) => p.includes(draft.where));
  const options = places.filter(
    (p) => p === place || (!place && normalize(p.join(" ")).includes(normalize(draft.where))),
  );
  function send(e: FormEvent) {
    e.preventDefault();
    if (draft.start && draft.start < isoDay(new Date())) {
      patch({ start: "", end: "" });
      open("start");
      return;
    }
    if (draft.start && !draft.end) {
      open("end");
      return;
    }
    open(null);
    submit({ ...draft, where: draft.where.trim() });
  }

  const controls = [
    {
      name: "start",
      Icon: CalendarDays,
      title: t("Check-in", "መግቢያ"),
      text: date(draft.start),
      placeholder: t("Add date", "ቀን ይምረጡ"),
    },
    {
      name: "end",
      Icon: CalendarDays,
      title: t("Check-out", "መውጫ"),
      text: date(draft.end),
      placeholder: t("Add date", "ቀን ይምረጡ"),
    },
    {
      name: "guests",
      Icon: UsersRound,
      title: t("Guests", "እንግዶች"),
      text: draft.guests ? guestLabel(draft.guests) : "",
      placeholder: t("Add guests", "እንግዶች ይጨምሩ"),
    },
    {
      name: "type",
      Icon: House,
      title: t("Property type", "የቤት ዓይነት"),
      text: draft.type ? label(categories[draft.type].name) : "",
      placeholder: t("All types", "ሁሉም ዓይነቶች"),
    },
  ] as const;
  return (
    <form
      ref={ref}
      className={mobile ? "mobile-form" : "search-bar"}
      onSubmit={send}
      onKeyDown={(e) => {
        if (e.key === "Escape" && active) {
          e.preventDefault();
          open(null);
        }
      }}
      role="search"
    >
      <div className="field where" data-open={active === "where"}>
        <label>
          <MapPin />
          <span>
            <strong>{t("Where", "መዳረሻ")}</strong>
            <input
              placeholder={t("City or neighborhood", "ከተማ ወይም ሰፈር")}
              value={active !== "where" && place ? label(place) : draft.where}
              onChange={(e) => {
                patch({ where: e.target.value });
                open("where");
              }}
              onFocus={(e) => {
                open("where");
                e.target.select();
              }}
              onClick={() => open("where")}
              autoComplete="off"
              aria-expanded={active === "where"}
            />
          </span>
        </label>
        {draft.where && (
          <button
            className="clear-where"
            type="button"
            aria-label={t("Clear destination", "መዳረሻ አጽዳ")}
            onClick={() => {
              patch({ where: "" });
              open("where");
            }}
          >
            <X size={15} />
          </button>
        )}
        {active === "where" && (
          <div className="popup search-popup options">
            <button
              type="button"
              onClick={() => {
                patch({ where: "" });
                open(null);
              }}
            >
              <GlobeIcon />
              {t("Anywhere in Ethiopia", "በኢትዮጵያ ውስጥ በማንኛውም ቦታ")}
            </button>
            {(place ? places : options).map((p) => (
              <button
                key={p[0]}
                type="button"
                onClick={() => {
                  patch({ where: label(p) });
                  open(null);
                }}
              >
                <MapPin size={17} />
                {label(p)}
                {areas.includes(p) && <small className="hint"> · {label(destinations[0])}</small>}
                {place === p && <Check size={16} />}
              </button>
            ))}
            {!options.length && (
              <p className="hint px-3 py-2">
                {t("Search by neighborhood or stay name, too.", "በሰፈር ወይም በማረፊያ ስም መፈለግ ይችላሉ።")}
              </p>
            )}
          </div>
        )}
      </div>
      {controls.map(({ name, Icon, title, text, placeholder }) => (
        <div className={"field " + name} key={name} data-open={active === name}>
          <button
            type="button"
            className="field-control"
            aria-expanded={active === name}
            onClick={() => toggle(name === "end" && !draft.start ? "start" : name)}
          >
            <Icon />
            <span>
              <strong>{title}</strong>
              <span className={text ? "selected-value" : ""}>{text || placeholder}</span>
            </span>
            {name === "type" && <ChevronDown className="type-chevron" size={14} />}
          </button>
          {active === name && (name === "start" || name === "end") && (
            <div className="popup search-popup dates-pop">
              <Calendar
                dates={draft}
                selecting={name}
                clear={() => {
                  patch({ start: "", end: "" });
                  open(null);
                }}
                onSelect={(d) => {
                  if (name === "start") {
                    patch({ start: d, end: "" });
                    open("end");
                  } else {
                    patch({ end: d });
                    open(null);
                  }
                }}
              />
            </div>
          )}
          {active === name && name === "guests" && (
            <div className="popup search-popup guest-pop">
              <Stepper
                name={title}
                value={draft.guests}
                min={0}
                max={6}
                zero={t("Any", "ሁሉም")}
                set={(guests) => patch({ guests })}
              />
              <button type="button" className="text-link mt-4" onClick={() => open(null)}>
                {t("Done", "ጨርስ")}
              </button>
            </div>
          )}
          {active === name && name === "type" && (
            <div className="popup search-popup options">
              <button
                type="button"
                onClick={() => {
                  patch({ type: "" });
                  open(null);
                }}
              >
                <House size={18} />
                {placeholder}
                {!draft.type && <Check size={16} />}
              </button>
              {categoryKeys.map((type) => {
                const { icon: Symbol, name: pair } = categories[type];
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => {
                      patch({ type });
                      open(null);
                    }}
                  >
                    <Symbol size={18} />
                    {label(pair)}
                    {draft.type === type && <Check size={16} />}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      ))}
      <button type="submit" className="primary search-submit">
        <Search size={20} strokeWidth={2.3} />
        {t("Search", "ፈልግ")}
      </button>
    </form>
  );
}

function GlobeIcon() {
  return <MapPin size={17} fill="currentColor" stroke="white" />;
}

export default function SearchBar(props: Props) {
  const { t, date, guestLabel, label } = useLocale();
  const [modal, show] = useState(false);
  const { where, start, end, guests, type } = props.value;
  const place = places.find((p) => p.includes(where));
  const summary = [
    start && end ? date(start) + " – " + date(end) : t("Any dates", "ማንኛውም ቀን"),
    guests ? guestLabel(guests) : t("Guests", "እንግዶች"),
    type ? label(categories[type].name) : "",
  ]
    .filter(Boolean)
    .join(" · ");
  return (
    <>
      <Form {...props} />
      <button className="mobile-search" aria-haspopup="dialog" onClick={() => show(true)}>
        <MapPin size={22} />
        <span className="min-w-0 text-left">
          <strong className="block truncate">
            {place ? label(place) : where || t("Where to?", "ወዴት?")}
          </strong>
          <span className="block truncate text-xs text-muted">{summary}</span>
        </span>
        <span className="search-icon">
          <Search size={21} />
        </span>
      </button>
      {modal && (
        <Modal title={t("Find a stay", "ማረፊያ ይፈልጉ")} close={() => show(false)}>
          <Form
            mobile
            value={props.value}
            submit={(s) => {
              show(false);
              props.submit(s);
            }}
          />
        </Modal>
      )}
    </>
  );
}
