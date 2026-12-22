import type { Filters } from "../lib/booking";
import { useState } from "react";
import { Zap } from "lucide-react";
import { useLocale, useStored } from "../lib/locale";
import { areas, perks } from "../lib/stays";
import { Modal } from "./Shared";
export function QuickFilters({ filters: f, set }: { filters: Filters; set: (f: Filters) => void }) {
  const { t, label } = useLocale();
  return (
    <div className="g-rail g-quick">
      <button
        className="g-pill"
        aria-pressed={f.instant}
        onClick={() => set({ ...f, instant: !f.instant })}
      >
        <Zap size={15} />
        {t("Instant book", "ፈጣን ቦታ ማስያዝ")}
      </button>
      {(["backup", "water", "wifi", "parking", "airport"] as const).map((k) => {
        const on = f.amenities.includes(k),
          { icon: Icon, name } = perks[k];
        return (
          <button
            key={k}
            className="g-pill"
            aria-pressed={on}
            onClick={() =>
              set({ ...f, amenities: on ? f.amenities.filter((v) => v !== k) : [...f.amenities, k] })
            }
          >
            <Icon size={15} />
            {label(name)}
          </button>
        );
      })}
    </div>
  );
}
type Draft = { name: string; area: string; rate: string };
const empty = { name: "", area: "Bole", rate: "" };
export default function ListingDraft() {
  const { t, label } = useLocale(),
    [modal, show] = useState(""),
    [draft, save] = useStored<Draft | null>("propertyDraft", null),
    [form, write] = useState(empty);
  const close = () => show("");
  return (
    <>
      <div className="g-flex g-wrap">
        <button
          onClick={() => {
            write(draft || empty);
            show("draft");
          }}
        >
          {t(draft ? "Edit listing draft" : "List your home", draft ? "ረቂቁን ያርትዑ" : "ቤትዎን ያስመዝግቡ")}
        </button>
      </div>
      {modal === "draft" && (
        <Modal title={t("List your home", "ቤትዎን ያስመዝግቡ")} close={close}>
          <div className="g-padding">
            <p>
              {t(
                "This draft stays in your browser. Nothing will be published.",
                "ለሙከራ የግል ረቂቅ ብቻ። ለሕዝብ አይታተምም።",
              )}
            </p>
            <label>
              {t("Home title", "የማረፊያ ስም")}
              <input
                className="g-input"
                value={form.name}
                onChange={(e) => write({ ...form, name: e.target.value })}
              />
            </label>
            <label>
              {t("Neighborhood", "ሰፈር")}
              <select
                className="g-input"
                value={form.area}
                onChange={(e) => write({ ...form, area: e.target.value })}
              >
                {areas.map((a) => (
                  <option value={a[0]} key={a[0]}>
                    {label(a)}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {t("Nightly price (ETB)", "የሌሊት ዋጋ በብር")}
              <input
                className="g-input"
                type="number"
                min="1"
                value={form.rate}
                onChange={(e) => write({ ...form, rate: e.target.value })}
              />
            </label>
            <button
              className="primary"
              disabled={!form.name.trim() || Number(form.rate) <= 0}
              onClick={() => {
                save(form);
                close();
              }}
            >
              {t("Save draft", "ረቂቅ አስቀምጥ")}
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
