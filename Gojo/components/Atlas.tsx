import type { PointerEvent } from "react";
import type { Stay, Label } from "../lib/stays";
import type { Criteria, Dates } from "../lib/booking";
import { useRef, useState } from "react";
import { Plus, Minus, LocateFixed, MapPin, X, ArrowRight, Compass, ChevronsUpDown } from "lucide-react";
import { useLocale } from "../lib/locale";
import { quote, nights } from "../lib/booking";
import { areas, destinations, photo } from "../lib/stays";
import { Price } from "./Amounts";
import { Modal } from "./Shared";
export function Districts({ query, pick }: { query: Criteria; pick: (where: string) => void }) {
  const { t, label } = useLocale(),
    [show, set] = useState(false);
  const current = areas.find((a) => a.includes(query.where));
  function select(a: Label | null) {
    pick(a?.[0] || "");
    set(false);
  }
  return (
    <>
      <button
        aria-label={t("Neighborhoods", "ሰፈሮች")}
        className="g-pill g-district"
        onClick={() => set(true)}
      >
        <MapPin size={16} />
        {current ? label(current) : t("Neighborhoods", "ሰፈሮች")}
        <ChevronsUpDown size={14} />
      </button>
      {show && (
        <Modal title={t("Addis Ababa neighborhoods", "የአዲስ አበባ ሰፈሮች")} close={() => set(false)}>
          <div className="g-areas">
            {[destinations[0], ...areas].map((a, i) => (
              <button key={a[0]} aria-pressed={a.includes(query.where)} onClick={() => select(a)}>
                <MapPin size={17} />
                {i ? label(a) : t("All of Addis Ababa", "መላ አዲስ አበባ")}
              </button>
            ))}
          </div>
          <div className="panel-foot">
            <button className="text-link" onClick={() => select(null)}>
              {t("Anywhere in Ethiopia", "መላ ኢትዮጵያ")}
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
const positions: Record<number, [number, number]> = {
  1: [54, 55],
  13: [34, 65],
  19: [78, 70],
  4: [41, 11],
  8: [49, 36],
  14: [16, 44],
  15: [17, 81],
  16: [82, 27],
  17: [17, 23],
  18: [79, 87],
  2: [57, 26],
  3: [53, 67],
  5: [25, 21],
  6: [52, 88],
  7: [20, 36],
  9: [48, 9],
  10: [79, 48],
  11: [78, 78],
  12: [20, 78],
  0: [42, 51],
};
const tiles = Array.from({ length: 80 }, (_, i) => (
  <rect
    key={i}
    x={(i % 8) * 95 - 120}
    y={Math.floor(i / 8) * 84 - 100}
    width={i % 2 ? 89 : 91}
    height={i % 3 ? 77 : 79}
    fill={i % 7 === 0 ? "var(--g-park)" : "var(--g-block)"}
    rx="7"
  />
));
function Base({ city }: { city: boolean }) {
  return (
    <svg className="g-roads" viewBox="0 0 500 620" preserveAspectRatio="none">
      {city ? (
        <>
          <g transform="rotate(-24 250 310)">{tiles}</g>
          <g stroke="var(--g-street)" strokeWidth="11" fill="none">
            <path d="M20 5L168 242L350 235L555 15M-12 134L508 515M265 -70L239 312L31 570M-40 349L561 290M482 -30L339 427L550 656M-15 508L352 412L357 670" />
            <path strokeWidth="14" d="M254 163C557 138 445 527 252 515C55 510 -25 250 254 163Z" />
            <path
              strokeWidth="5"
              d="M-50 213L493 478M109 -10L203 677M80 44L550 116M-100 613L627 468M519 159L95 686"
            />
          </g>
          <path
            stroke="#90bec6"
            strokeWidth="5"
            opacity=".55"
            fill="none"
            d="M167 -42Q221 88 154 143 T158 253T165 382T236 505T190 710"
          />
          <path fill="var(--g-park)" d="M-90 -20H538L495 51Q355 116 270 83T121 121T-50 114Z" />
        </>
      ) : (
        <>
          <g fill="var(--g-park)">
            <path d="M0 0H270Q214 90 103 101T0 181Z M501 250Q297 440 325 567L416 676L543 610Z" />
            <path d="M0 376Q78 368 141 417T133 660H-10Z" />
          </g>
          <g fill="none" stroke="var(--g-street)" strokeWidth="6">
            <path d="M-8 337L98 224L125 130L242 58L390 -50M125 130L289 158L212 318L125 395L96 487L105 633M289 158L402 280L580 337M-41 140L100 223L212 318L253 417L383 486L464 678M-40 614L95 484L252 416L262 679M212 318L402 280" />
          </g>
          <g fill="var(--g-lake)">
            <path d="M77 161Q135 147 127 196T79 209Q51 196 77 161M200 365Q235 341 226 384T200 365M135 480Q119 456 161 425Q177 459 135 480M207 458Q220 465 206 498Q192 485 207 458" />
          </g>
        </>
      )}
    </svg>
  );
}
type MapProps = { items: Stay[] } & (
  | { detail: true; booked?: boolean; dates?: never; hover?: never; visit?: never; pick?: never }
  | {
      detail?: false;
      booked?: never;
      dates: Dates;
      hover: number;
      visit: (h: Stay) => void;
      pick: (area: string) => void;
    }
);
export default function Atlas({
  items,
  dates,
  hover,
  visit,
  pick,
  detail = false,
  booked = false,
}: MapProps) {
  const { t, label, money } = useLocale(),
    [chosen, choose] = useState<number | null>(null),
    [zoom, z] = useState(1),
    [offset, m] = useState([0, 0]),
    ref = useRef<number[] | null>(null);
  const addis = items.filter((s) => s.city[0] === "Addis Ababa"),
    city = addis.length === items.length || detail;
  const group = !city && addis.length > 1;
  const pins = group ? [{ ...addis[0], id: 0 }, ...items.filter((s) => !addis.includes(s))] : items;
  const selected = items.find((s) => s.id === chosen);
  const transform = "translate(" + offset[0] + "px," + offset[1] + "px) scale(" + zoom + ")";
  const labels: [string, number, number][] = detail
    ? [
        [label(items[0].area), 31, 24],
        [label(items[0].city), 67, 73],
      ]
    : city
      ? [
          [t("Entoto", "እንጦጦ"), 44, 18],
          [t("Piassa", "ፒያሳ"), 18, 30],
          [t("Addis Ababa", "አዲስ አበባ"), 47, 45],
          [t("Bole", "ቦሌ"), 57, 63],
          [t("Airport", "አየር ማረፊያ"), 48, 83],
          [t("CMC", "ሲኤምሲ"), 82, 34],
        ]
      : [
          [t("Gondar", "ጎንደር"), 25, 15],
          [t("Lalibela", "ላሊበላ"), 61, 32],
          [t("Harar", "ሐረር"), 81, 42],
          [t("Hawassa", "ሐዋሳ"), 51, 61],
          [t("Bahir Dar", "ባሕር ዳር"), 20, 42],
          [t("Arba Minch", "አርባ ምንጭ"), 19, 71],
          [t("Yirgacheffe", "ይርጋጨፌ"), 51, 82],
        ];
  function center() {
    z(1);
    m([0, 0]);
    choose(null);
  }
  function drag(e: PointerEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const [x, y, a, b] = ref.current,
      el = e.currentTarget;
    const clamp = (v: number, w: number) => Math.sign(v) * Math.min(Math.abs(v), (w * (zoom - 0.7)) / 2);
    m([clamp(e.clientX - x + a, el.clientWidth), clamp(e.clientY - y + b, el.clientHeight)]);
  }
  return (
    <div className={"g-atlas " + (detail ? "g-mini" : "")}>
      <div
        className="g-drag"
        onPointerDown={(e) => {
          ref.current = [e.clientX, e.clientY, ...offset];
          e.currentTarget.setPointerCapture(e.pointerId);
          choose(null);
        }}
        onPointerMove={drag}
        onLostPointerCapture={() => (ref.current = null)}
      >
        <div className="g-canvas" style={{ transform }}>
          <Base city={city} />
          {labels.map(([name, x, y], i) => (
            <span className="g-label" key={i} style={{ left: x + "%", top: y + "%" }}>
              {name}
            </span>
          ))}
        </div>
      </div>
      <div className="g-canvas g-markers" style={{ transform }}>
        {pins.map((s) => {
          const [x, y] = detail
            ? [50, 50]
            : city
              ? positions[s.id]
              : addis.includes(s)
                ? positions[0]
                : positions[s.id];
          const style = {
            left: x + "%",
            top: y + "%",
            transform: "translate(-50%,-50%) scale(" + 1 / zoom + ")",
          };
          if (detail)
            return (
              <span key={s.id} className={"g-zone " + (booked ? "exact" : "")} style={style}>
                <MapPin />
              </span>
            );
          const more = s.id === 0;
          return (
            <button
              className="g-pin"
              key={s.id}
              style={style}
              onClick={() => {
                if (more) {
                  center();
                  pick?.("Addis Ababa");
                } else choose(chosen === s.id ? null : s.id);
              }}
              aria-label={
                more
                  ? t("Explore Addis Ababa", "አዲስ አበባን ያስሱ")
                  : t("Preview ", "ቅድመ እይታ ") + label(s.title)
              }
              data-active={more || s.id === hover || s.id === chosen}
            >
              {more ? (
                <>
                  {label(destinations[0])} · {addis.length} <ArrowRight size={14} />
                </>
              ) : (
                money(dates && nights(dates) ? quote(s, dates).total : s.price, true)
              )}
            </button>
          );
        })}
      </div>
      <div className="g-zoom">
        <button aria-label={t("Zoom in", "አጉላ")} disabled={zoom >= 2.5} onClick={() => z(zoom + 0.5)}>
          <Plus />
        </button>
        <button
          aria-label={t("Zoom out", "አሳንስ")}
          disabled={zoom <= 1}
          onClick={() => {
            z(zoom - 0.5);
            m([0, 0]);
          }}
        >
          <Minus />
        </button>
        <button aria-label={t("Recenter", "መሃል አምጣ")} onClick={center}>
          <LocateFixed />
        </button>
      </div>
      {selected ? (
        <div className="g-callout">
          <button onClick={() => visit?.(selected)}>
            <img src={photo(selected.id)} alt="" />
            <div>
              <b>{label(selected.title)}</b>
              <small>
                {label(selected.area)} · ★ {selected.rating}
              </small>
              <Price stay={selected} dates={dates} />
            </div>
          </button>
          <button className="g-x" aria-label={t("Close preview", "ዝጋ")} onClick={() => choose(null)}>
            <X size={17} />
          </button>
        </div>
      ) : (
        <small className="g-note">
          <Compass size={14} />
          {booked
            ? t("Sample meeting point", "የሙከራ መገናኛ")
            : t("Illustrative map · Approximate locations", "የምሳሌ ካርታ · ግምታዊ ቦታዎች")}
        </small>
      )}
    </div>
  );
}
