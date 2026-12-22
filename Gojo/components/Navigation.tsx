import { useState, useRef, useEffect } from "react";
import {
  Check,
  MessageCircle,
  Settings,
  LogOut,
  ChevronDown,
  BedDouble,
  CalendarDays,
  Map,
  Sun,
  Moon,
  Globe2,
  Heart,
  Menu,
  BriefcaseBusiness,
  UserRound,
  Info,
} from "lucide-react";
import { rate } from "../lib/booking";
import { useLocale, useStored } from "../lib/locale";
import { Mark, Modal } from "./Shared";
import { TiletBorder } from "./TiletBorder";
import AuthModal from "./AuthModal";
import { ProfileSettings, useAccountLabels } from "./AccountFields";
import { initials, type DemoProfile } from "../lib/account";

export type Page = "explore" | "events" | "tours" | "saved" | "trips" | "messages";
export default function Navigation({ page, go }: { page: Page; go: (p: Page) => void }) {
  const { t, am, dark, setDark, lang, setLang, currency, setCurrency } = useLocale();
  const themeLabel = dark ? t("Light mode", "ብርሃን ገጽታ") : t("Dark mode", "ጨለማ ገጽታ");
  const [open, setOpen] = useState<"lang" | "money" | "menu" | null>(null);
  const [session, setSession] = useStored<DemoProfile | null>("demo-session", null);
  const [auth, showAuth] = useState(false);
  const [settings, showSettings] = useState(false);
  const { roleName, profileName } = useAccountLabels();
  const [about, setAbout] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const outside = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  function visit(p: Page) {
    setOpen(null);
    go(p);
  }
  const links = [
    { id: "explore", name: t("Stays", "ማረፊያዎች"), Icon: BedDouble },
    { id: "events", name: t("Events", "ሁነቶች"), Icon: CalendarDays },
    { id: "tours", name: t("Tours", "ጉዞዎች"), Icon: Map },
    { id: "saved", name: t("Saved", "የተቀመጡ"), Icon: Heart },
    { id: "trips", name: t("Bookings", "የያዝኳቸው"), Icon: BriefcaseBusiness },
  ] as const;
  const personal = [
    { id: "messages", name: t("Messages", "መልዕክቶች"), Icon: MessageCircle },
    { id: "trips", name: t("My Bookings", "የያዝኳቸው ቦታዎች"), Icon: BriefcaseBusiness },
    { id: "saved", name: t("Saved", "የተቀመጡ"), Icon: Heart },
  ] as const;

  return (
    <header className="navigation">
      <div className="wrap nav-inner">
        <button
          className="wordmark"
          onClick={() => visit("explore")}
          aria-label={t("Gojo home", "ጎጆ መነሻ")}
        >
          <Mark />
          {t("Gojo", "ጎጆ")}
        </button>
        <nav aria-label={t("Main navigation", "ዋና ምናሌ")}>
          {links.map(({ id, name, Icon }) => (
            <button
              key={id}
              className={id === "saved" || id === "trips" ? "phone-only" : undefined}
              onClick={() => visit(id)}
              aria-current={id === page ? "page" : undefined}
            >
              <Icon size={18} />
              {name}
            </button>
          ))}
        </nav>
        <div
          className="tools"
          ref={ref}
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpen(null);
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setOpen(null);
          }}
        >
          {personal.map(({ id, name, Icon }) => (
            <button
              key={id}
              title={name}
              aria-label={name}
              className={"g-shortcut g-" + id}
              aria-current={page === id ? "page" : undefined}
              onClick={() => visit(id)}
            >
              <Icon size={19} />
            </button>
          ))}
          <button
            className="theme-choice"
            aria-label={themeLabel}
            title={themeLabel}
            onClick={() => {
              setOpen(null);
              setDark(!dark);
            }}
          >
            <span className="theme-track" aria-hidden="true">
              <Sun size={15} />
              <Moon size={15} />
            </span>
            <span className="theme-label">{themeLabel}</span>
          </button>
          <button
            aria-label={t("Language", "ቋንቋ")}
            aria-expanded={open === "lang"}
            onClick={() => setOpen(open === "lang" ? null : "lang")}
          >
            <Globe2 className="language-globe" size={18} />
            {am ? "አማ" : "EN"}
            <ChevronDown size={13} />
          </button>
          <span className="h-4 w-px bg-black/15" />
          <button
            aria-label={t("Currency", "ምንዛሬ")}
            aria-expanded={open === "money"}
            onClick={() => setOpen(open === "money" ? null : "money")}
          >
            {currency}
            <ChevronDown size={13} />
          </button>
          <button
            className="account"
            aria-label={
              session
                ? t("Profile menu", "የግል ምናሌ") + " · " + profileName(session)
                : t("Log In / Sign Up", "ግባ / ተመዝገብ")
            }
            aria-haspopup={session ? undefined : "dialog"}
            aria-expanded={session ? open === "menu" : auth}
            data-signed={!!session}
            onClick={() => {
              if (session) setOpen(open === "menu" ? null : "menu");
              else {
                setOpen(null);
                showAuth(true);
              }
            }}
          >
            <Menu size={19} />
            <span>{session ? initials(profileName(session)) : <UserRound size={18} />}</span>
          </button>
          {open && (
            <div className="popup nav-popup">
              {open === "menu" && session && (
                <>
                  <div className="account-identity">
                    <strong>{profileName(session)}</strong>
                    <small>{roleName(session.role)}</small>
                  </div>
                  <hr />
                  {personal.map(({ id, name, Icon }) => (
                    <button key={id} onClick={() => visit(id)}>
                      <Icon size={17} />
                      {name}
                    </button>
                  ))}
                  <button
                    onClick={() => {
                      setOpen(null);
                      showSettings(true);
                    }}
                  >
                    <Settings size={17} />
                    {t("Profile Settings", "የግል መረጃ ቅንብሮች")}
                  </button>
                  <button
                    onClick={() => {
                      setOpen(null);
                      setAbout(true);
                    }}
                  >
                    <Info size={17} />
                    {t("About Gojo", "ስለ ጎጆ")}
                  </button>
                  <hr />
                  <button
                    className="account-exit"
                    onClick={() => {
                      setOpen(null);
                      setSession(null);
                    }}
                  >
                    <LogOut size={17} />
                    {t("Log Out", "ውጣ")}
                  </button>
                </>
              )}
              {open === "lang" &&
                (["en", "am"] as const).map((l) => (
                  <button
                    key={l}
                    lang={l}
                    onClick={() => {
                      setLang(l);
                      setOpen(null);
                    }}
                  >
                    {l === "en" ? "English" : "አማርኛ"}
                    {lang === l && <Check size={16} />}
                  </button>
                ))}
              {open === "money" && (
                <>
                  {(["ETB", "USD"] as const).map((c) => (
                    <button
                      key={c}
                      onClick={() => {
                        setCurrency(c);
                        setOpen(null);
                      }}
                    >
                      {c === "ETB" ? t("Ethiopian birr", "የኢትዮጵያ ብር") : t("US dollar", "የአሜሪካ ዶላር")} ·{" "}
                      {c}
                      {currency === c && <Check size={16} />}
                    </button>
                  ))}
                  <p className="hint px-3 py-2">
                    {t("Sample rate", "የሙከራ ምንዛሬ")} · $1 = {rate} ETB
                  </p>
                </>
              )}
            </div>
          )}
        </div>
      </div>
      <TiletBorder />
      {auth && (
        <AuthModal
          close={() => showAuth(false)}
          finish={(user) => {
            setSession(user);
            showAuth(false);
          }}
          visit={(target) => {
            showAuth(false);
            if (target === "about") setAbout(true);
            else visit(target);
          }}
        />
      )}
      {settings && session && (
        <ProfileSettings
          profile={session}
          close={() => showSettings(false)}
          save={(updated) => {
            setSession(updated);
            showSettings(false);
          }}
        />
      )}
      {about && (
        <Modal close={() => setAbout(false)} title={t("About Gojo", "ስለ ጎጆ")}>
          <p className="p-6 leading-7">
            {t(
              "Explore Ethiopian stays, events and tours. Packages, prices, verification badges and reviews are illustrative. Images are AI generated. Demo trips stay in this browser. No payments or reservations are sent.",
              "የኢትዮጵያን ማረፊያዎች፣ ሁነቶችና ጉዞዎች ያስሱ። ፓኬጆች፣ ዋጋዎች፣ የማረጋገጫ ምልክቶችና ግምገማዎች ምሳሌዎች ናቸው። ምስሎቹ በሰው ሠራሽ ብልህነት የተዘጋጁ ናቸው። ቦታ ማስያዝ ለሙከራ ብቻ ነው፤ ክፍያ አይፈጸምም።",
            )}
          </p>
        </Modal>
      )}
    </header>
  );
}
