import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, LayoutGrid, SlidersHorizontal } from "lucide-react";
import { categories, categoryKeys, perks, type Category, type Perk } from "../lib/stays";
import { noFilters, type Filters } from "../lib/booking";
import { useLocale } from "../lib/locale";
import { Modal, Stepper } from "./Shared";

function Refine({
  value,
  close,
  apply,
}: {
  value: Filters;
  close: () => void;
  apply: (f: Filters) => void;
}) {
  const { money, t, label } = useLocale();
  const [f, set] = useState(value);
  return (
    <Modal title={t("Filters", "ማጣሪያዎች")} close={close}>
      <div className="p-6 space-y-6">
        <section>
          <h3 className="mb-3 font-bold">{t("Type of place", "የቦታ አይነት")}</h3>
          <div className="flex flex-wrap gap-2">
            {[t("Any type", "ሁሉም"), t("Entire home", "ሙሉ ቤት"), t("Private room", "የግል ክፍል")].map(
              (p, i) => (
                <button
                  key={i}
                  className="chip"
                  aria-pressed={f.privacy === i}
                  onClick={() => set({ ...f, privacy: i })}
                >
                  {p}
                </button>
              ),
            )}
          </div>
        </section>
        <section>
          <h3 className="mb-4 font-bold">{t("Nightly price", "የአንድ ሌሊት ዋጋ")}</h3>
          <div className="grid grid-cols-2 gap-5">
            {(["minimum", "maximum"] as const).map((k) => (
              <label className="price-slider" key={k}>
                <span>{k === "minimum" ? t("Minimum", "ዝቅተኛ") : t("Maximum", "ከፍተኛ")}</span>
                <b>{money(f[k], true)}</b>
                <input
                  type="range"
                  min={0}
                  max={noFilters.maximum}
                  step={100}
                  value={f[k]}
                  onChange={(e) => {
                    const n = +e.target.value;
                    set({
                      ...f,
                      [k]: k === "minimum" ? Math.min(f.maximum, n) : Math.max(f.minimum, n),
                    });
                  }}
                />
              </label>
            ))}
          </div>
        </section>
        <Stepper
          name={t("Minimum beds", "ዝቅተኛ የአልጋ ብዛት")}
          min={0}
          max={4}
          zero={t("Any", "ሁሉም")}
          value={f.beds}
          set={(beds) => set({ ...f, beds })}
        />
        <Stepper
          name={t("Bedrooms", "መኝታ ክፍሎች")}
          value={f.rooms}
          min={0}
          max={3}
          zero={t("Any", "ሁሉም")}
          set={(rooms) => set({ ...f, rooms })}
        />
        <Stepper
          name={t("Bathrooms", "መታጠቢያ ክፍሎች")}
          value={f.baths}
          min={0}
          max={2}
          zero={t("Any", "ሁሉም")}
          set={(baths) => set({ ...f, baths })}
        />
        <label className="g-flex">
          <input
            type="checkbox"
            checked={f.instant}
            onChange={() => set({ ...f, instant: !f.instant })}
          />
          <b>{t("Instant book only", "ወዲያውኑ የሚያዙ ብቻ")}</b>
        </label>
        <section>
          <h3 className="mb-3 font-bold">{t("Amenities & perks", "አገልግሎቶች")}</h3>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(perks) as Perk[]).map((k) => {
              const { icon: Icon, name } = perks[k],
                on = f.amenities.includes(k);
              return (
                <button
                  type="button"
                  className="chip"
                  key={k}
                  aria-pressed={on}
                  onClick={() =>
                    set({
                      ...f,
                      amenities: on ? f.amenities.filter((a) => a !== k) : [...f.amenities, k],
                    })
                  }
                >
                  <Icon size={16} />
                  {label(name)}
                </button>
              );
            })}
          </div>
        </section>
      </div>
      <div className="panel-foot">
        <button className="text-link" onClick={() => set(noFilters)}>
          {t("Clear all", "ሁሉንም አጽዳ")}
        </button>
        <button className="primary" onClick={() => apply(f)}>
          {t("Apply filters", "አጣራ")}
        </button>
      </div>
    </Modal>
  );
}

function Tukul() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="25"
      height="25"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path d="M12 2v2L1.5 12h21L12 4M4 12v8a30 30 0 0 0 16 0v-8M10 21v-5a2 2 0 0 1 4 0v5M12 4l-5 8m5-8 5 8" />
    </svg>
  );
}
export default function CategoryBar({
  type,
  pick,
  filters,
  setFilters,
}: {
  type: Category | "";
  pick: (c: Category | "") => void;
  filters: Filters;
  setFilters: (f: Filters) => void;
}) {
  const { t, label, lang } = useLocale();
  const shortNames = {
    apartment: t("City homes", "የከተማ ቤቶች"),
    penthouse: t("Penthouses", "ፔንትሃውሶች"),
    lodge: t("Eco-lodges", "ኢኮ ሎጆች"),
    tukul: t("Tukuls", "ጎጆዎች"),
    villa: t("Villas", "ቪላዎች"),
    historic: t("Historic", "ታሪካዊ"),
    farm: t("Farms", "እርሻዎች"),
  };
  const [show, open] = useState(false);
  const rail = useRef<HTMLDivElement>(null);
  const [before, canGoBack] = useState(false);
  const [after, canAdvance] = useState(false);
  useEffect(() => {
    const row = rail.current!;
    const update = () => {
      canGoBack(row.scrollLeft > 1);
      canAdvance(row.scrollLeft + row.clientWidth < row.scrollWidth - 1);
    };
    const observer = new ResizeObserver(update);
    observer.observe(row);
    for (const tab of row.children) observer.observe(tab);
    row.addEventListener("scroll", update);
    const selected = row.querySelector<HTMLButtonElement>('button[aria-pressed="true"]');
    if (selected) {
      const left = selected.offsetLeft,
        right = left + selected.offsetWidth;
      if (left < row.scrollLeft + 40 || right > row.scrollLeft + row.clientWidth - 40)
        row.scrollLeft = (left + right - row.clientWidth) / 2;
    }
    update();
    return () => {
      observer.disconnect();
      row.removeEventListener("scroll", update);
    };
  }, [lang, type]);
  function scrollRail(direction: number) {
    const row = rail.current!;
    row.scrollBy({
      left: direction * row.clientWidth * 0.75,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }
  const count =
    Number(filters.minimum > 0 || filters.maximum < noFilters.maximum) +
    Number(filters.beds > 0) +
    Number(!!filters.privacy) +
    Number(!!filters.rooms) +
    Number(!!filters.baths) +
    Number(filters.instant) +
    filters.amenities.length;
  return (
    <div className="category-line">
      <div className="category-wrap">
        {before && (
          <button
            className="category-scroll prev"
            onClick={() => scrollRail(-1)}
            aria-label={t("Previous categories", "ያለፉ ምድቦች")}
          >
            <ChevronLeft size={16} />
          </button>
        )}
        <div
          ref={rail}
          className="categories"
          role="group"
          aria-label={t("Stay categories", "የማረፊያ ዓይነቶች")}
        >
          <button aria-pressed={!type} onClick={() => pick("")}>
            <LayoutGrid />
            <span className="full-label">{t("All stays", "ሁሉም ማረፊያዎች")}</span>
            <span className="phone-only">{t("All stays", "ሁሉም")}</span>
          </button>
          {categoryKeys.map((k) => {
            const { name, icon: Icon } = categories[k];
            return (
              <button
                key={k}
                aria-label={label(name)}
                aria-pressed={type === k}
                onClick={() => pick(type === k ? "" : k)}
              >
                {k === "tukul" ? <Tukul /> : <Icon />}
                <span className="full-label">{label(name)}</span>
                <span className="phone-only">{shortNames[k]}</span>
              </button>
            );
          })}
        </div>
        {after && (
          <button
            className="category-scroll next"
            onClick={() => scrollRail(1)}
            aria-label={t("More categories", "ተጨማሪ ምድቦች")}
          >
            <ChevronRight size={16} />
          </button>
        )}
      </div>
      <button className="filter" aria-label={t("Filters", "ማጣሪያዎች")} onClick={() => open(true)}>
        <SlidersHorizontal size={17} />
        <span>{t("Filters", "ማጣሪያዎች")}</span>
        {count > 0 && <b>{count}</b>}
      </button>
      {show && (
        <Refine
          value={filters}
          close={() => open(false)}
          apply={(f) => {
            setFilters(f);
            open(false);
          }}
        />
      )}
    </div>
  );
}
