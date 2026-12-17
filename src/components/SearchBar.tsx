import { useEffect, useRef, useState } from "react";
import { format, parseISO } from "date-fns";
import { useSearch } from "../lib/search";
import { useLang } from "../lib/i18n";
import { TOWNS } from "../lib/seed";
import DatePicker from "./DatePicker";
import { IMinus, IPin, IPlus, ISearch, IX } from "./icons";

type Pop = "where" | "when" | "who" | null;

/** Airbnb-style Where / When / Who bar. Writes straight into the shared search state. */
export default function SearchBar() {
  const s = useSearch();
  const { t, count } = useLang();
  const [open, setOpen] = useState<Pop>(null);
  const ref = useRef<HTMLDivElement>(null);
  const single = s.kind === "experience" || s.kind === "service";

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const q = s.query.trim().toLowerCase();
  const towns = TOWNS.filter((tw) => !q || tw.name.toLowerCase().includes(q) || tw.note.toLowerCase().includes(q));

  const whenLabel =
    s.range.checkIn && s.range.checkOut
      ? single
        ? format(parseISO(s.range.checkIn), "MMM d")
        : `${format(parseISO(s.range.checkIn), "MMM d")} – ${format(parseISO(s.range.checkOut), "MMM d")}`
      : null;

  const go = () => {
    setOpen(null);
    document.getElementById("filter-bar")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const seg = (p: Pop) =>
    `relative flex-1 rounded-full px-6 py-3 text-left transition ${
      open === p ? "bg-paper shadow-float" : "hover:bg-parch/80"
    }`;
  const label = "block text-xs font-bold text-ink";
  const value = (on: boolean) => `block truncate text-sm ${on ? "font-semibold text-ink" : "text-ink-soft"}`;
  const panel = "pop-in absolute top-[calc(100%+10px)] z-40 rounded-2xl border border-line bg-paper p-5 shadow-float";

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[860px]">
      <div
        className={`flex flex-col gap-1 rounded-3xl border border-line p-1.5 shadow-md sm:flex-row sm:items-center sm:gap-0 sm:rounded-full ${
          open ? "bg-parch" : "bg-paper"
        }`}
      >
        {/* where */}
        <div className={seg("where")} onClick={() => setOpen("where")}>
          <label htmlFor="sb-where" className={label}>{t("Where")}</label>
          <input
            id="sb-where"
            value={s.query}
            onChange={(e) => { s.setQuery(e.target.value); setOpen("where"); }}
            onFocus={() => setOpen("where")}
            onKeyDown={(e) => e.key === "Enter" && go()}
            placeholder={t("Search destinations")}
            autoComplete="off"
            className="block w-full truncate bg-transparent text-sm font-semibold text-ink outline-none placeholder:font-normal placeholder:text-ink-soft"
          />
          {s.query && (
            <button
              onClick={(e) => { e.stopPropagation(); s.setQuery(""); }}
              aria-label="Clear destination"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-ink-soft hover:bg-line"
            >
              <IX className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <span className="hidden h-8 w-px bg-line sm:block" aria-hidden="true" />

        {/* when */}
        <button type="button" className={seg("when")} onClick={() => setOpen(open === "when" ? null : "when")}>
          <span className={label}>{t("When")}</span>
          <span className={value(!!whenLabel)}>{whenLabel ?? t("Add dates")}</span>
        </button>

        <span className="hidden h-8 w-px bg-line sm:block" aria-hidden="true" />

        {/* who + search */}
        <div className={`${seg("who")} flex items-center gap-3 !pr-1.5`}>
          <button type="button" className="min-w-0 flex-1 text-left" onClick={() => setOpen(open === "who" ? null : "who")}>
            <span className={label}>{t("Who")}</span>
            <span className={value(s.guests > 0)}>
              {s.guests > 0 ? count(s.guests, "guest", "guests") : t("Add guests")}
            </span>
          </button>
          <button
            type="button"
            onClick={go}
            aria-label={t("Search")}
            className="flex h-12 shrink-0 items-center gap-2 rounded-full bg-ember-600 px-4 font-bold text-paper shadow-sm transition hover:bg-ember-500 active:scale-95"
          >
            <ISearch className="h-5 w-5" />
            {open && <span className="pr-1 text-sm">{t("Search")}</span>}
          </button>
        </div>
      </div>

      {/* popovers */}
      {open === "where" && towns.length > 0 && (
        <div className={`${panel} left-0 w-full max-w-sm !p-2`}>
          <p className="px-3 pb-1 pt-2 text-xs font-bold text-ink-soft">{t("Suggested destinations")}</p>
          <ul className="max-h-80 overflow-y-auto">
            {towns.map((tw) => (
              <li key={tw.name}>
                <button
                  onClick={() => { s.setQuery(tw.name); setOpen("when"); }}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-parch"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-pine-50 text-pine-700">
                    <IPin className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-ink">{t(tw.name)}</span>
                    <span className="block truncate text-xs text-ink-soft">{t(tw.note)}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {open === "when" && (
        <div className={`${panel} left-1/2 -translate-x-1/2`}>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-bold">{single ? t("Pick a day") : t("When are you travelling?")}</p>
            {s.range.checkIn && (
              <button
                onClick={() => s.setRange({ checkIn: null, checkOut: null })}
                className="flex items-center gap-1 text-xs font-semibold text-ember-600 hover:underline"
              >
                <IX className="h-3 w-3" /> {t("Clear")}
              </button>
            )}
          </div>
          <div className="hidden sm:block">
            <DatePicker value={s.range} onChange={(r) => { s.setRange(r); if (r.checkOut) setOpen("who"); }} months={2} single={single} />
          </div>
          <div className="sm:hidden">
            <DatePicker value={s.range} onChange={(r) => { s.setRange(r); if (r.checkOut) setOpen("who"); }} months={1} single={single} />
          </div>
        </div>
      )}

      {open === "who" && (
        <div className={`${panel} right-0 w-72`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold">{t("Guests")}</p>
              <p className="text-xs text-ink-soft">{t("How many travellers?")}</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => s.setGuests(Math.max(0, s.guests - 1))}
                disabled={s.guests === 0}
                aria-label="Fewer guests"
                className="grid h-8 w-8 place-items-center rounded-full border border-line transition hover:border-pine-500 disabled:opacity-30"
              >
                <IMinus className="h-3.5 w-3.5" />
              </button>
              <span className="w-5 text-center font-bold">{s.guests}</span>
              <button
                onClick={() => s.setGuests(Math.min(12, s.guests + 1))}
                disabled={s.guests === 12}
                aria-label="More guests"
                className="grid h-8 w-8 place-items-center rounded-full border border-line transition hover:border-pine-500 disabled:opacity-30"
              >
                <IPlus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
