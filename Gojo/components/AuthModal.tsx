import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Globe2,
  Mail,
  MapPin,
  Phone,
  Smartphone,
} from "lucide-react";
import { useLocale } from "../lib/locale";
import { photo } from "../lib/stays";
import {
  displayName,
  phoneNumber,
  type DemoProfile,
  type Role,
  type SignInMethod,
} from "../lib/account";
import { NameField, RolePicker, PasswordField } from "./AccountFields";
import { Mark, Modal } from "./Shared";
import { TiletBorder } from "./TiletBorder";

type Step = "form" | "verify" | "forgot" | "reset" | "done";
type Props = {
  close: () => void;
  finish: (profile: DemoProfile) => void;
  visit: (page: "saved" | "trips" | "about") => void;
};

function ProviderIcon({ apple }: { apple: boolean }) {
  if (apple)
    return (
      <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="currentColor">
        <path d="M17 1c.2 1.3-.5 2.9-1.4 3.9-1 1.1-2.3 1.7-3.6 1.6-.2-1.3.5-2.9 1.4-3.8C14.3 1.7 15.8 1 17 1ZM20.9 8.6c-2.6 1.6-3.6 5.9.7 8.2-.6 1.9-2.9 6.2-5.1 6.2-1.4 0-2.2-.9-4-.9-1.7 0-2.6.9-3.9.9-2.1 0-6.1-5.5-6.1-10.4C2.5 8.8 5 6.3 8 6.3c1.7 0 3.2 1.1 4.3 1.1 1.2 0 2.5-1.1 4.4-1.1 2.1 0 3.5 1.1 4.2 2.3Z" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.6 12.3c0-.8-.1-1.6-.2-2.3H12v4.3h6a5.3 5.3 0 0 1-2.3 3.5l3.5 2.7c2.2-2 3.4-4.8 3.4-8.2Z"
      />
      <path
        fill="#34A853"
        d="M12 23c3 0 5.4-1 7.2-2.5l-3.5-2.7c-1 .6-2.3 1-3.7 1-2.9 0-5.4-2-6.3-4.6l-3.6 2.7A11 11 0 0 0 12 23Z"
      />
      <path fill="#FBBC05" d="M5.7 14.2a7 7 0 0 1 0-4.4L2.1 7.1a11.2 11.2 0 0 0 0 9.8Z" />
      <path
        fill="#EA4335"
        d="M12 5.3c1.7 0 3.1.6 4.3 1.6l3.2-3.1C17.6 2 15.1 1 12 1a11 11 0 0 0-9.9 6.1l3.6 2.7C6.6 7.2 9.1 5.3 12 5.3Z"
      />
    </svg>
  );
}
function CodeInput({ code, setCode }: { code: string; setCode: (s: string) => void }) {
  const { t } = useLocale();
  const field = useRef<HTMLInputElement>(null);
  useEffect(() => field.current?.focus(), []);
  return (
    <label className="auth-field">
      <span>{t("Verification code", "የማረጋገጫ ኮድ")}</span>
      <span className="code-row" dir="ltr">
        <input
          ref={field}
          inputMode="numeric"
          autoComplete="off"
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
          onFocus={(e) => e.target.setSelectionRange(code.length, code.length)}
          onClick={(e) => e.currentTarget.setSelectionRange(code.length, code.length)}
        />
        {Array.from({ length: 6 }, (_, i) => (
          <b key={i} data-active={i === code.length} aria-hidden="true">
            {code[i] || ""}
          </b>
        ))}
      </span>
    </label>
  );
}

export default function AuthModal({ close, finish, visit }: Props) {
  const { t, am, setLang } = useLocale();
  const [signup, signingUp] = useState(false);
  const [step, setStep] = useState<Step>("form");
  const [method, setMethod] = useState<"phone" | "email">("phone");
  const [role, setRole] = useState<Role>("traveler");
  const [name, setName] = useState("");
  const [prefix, setPrefix] = useState("+251");
  const [number, setNumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<"email" | "phone" | "password" | "code" | null>(null);
  const login = t("Log In", "ግባ"),
    register = t("Sign Up", "ተመዝገብ");
  const form = step === "form",
    phone = method === "phone",
    verify = step === "verify",
    reset = step === "reset";
  const titles = {
    form: signup ? t("Create your account", "መለያ ይፍጠሩ") : t("Welcome back", "እንኳን ተመለሱ"),
    verify: t("Verify your phone", "ስልክዎን ያረጋግጡ"),
    forgot: t("Forgot password?", "የይለፍ ቃልዎን ረሱ?"),
    reset: t("Reset your password", "የይለፍ ቃልዎን ይቀይሩ"),
    done: t("Demo reset complete", "የሙከራ ለውጡ ተጠናቋል"),
  };
  const action = {
    form: phone ? t("Continue", "ቀጥል") : signup ? register : login,
    verify: signup ? t("Verify & sign up", "አረጋግጥና ተመዝገብ") : t("Verify & log in", "አረጋግጥና ግባ"),
    forgot: t("Continue", "ቀጥል"),
    reset: t("Reset password", "የይለፍ ቃል ቀይር"),
    done: t("Back to log in", "ወደ መግቢያ ተመለስ"),
  };
  const errors = {
    email: t(
      "Enter a valid email, such as guest@example.com.",
      "ትክክለኛ ኢሜይል ያስገቡ። ለምሳሌ guest@example.com",
    ),
    phone: t(
      "Enter a valid number. For +251, use 9 digits after the country code.",
      "ትክክለኛ ቁጥር ያስገቡ። ከ+251 በኋላ 9 አሃዞችን ይጻፉ።",
    ),
    password: t("Use at least 6 characters for the demo password.", "ለሙከራ የይለፍ ቃል ቢያንስ 6 ፊደላት ያስገቡ።"),
    code: t("Enter all 6 digits.", "ስድስቱንም አሃዞች ያስገቡ።"),
  };
  const panel = useRef<HTMLDivElement>(null);
  function changeStep(next: Step) {
    setError(null);
    setCode("");
    setPassword("");
    setStep(next);
    const dialog = panel.current?.closest("dialog");
    if (dialog) dialog.scrollTop = 0;
  }
  function complete(via: SignInMethod) {
    const accountRole = signup ? role : "traveler";
    finish({ role: accountRole, method: via, name: displayName(signup ? name : "", email.trim(), via) });
  }
  function submit(e: FormEvent) {
    e.preventDefault();
    if (step === "done") {
      changeStep("form");
      return;
    }
    if (verify || reset) {
      if (code.length !== 6) {
        setError("code");
        return;
      }
      if (verify) {
        complete("phone");
        return;
      }
      if (password.trim().length < 6) {
        setError("password");
        return;
      }
      changeStep("done");
      return;
    }
    if (phone) {
      if (!phoneNumber(prefix, number)) {
        setError("phone");
        return;
      }
      changeStep("verify");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("email");
      return;
    }
    if (step === "forgot") {
      changeStep("reset");
      return;
    }
    if (password.trim().length < 6) {
      setError("password");
      return;
    }
    complete("email");
  }
  return (
    <Modal auth title={t("Log In or Sign Up", "ግባ ወይም ተመዝገብ")} close={close}>
      <div className="auth-split">
        <div className="auth-scene">
          <img src={photo(9)} alt="" />
          <div className="auth-wordmark">
            <Mark />
            {t("Gojo", "ጎጆ")}
          </div>
          <div className="auth-welcome">
            <p>
              {am ? (
                <>
                  እንኳን ወደ <em>ኢትዮጵያ</em> መጡ።
                </>
              ) : (
                <>
                  Ethiopia
                  <br />
                  <em>awaits.</em>
                </>
              )}
            </p>
            <span>
              <MapPin size={15} />
              {t("Simien Mountains", "ሰሜን ተራሮች")}
            </span>
          </div>
          <TiletBorder height={16} />
        </div>
        <div className="auth-side" ref={panel}>
          <div className="auth-tools">
            <div
              className="auth-tabs"
              role="group"
              aria-label={t("Account access", "ወደ መለያ መግቢያ")}
              data-second={signup}
            >
              {[false, true].map((s) => (
                <button
                  key={String(s)}
                  aria-pressed={s === signup}
                  onClick={() => {
                    if (signup !== s || !form) {
                      signingUp(s);
                      changeStep("form");
                    }
                  }}
                >
                  {s ? register : login}
                </button>
              ))}
            </div>
            <button
              className="auth-lang"
              aria-label={t("Switch to Amharic", "ወደ እንግሊዝኛ ቀይር")}
              onClick={() => setLang(am ? "en" : "am")}
            >
              <Globe2 size={15} />
              {am ? "EN" : "አማ"}
            </button>
          </div>
          <TiletBorder height={8} />
          <form
            noValidate
            autoComplete="off"
            className="auth-content"
            onSubmit={submit}
            onInput={() => setError(null)}
            key={step + method + String(signup)}
          >
            {!form && step !== "done" && (
              <button
                className="auth-back"
                type="button"
                onClick={() => changeStep(reset ? "forgot" : "form")}
              >
                <ArrowLeft size={15} />
                {verify
                  ? t("Change number", "ቁጥር ቀይር")
                  : reset
                    ? t("Change email", "ኢሜይል ቀይር")
                    : action.done}
              </button>
            )}
            {step === "done" && <CheckCircle2 className="text-forest" size={38} />}
            <div className="auth-heading">
              <h2 aria-live="polite">{titles[step]}</h2>
              <p>
                {form
                  ? t("Demo only. Use made-up details.", "ለሙከራ ብቻ። የፈጠራ መረጃ ይጠቀሙ።")
                  : verify
                    ? t("Use any 6 digits for ", "ማንኛውንም 6 አሃዝ ለዚህ ቁጥር ያስገቡ፦ ") +
                      phoneNumber(prefix, number) +
                      t(". No SMS will be sent.", "። የጽሑፍ መልዕክት አይላክም።")
                    : step === "forgot"
                      ? t(
                          "Enter your demo email to start a simulated reset. No email will be sent.",
                          "ለሙከራ የሚጠቀሙበትን ኢሜይል ያስገቡ። መልዕክት አይላክም።",
                        )
                      : reset
                        ? t("Use any 6 digits for ", "ማንኛውንም 6 አሃዝ ለዚህ ኢሜይል ያስገቡ፦ ") +
                          email.trim() +
                          t(". Choose a made-up password.", "። የሙከራ የይለፍ ቃል ይምረጡ።")
                        : t(
                            "You can now try logging in again. Demo passwords are never saved.",
                            "አሁን እንደገና መግባት ይችላሉ። የሙከራ የይለፍ ቃሎች አይቀመጡም።",
                          )}
              </p>
            </div>
            {form && (
              <div
                role="group"
                aria-label={t("Sign-in method", "የመግቢያ ዘዴ")}
                className="auth-method"
                data-second={!phone}
              >
                {(["phone", "email"] as const).map((m) => (
                  <button
                    type="button"
                    key={m}
                    aria-pressed={m === method}
                    onClick={() => {
                      if (m !== method) {
                        setMethod(m);
                        changeStep("form");
                      }
                    }}
                  >
                    {m === "phone" ? (
                      <>
                        <Smartphone size={16} />
                        {t("Phone", "ስልክ")}
                      </>
                    ) : (
                      <>
                        <Mail size={16} />
                        {t("Email", "ኢሜይል")}
                      </>
                    )}
                  </button>
                ))}
              </div>
            )}
            {form && signup && (
              <>
                <RolePicker role={role} change={setRole} />
                <NameField optional value={name} change={setName} />
              </>
            )}
            {form && phone && (
              <div className="auth-field">
                <label htmlFor="demo-phone">{t("Phone number", "ስልክ ቁጥር")}</label>
                <div className="auth-input phone-box" dir="ltr">
                  <Phone size={17} />
                  <input
                    className="prefix"
                    type="tel"
                    maxLength={4}
                    aria-label={t("Country code", "የአገር መደወያ ቁጥር")}
                    value={prefix}
                    onChange={(e) => setPrefix(e.target.value.replace(/[^+0-9]/g, ""))}
                  />
                  <input
                    id="demo-phone"
                    autoComplete="off"
                    value={number}
                    onChange={(e) => setNumber(e.target.value)}
                    type="tel"
                    maxLength={24}
                    placeholder="91 234 5678"
                  />
                </div>
              </div>
            )}
            {((form && !phone) || step === "forgot") && (
              <label className="auth-field">
                <span>{t("Email address", "የኢሜይል አድራሻ")}</span>
                <span className="auth-input">
                  <Mail size={17} />
                  <input
                    autoComplete="off"
                    type="email"
                    maxLength={128}
                    value={email}
                    placeholder="guest@example.com"
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </span>
              </label>
            )}
            {(verify || reset) && <CodeInput code={code} setCode={setCode} />}
            {((form && !phone) || reset) && (
              <PasswordField value={password} change={setPassword} reset={reset} />
            )}
            {form && !phone && !signup && (
              <button type="button" className="auth-forgot" onClick={() => changeStep("forgot")}>
                {t("Forgot Password?", "የይለፍ ቃልዎን ረሱ?")}
              </button>
            )}
            {error && (
              <p className="auth-error" role="alert">
                {errors[error]}
              </p>
            )}
            <button type="submit" className="primary auth-submit">
              {action[step]}
              <ArrowRight size={17} />
            </button>
            {form && (
              <>
                <div className="social-weave">
                  <TiletBorder height={6} />
                  <span>{t("or", "ወይም")}</span>
                  <TiletBorder height={6} />
                </div>
                <div className="provider-actions">
                  {(["Google", "Apple"] as const).map((provider) => (
                    <button key={provider} type="button" onClick={() => complete(provider)}>
                      <ProviderIcon apple={provider === "Apple"} />
                      {t("Continue with " + provider, "በ" + provider + " ቀጥል")}
                    </button>
                  ))}
                </div>
                <div className="guest-actions">
                  <button type="button" onClick={() => visit("trips")}>
                    {t("My Bookings", "የያዝኳቸው ቦታዎች")}
                  </button>
                  <button type="button" onClick={() => visit("saved")}>
                    {t("Saved", "የተቀመጡ")}
                  </button>
                  <button type="button" onClick={() => visit("about")}>
                    {t("About Gojo", "ስለ ጎጆ")}
                  </button>
                </div>
              </>
            )}
          </form>
        </div>
      </div>
    </Modal>
  );
}
