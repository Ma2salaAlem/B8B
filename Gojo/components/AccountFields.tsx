import { Check, Eye, EyeOff, House, LockKeyhole, Luggage, UserRound } from "lucide-react";
import { useState } from "react";
import type { DemoProfile, Role } from "../lib/account";
import { useLocale } from "../lib/locale";
import { Modal } from "./Shared";

export function useAccountLabels() {
  const { t } = useLocale();
  function roleName(role: Role) {
    return role === "host" ? t("Host / Tour Operator", "አስተናጋጅ / አስጎብኚ") : t("Traveler / Guest", "እንግዳ");
  }
  function profileName(profile: DemoProfile) {
    return (
      profile.name ||
      (profile.role === "host" ? t("Demo Host", "የሙከራ አስተናጋጅ") : t("Demo Guest", "የሙከራ እንግዳ"))
    );
  }
  return { roleName, profileName };
}
type TextProps = { value: string; change: (value: string) => void };
export function NameField({ value, change, optional = false }: TextProps & { optional?: boolean }) {
  const { t } = useLocale();
  return (
    <label className="auth-field">
      <span>
        {t("Display name", "የሚታይ ስም")} {optional && <small>{t("(optional)", "(አማራጭ)")}</small>}
      </span>
      <span className="auth-input">
        <UserRound size={18} />
        <input
          autoComplete="off"
          maxLength={50}
          value={value}
          onChange={(e) => change(e.target.value)}
          placeholder={t("Your name", "ስምዎ")}
        />
      </span>
    </label>
  );
}
export function PasswordField({ value, change, reset = false }: TextProps & { reset?: boolean }) {
  const { t } = useLocale();
  const [shown, show] = useState(false);
  return (
    <div className="auth-field">
      <label htmlFor="demo-secret">
        {reset ? t("New demo password", "አዲስ የሙከራ የይለፍ ቃል") : t("Password", "የይለፍ ቃል")}
      </label>
      <div className="auth-input">
        <LockKeyhole size={17} />
        <input
          id="demo-secret"
          autoComplete="new-password"
          type={shown ? "text" : "password"}
          value={value}
          onChange={(e) => change(e.target.value)}
          placeholder={t("6 or more characters", "ቢያንስ 6 ፊደላት")}
          maxLength={128}
        />
        <button
          className="show-secret"
          onClick={() => show(!shown)}
          type="button"
          aria-label={shown ? t("Hide password", "የይለፍ ቃል ደብቅ") : t("Show password", "የይለፍ ቃል አሳይ")}
        >
          {shown ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  );
}
export function RolePicker({ role, change }: { role: Role; change: (v: Role) => void }) {
  const { t } = useLocale();
  const { roleName } = useAccountLabels();
  return (
    <fieldset className="auth-role">
      <legend>{t("Account type", "የመለያ ዓይነት")}</legend>
      <div>
        {(["traveler", "host"] as const).map((option) => {
          const Icon = option === "traveler" ? Luggage : House;
          return (
            <label key={option}>
              <input
                type="radio"
                name="role"
                value={option}
                checked={role === option}
                onChange={() => change(option)}
              />
              <Icon size={19} />
              <span>{roleName(option)}</span>
              <i>{role === option && <Check size={11} strokeWidth={3} />}</i>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
export function ProfileSettings({
  profile,
  save,
  close,
}: {
  profile: DemoProfile;
  save: (profile: DemoProfile) => void;
  close: () => void;
}) {
  const { t } = useLocale();
  const { profileName } = useAccountLabels();
  const [name, edit] = useState(profileName(profile));
  const [role, choose] = useState(profile.role);
  const method =
    profile.method === "phone"
      ? t("Phone", "ስልክ")
      : profile.method === "email"
        ? t("Email", "ኢሜይል")
        : profile.method;
  return (
    <Modal title={t("Profile Settings", "የግል መረጃ ቅንብሮች")} close={close}>
      <form
        className="profile-editor"
        onSubmit={(e) => {
          e.preventDefault();
          if (name.trim()) save({ ...profile, name: name.trim(), role });
        }}
      >
        <p className="hint">
          {t("Demo account", "የሙከራ መለያ")} · {method}
        </p>
        <NameField value={name} change={edit} />
        <RolePicker role={role} change={choose} />
        <p className="hint">
          {t("Your demo profile is saved only in this browser.", "የሙከራ መረጃዎ በዚህ አሳሽ ውስጥ ብቻ ይቀመጣል።")}
        </p>
        <button className="primary" disabled={!name.trim()}>
          {t("Save changes", "ለውጦቹን አስቀምጥ")}
        </button>
      </form>
    </Modal>
  );
}
