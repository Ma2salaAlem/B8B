import { useRef, useState } from "react";
import { BadgeCheck, ChevronLeft, ChevronRight, Heart, MapPin, Star } from "lucide-react";
import { perks, photo, type Stay } from "../lib/stays";
import { useLocale } from "../lib/locale";

type GalleryProps = { stay: Stay; saved: boolean; toggle: () => void; visit?: () => void };
export function Gallery({ stay, saved, toggle, visit }: GalleryProps) {
  const { t, label } = useLocale();
  const [index, show] = useState(0);
  const x = useRef<number | null>(null);
  const swipe = useRef(false);
  const next = (delta: number) => show((n) => (n + delta + 3) % 3);
  return (
    <div
      className="gallery"
      aria-roledescription={t("Photo carousel", "የፎቶ ማሳያ")}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") next(-1);
        if (e.key === "ArrowRight") next(1);
      }}
      onTouchStart={(e) => {
        x.current = e.touches[0].clientX;
        swipe.current = false;
      }}
      onTouchEnd={(e) => {
        if (x.current === null) return;
        const diff = x.current - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 45) {
          swipe.current = true;
          next(diff > 0 ? 1 : -1);
        }
        x.current = null;
      }}
    >
      <img
        key={index}
        loading={stay.id <= 4 || !visit ? "eager" : "lazy"}
        src={photo(stay.id, index)}
        alt={label(stay.title) + " · " + t("Photo ", "ፎቶ ") + (index + 1) + "/3"}
        draggable={false}
      />
      {visit && (
        <button
          className="absolute inset-0"
          aria-label={label(stay.title) + ", " + label(stay.city)}
          onClick={() => {
            if (!swipe.current) visit();
            swipe.current = false;
          }}
          onPointerDown={() => {
            swipe.current = false;
          }}
        />
      )}
      <button
        className="save"
        aria-pressed={saved}
        aria-label={
          (saved ? t("Remove from saved", "ከተቀመጡት አስወግድ") : t("Save", "አስቀምጥ")) +
          " · " +
          label(stay.title)
        }
        onClick={toggle}
      >
        <Heart size={19} strokeWidth={1.9} fill={saved ? "currentColor" : "none"} />
      </button>
      <button
        className="photo-arrow left-3"
        aria-label={t("Previous photo", "ያለፈው ፎቶ")}
        onClick={() => next(-1)}
      >
        <ChevronLeft size={17} />
      </button>
      <button
        className="photo-arrow right-3"
        aria-label={t("Next photo", "ቀጣዩ ፎቶ")}
        onClick={() => next(1)}
      >
        <ChevronRight size={17} />
      </button>
      <span className="dots">
        {[0, 1, 2].map((n) => (
          <button
            key={n}
            aria-label={t("Photo ", "ፎቶ ") + (n + 1)}
            aria-pressed={index === n}
            onClick={() => show(n)}
          />
        ))}
      </span>
    </div>
  );
}

export function Rating({ stay }: { stay: Stay }) {
  return (
    <span className="rating">
      <Star size={14} strokeWidth={1} fill="currentColor" />
      {stay.rating.toFixed(2)}
    </span>
  );
}
export function Verified() {
  const { t } = useLocale();
  return (
    <span className="verified">
      <BadgeCheck size={16} fill="currentColor" stroke="white" />
      {t("Verified Ethiopian Host", "የተረጋገጠ ኢትዮጵያዊ አስተናጋጅ")}
    </span>
  );
}

export default function PropertyGrid({
  results,
  saved,
  save,
  visit,
}: {
  results: Stay[];
  saved: number[];
  save: (id: number) => void;
  visit: (s: Stay) => void;
}) {
  const { t, label, money } = useLocale();
  return (
    <div className="cards">
      {results.map((stay) => {
        const { name, icon: Icon } = perks[stay.perks[0]];
        return (
          <article key={stay.id} className="card">
            <Gallery
              stay={stay}
              saved={saved.includes(stay.id)}
              toggle={() => save(stay.id)}
              visit={() => visit(stay)}
            />
            <button className="card-body" onClick={() => visit(stay)}>
              <span className="flex items-center justify-between gap-2">
                <strong className="card-title">{label(stay.title)}</strong>
                <Rating stay={stay} />
              </span>
              <span className="location">
                <MapPin size={14} />
                {label(stay.city)}, {label(stay.area)}
              </span>
              <span className="perk">
                <Icon size={14} />
                {label(name)}
              </span>
              <span className="price">
                <b>{money(stay.price, true)}</b> / {t("night", "ሌሊት")}
              </span>
              <Verified />
            </button>
          </article>
        );
      })}
    </div>
  );
}
