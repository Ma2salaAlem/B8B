import { TiletBorder } from "./TiletBorder";
import { useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { imagePath, photo, stays, type Stay } from "../lib/stays";
import { useLocale } from "../lib/locale";
import { Weave } from "./Shared";
import { useSwipe } from "./useSwipe";

const scenes = [
  { id: 9, image: imagePath("simien") },
  { id: 3, image: photo(3) },
  { id: 1, image: photo(1, 2) },
];
export default function Hero({
  children,
  onVisit,
}: {
  children: ReactNode;
  onVisit: (s: Stay) => void;
}) {
  const [index, show] = useState(0);
  const next = (delta: number) => show((n) => (n + delta + scenes.length) % scenes.length);
  const swipe = useSwipe(next);
  const { t, label, am } = useLocale();
  const scene = scenes[index];
  const stay = stays.find((s) => s.id === scene.id)!;
  return (
    <section className="hero" {...swipe}>
      <div className="landscape">
        <img
          key={scene.id}
          alt=""
          src={scene.image}
          className={index ? "alternate" : ""}
          fetchPriority="high"
        />
      </div>
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <Weave />
          <h1>
            {am ? (
              <>
                በኢትዮጵያ <br />
                <em>ማረፊያዎን</em> ያግኙ
              </>
            ) : (
              <>
                Find your stay
                <br />
                in <em>Ethiopia.</em>
              </>
            )}
          </h1>
          <p>{t("From city penthouses to highland tukuls.", "ከከተማ ፔንትሃውሶች እስከ ደጋማ አካባቢ ጎጆዎች።")}</p>
        </div>
        <div className="scenes">
          <button className="scene-label" onClick={() => onVisit(stay)} aria-live="polite">
            <MapPin size={16} />
            {label(stay.city)}
          </button>
          <button
            aria-label={t("Previous destination", "ያለፈው መዳረሻ")}
            onClick={() => next(-1)}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            aria-label={t("Next destination", "ቀጣይ መዳረሻ")}
            onClick={() => next(1)}
          >
            <ChevronRight size={18} />
          </button>
        </div>
        {children}
      </div>
      <TiletBorder height={9} />
    </section>
  );
}
