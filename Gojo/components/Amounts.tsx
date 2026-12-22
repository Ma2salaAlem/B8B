import type { Dates, Trip } from "../lib/booking";
import type { Stay } from "../lib/stays";
import { useLocale } from "../lib/locale";
import { rate, quote, nights, receiptFor } from "../lib/booking";
export function Other({ amount }: { amount: number }) {
  const { usd, t } = useLocale();
  return (
    <span className="g-alt">
      ≈{" "}
      {usd
        ? amount.toLocaleString("en-US") + t(" ETB", " ብር")
        : "$" +
          (amount / rate).toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
    </span>
  );
}
export function Price({ stay, dates }: { stay: Stay; dates?: Dates }) {
  const { money, t } = useLocale(),
    total = dates && nights(dates),
    amount = dates && total ? quote(stay, dates).total : stay.price;
  return (
    <span className="price g-price">
      <b>{money(amount, true)}</b> {total ? t("total", "ጠቅላላ") : t("/ night", "/ ሌሊት")}{" "}
      <Other amount={amount} />
    </span>
  );
}
export function Bill({ stay, dates, receipt }: { stay: Stay; dates: Dates; receipt?: Trip }) {
  const { money, t } = useLocale(),
    { room, fee, vat, total, count, cleaning } = receipt
      ? receiptFor(stay, receipt)
      : quote(stay, dates);
  return (
    <div className="g-bill">
      {(
        [
          [
            money(room / count, true) + " × " + count + t(count === 1 ? " night" : " nights", " ሌሊት"),
            room,
          ],
          [t("Cleaning", "የጽዳት ክፍያ"), cleaning],
          [t("Service fee", "የአገልግሎት ክፍያ"), fee],
          [t("VAT on nightly rate (15%)", "የሌሊት ዋጋ ተ.እ.ታ (15%)"), vat],
        ] as [string, number][]
      ).map(([title, n]) =>
        n > 0 ? (
          <div className="g-between" key={title}>
            <span>{title}</span>
            {money(n, true)}
          </div>
        ) : null,
      )}
      <div className="g-between g-total">
        <b>{t("Total", "ጠቅላላ")}</b>
        <b>{money(total, true)}</b>
      </div>
      <div className="g-between">
        <small>{t("Pay in birr", "ክፍያ በብር")}</small>
        <Other amount={total} />
      </div>
    </div>
  );
}
