import {
  ArrowRight,
  Banknote,
  Check,
  CircleCheck,
  CreditCard,
  Landmark,
  Smartphone,
} from "lucide-react";
import type { ReactNode } from "react";
import { useLocale } from "../lib/locale";
export const methods = [
  { name: "Telebirr", icon: Smartphone },
  { name: "CBE Birr", icon: Landmark },
  { name: "Chapa", icon: Banknote },
  { name: "Visa / Mastercard", icon: CreditCard },
];

export function PaymentMethods({
  method,
  payWith,
}: {
  method: string;
  payWith: (name: string) => void;
}) {
  const { t } = useLocale();
  return (
    <fieldset className="payments">
      <legend>{t("Payment method", "የክፍያ ዘዴ")}</legend>
      {methods.map(({ name, icon: Icon }) => (
        <label key={name}>
          <input
            type="radio"
            name="payment"
            value={name}
            checked={method === name}
            onChange={() => payWith(name)}
          />
          <Icon size={19} />
          {name}
          {method === name && <Check size={17} className="ml-auto" />}
        </label>
      ))}
    </fieldset>
  );
}
export function Receipt({
  title,
  recap,
  total,
  method,
  reference,
  showTrips,
}: {
  title: string;
  recap: ReactNode;
  total: number;
  method: string;
  reference: string;
  showTrips: () => void;
}) {
  const { t, money } = useLocale();
  return (
    <div className="confirmation">
      <CircleCheck strokeWidth={1.5} size={56} />
      <h2>{t("Demo booking confirmed", "የሙከራ ቦታ ማስያዝ ተረጋግጧል")}</h2>
      <strong>{title}</strong>
      {recap}
      <p>
        {money(total, true)} · {method}
      </p>
      <p className="hint">{reference}</p>
      <p>
        {t(
          "This trip is saved in this browser. No money was taken and no reservation was sent.",
          "ጉዞው በዚህ አሳሽ ተቀምጧል። ክፍያ አልተፈጸመም፤ እውነተኛ ቦታም አልተያዘም።",
        )}
      </p>
      <button className="primary w-full" onClick={showTrips}>
        {t("View my trips", "ጉዞዎቼን አሳይ")}
        <ArrowRight size={18} />
      </button>
    </div>
  );
}
