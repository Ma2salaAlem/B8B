import { useState, useRef, useEffect } from "react";
import {
  MessageCircle,
  LogIn,
  Settings,
  LogOut,
  X,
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
  const [open, setOpen] = useState<"prefs" | "menu" | null>(null);
  const prefs = useRef<HTMLButtonElement>(null);
  const account = useRef<HTMLButtonElement>(null);
  const preferences = t("Preferences", "ምርጫዎች");
  const accountMenu = t("Profile menu", "የግል ምናሌ");
  const closeLabel = t("Close", "ዝጋ");
  function dismiss() {
    (open === "prefs" ? prefs : account).current?.focus({ preventScroll: true });
    setOpen(null);
  }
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
  const messagesLabel = t("Messages", "መልዕክቶች");
  const personal = [
    { id: "messages", name: messagesLabel, Icon: MessageCircle },
    { id: "trips", name: t("My Bookings", "የያዝኳቸው ቦታዎች"), Icon: BriefcaseBusiness },
    { id: "saved", name: t("Saved", "የተቀመጡ"), Icon: Heart },
  ] as const;

  return (
    <header className="navigation g-header">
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
            if (e.key === "Escape" && open) dismiss();
          }}
          onBlur={(e) => {
            if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(null);
          }}
        >
          <button
            className="g-inbox"
            title={messagesLabel}
            aria-label={messagesLabel}
            aria-current={page === "messages" ? "page" : undefined}
            onClick={() => visit("messages")}
          >
            <MessageCircle size={20} />
          </button>
          <button
            className="g-locale"
            ref={prefs}
            title={t("Language, currency and appearance", "ቋንቋ፣ ምንዛሬ እና ገጽታ")}
            aria-label={preferences + " · " + (am ? "አማርኛ" : "English") + " · " + currency}
            aria-controls={open === "prefs" ? "gojo-preferences" : undefined}
            aria-expanded={open === "prefs"}
            onClick={() => setOpen(open === "prefs" ? null : "prefs")}
          >
            <Globe2 size={19} />
            <span>
              {am ? "አማ" : "EN"}
              <i aria-hidden="true" />
              {currency}
            </span>
          </button>
          {open === "prefs" && (
            <section
              className="popup g-nav-panel g-pref-panel"
              id="gojo-preferences"
              aria-label={preferences}
            >
              <div className="g-panel-title">
                <strong>{preferences}</strong>
                <button aria-label={closeLabel} onClick={dismiss}>
                  <X size={18} />
                </button>
              </div>
              <fieldset>
                <legend>{t("Language", "ቋንቋ")}</legend>
                <div className="g-options">
                  {(["en", "am"] as const).map((l) => (
                    <button key={l} lang={l} aria-pressed={lang === l} onClick={() => setLang(l)}>
                      {l === "en" ? "English" : "አማርኛ"}
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend>{t("Currency", "ምንዛሬ")}</legend>
                <div className="g-options">
                  {(["ETB", "USD"] as const).map((c) => (
                    <button
                      key={c}
                      title={
                        c === "ETB" ? t("Ethiopian birr", "የኢትዮጵያ ብር") : t("US dollar", "የአሜሪካ ዶላር")
                      }
                      onClick={() => setCurrency(c)}
                      aria-pressed={currency === c}
                    >
                      {c}
                    </button>
                  ))}
                </div>
                <small>
                  {t("Sample rate", "የሙከራ ምንዛሬ")} · $1 = {rate} ETB
                </small>
              </fieldset>
              <fieldset>
                <legend>{t("Appearance", "ገጽታ")}</legend>
                <div className="g-options">
                  <button aria-pressed={!dark} onClick={() => setDark(false)}>
                    <Sun size={16} /> {t("Light", "ብርሃን")}
                  </button>
                  <button aria-pressed={dark} onClick={() => setDark(true)}>
                    <Moon size={16} /> {t("Dark", "ጨለማ")}
                  </button>
                </div>
              </fieldset>
            </section>
          )}
          <button
            className="g-profile"
            ref={account}
            title={t("Account, bookings and saved stays", "መለያ፣ የያዝኳቸው እና የተቀመጡ ማረፊያዎች")}
            aria-label={session ? accountMenu + " · " + profileName(session) : accountMenu}
            aria-controls={open === "menu" ? "gojo-account" : undefined}
            aria-expanded={open === "menu"}
            data-active={page === "trips" || page === "saved"}
            onClick={() => setOpen(open === "menu" ? null : "menu")}
          >
            <Menu size={18} />
            <span>{session ? initials(profileName(session)) : <UserRound size={18} />}</span>
          </button>
          {open === "menu" && (
            <section
              className="popup g-nav-panel g-user-panel"
              id="gojo-account"
              aria-label={accountMenu}
            >
              {session ? (
                <div className="account-identity">
                  <strong>{profileName(session)}</strong>
                  <small>{roleName(session.role)}</small>
                </div>
              ) : (
                <button
                  className="g-sign-in"
                  onClick={() => {
                    dismiss();
                    showAuth(true);
                  }}
                >
                  <LogIn size={18} />
                  {t("Log In / Sign Up", "ግባ / ተመዝገብ")}
                </button>
              )}
              <hr />
              {personal.map(({ id, name, Icon }) => (
                <button
                  key={id}
                  aria-current={page === id ? "page" : undefined}
                  onClick={() => visit(id)}
                >
                  <Icon size={18} />
                  {name}
                </button>
              ))}
              <hr />
              {session && (
                <button
                  onClick={() => {
                    dismiss();
                    showSettings(true);
                  }}
                >
                  <Settings size={18} />
                  {t("Profile Settings", "የግል መረጃ ቅንብሮች")}
                </button>
              )}
              <button
                onClick={() => {
                  dismiss();
                  setAbout(true);
                }}
              >
                <Info size={18} />
                {t("About Gojo", "ስለ ጎጆ")}
              </button>
              {session && (
                <button
                  className="account-exit"
                  onClick={() => {
                    dismiss();
                    setSession(null);
                  }}
                >
                  <LogOut size={18} />
                  {t("Log Out", "ውጣ")}
                </button>
              )}
            </section>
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
