import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { isoDay, type Dates } from "../lib/booking";
import { useLocale } from "../lib/locale";

export default function Calendar({
  dates,
  selecting,
  onSelect,
  clear,
}: {
  dates: Dates;
  selecting: "start" | "end";
  onSelect: (day: string) => void;
  clear: () => void;
}) {
  const { am, t, date } = useLocale();
  const today = isoDay(new Date());
  const [month, setMonth] = useState(
    () => new Date(((selecting === "end" && dates.end) || dates.start || today) + "T12:00:00"),
  );
  const y = month.getFullYear(),
    m = month.getMonth();
  const first = new Date(y, m, 1);
  const days = new Date(y, m + 1, 0).getDate();
  const weekdays = am ? ["እ", "ሰ", "ማ", "ረ", "ሐ", "ዓ", "ቅ"] : ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

  return (
    <div className="calendar">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          className="circle"
          disabled={isoDay(first).slice(0, 7) <= today.slice(0, 7)}
          aria-label={t("Previous month", "ያለፈው ወር")}
          onClick={() => setMonth(new Date(y, m - 1, 1))}
        >
          <ChevronLeft size={16} />
        </button>
        <strong aria-live="polite">
          {first.toLocaleDateString(am ? "am-ET-u-ca-gregory" : "en-US", {
            month: "long",
            year: "numeric",
          })}
        </strong>
        <button
          type="button"
          className="circle"
          aria-label={t("Next month", "ቀጣዩ ወር")}
          onClick={() => setMonth(new Date(y, m + 1, 1))}
        >
          <ChevronRight size={16} />
        </button>
      </div>
      <div className="day-grid">
        {weekdays.map((d) => (
          <span className="hint" key={d}>
            {d}
          </span>
        ))}
        {Array.from({ length: days }, (_, i) => {
          const day = isoDay(new Date(y, m, i + 1));
          const selected = dates.start === day || dates.end === day;
          const between = dates.start < day && day < dates.end;
          return (
            <button
              type="button"
              key={day}
              aria-label={date(day, true)}
              aria-pressed={selected}
              onClick={() => onSelect(day)}
              style={i === 0 ? { gridColumnStart: first.getDay() + 1 } : undefined}
              disabled={day < today || (selecting === "end" && day <= dates.start)}
              className={selected ? "chosen" : between ? "between" : ""}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
      <div className="flex items-center justify-between text-sm">
        <span className="hint">
          {selecting === "start"
            ? t("Select check-in", "መግቢያ ቀን ይምረጡ")
            : t("Select check-out", "መውጫ ቀን ይምረጡ")}
        </span>
        <button type="button" className="text-link" onClick={clear}>
          {t("Clear dates", "ቀኖችን አጽዳ")}
        </button>
      </div>
    </div>
  );
}
