import type { Message, MailProps } from "../lib/guest";
import type { Stay, Label } from "../lib/stays";
import { useState, useEffect, useRef } from "react";
import { MessageCircle, ArrowLeft, ChevronRight, Send, CheckCheck } from "lucide-react";
import { useLocale } from "../lib/locale";
import { photo, stays } from "../lib/stays";
import { TiletBorder } from "./TiletBorder";
const answer: Label[] = [
  [
    "Thanks for letting me know! Check-in starts at 2 PM. Message me when you’re close and I’ll meet you at the gate.",
    "ስላሳወቁኝ አመሰግናለሁ! መግቢያ ከቀኑ 8 ሰዓት ይጀምራል። ሲደርሱ ይጻፉልኝ፣ በሩ ላይ እጠብቅዎታለሁ።",
  ],
  [
    "You’re welcome to leave your bags with me from noon. Your room will be ready by 2 PM.",
    "ከቀኑ 6 ሰዓት ጀምሮ ሻንጣዎን ማስቀመጥ ይችላሉ። ክፍሉ በ8 ሰዓት ዝግጁ ይሆናል።",
  ],
  [
    "I can arrange an airport pickup. Let me know your arrival time once you book.",
    "ከአየር ማረፊያ መቀበል ይቻላል። ቦታ ሲያስይዙ የመድረሻዎን ሰዓት ይንገሩኝ።",
  ],
  [
    "We don’t offer airport pickup, but I can help with directions.",
    "ከአየር ማረፊያ የመቀበል አገልግሎት የለንም። መንገዱን ግን ልጠቁምዎ እችላለሁ።",
  ],
  [
    "Look for the green gate beside the café. The house number and meeting point are in your booking.",
    "ከካፌው ጎን ያለውን አረንጓዴ በር ይፈልጉ። የቤት ቁጥርና መገናኛ ቦታ በቦታ ማስያዣዎ ላይ አለ።",
  ],
  [
    "You’ll find the address and directions in your trip once you book.",
    "ቦታ ሲያስይዙ አድራሻውንና መንገዱን በጉዞዎ ውስጥ ያገኛሉ።",
  ],
  [
    "Yes, Wi-Fi is included. I’ll have the password ready at check-in.",
    "አዎ፣ ዋይፋይ አለ። ሲገቡ የይለፍ ቃሉን እሰጥዎታለሁ።",
  ],
  ["There’s no Wi-Fi at this home.", "በዚህ ቤት ዋይፋይ የለም።"],
  [
    "Check-out is by 11 AM. You can leave the keys with me.",
    "መውጫ ከጠዋቱ 5 ሰዓት በፊት ነው። ቁልፉን ለእኔ መስጠት ይችላሉ።",
  ],
  [
    "Thanks for getting in touch! I can help with your arrival, luggage, directions or Wi-Fi.",
    "ስለጻፉልኝ አመሰግናለሁ! ስለ መግቢያ፣ ሻንጣ፣ አድራሻ ወይም ዋይፋይ ይጠይቁኝ።",
  ],
];
function respond(text: string, s: Stay, b: boolean) {
  if (/bag|luggage|early|ሻንጣ|ቀደም/i.test(text)) return 1;
  if (/airport|pickup|አየር/i.test(text)) return s.perks.includes("airport") ? 2 : 3;
  if (/directions?|location|where|address|get there|አድራሻ|መንገድ|እንዴት/i.test(text)) return b ? 4 : 5;
  if (/wi.?fi|internet|ዋይፋይ/i.test(text)) return s.perks.includes("wifi") ? 6 : 7;
  if (/check.?out|መውጫ/i.test(text)) return 8;
  if (/arriv|time|check.?in|pm|ሰዓት|መግቢያ|እደርሳለሁ/i.test(text)) return 0;
  return 9;
}
export function Mail({ stay: s, threads, setThreads, trips, jump, back, go, reference }: MailProps) {
  const { t, label, date } = useLocale(),
    [draft, type] = useState(""),
    ref = useRef<HTMLDivElement>(null);
  const rows = s ? threads[s.id] || [] : [],
    b =
      trips.find((r) => r.id === reference && r.stay === s?.id) ||
      trips.find((r) => r.stay === s?.id && s);
  const ids = [
    ...new Set([
      ...Object.keys(threads)
        .map(Number)
        .sort((a, b) => (threads[b].at(-1)?.at ?? 0) - (threads[a].at(-1)?.at ?? 0)),
      ...trips.map((b) => b.stay).filter((id): id is number => id !== undefined),
    ]),
  ];
  useEffect(() => {
    if (ref.current) ref.current.scrollTop = ref.current.scrollHeight;
  }, [rows.length]);
  const text = (m: Message) => (m.mine ? m.text : label(answer[m.response]));
  if (!s)
    return (
      <section className="wrap g-page g-inbox">
        <h2>{t("Messages", "መልዕክቶች")}</h2>
        {!ids.length ? (
          <div className="empty">
            <MessageCircle />
            <h3>{t("Start a conversation", "ውይይት ይጀምሩ")}</h3>
            <p>
              {t("Choose a stay and message the host about your trip.", "ማረፊያ መርጠው ስለ ጉዞዎ ለአስተናጋጁ ይጻፉ።")}
            </p>
            <button className="primary" onClick={() => go("explore")}>
              {t("Explore stays", "ማረፊያዎችን ያስሱ")}
            </button>
          </div>
        ) : (
          ids.map((id) => {
            const h = stays.find((x) => x.id === id),
              last = threads[id]?.at(-1);
            if (!h) return null;
            return (
              <button className="g-convo" key={id} onClick={() => jump(h, "chat")}>
                <img src={photo(id)} alt="" />
                <div>
                  <b>
                    {label(h.host)} · {label(h.title)}
                  </b>
                  <p>
                    {last
                      ? text(last)
                      : t(
                          "Booking confirmed. Arrange your arrival time.",
                          "ቦታ መያዙ ተረጋግጧል። የመድረሻ ሰዓት ይስማሙ።",
                        )}
                  </p>
                </div>
                <ChevronRight size={18} />
              </button>
            );
          })
        )}
      </section>
    );
  function send(v: string) {
    if (!s) return;
    const val = v.trim(),
      at = Date.now();
    if (!val) return;
    setThreads({
      ...threads,
      [s.id]: [
        ...rows,
        { text: val, at, mine: true },
        { at, mine: false, response: respond(val, s, !!b) },
      ],
    });
    type("");
  }
  return (
    <section className="wrap g-page g-message">
      <div className="g-between">
        <button className="g-back" onClick={back}>
          <ArrowLeft size={18} />
          {t("Back", "ተመለስ")}
        </button>
        <button className="text-link" onClick={() => go("messages")}>
          {t("All messages", "ሁሉም መልዕክቶች")}
        </button>
      </div>
      <div className="g-chat g-box">
        <TiletBorder height={8} />
        <div className="g-chatHead g-flex">
          <img src={photo(s.id)} alt="" />
          <div>
            <b>
              {label(s.host)} · {label(s.title)}
            </b>
            <small>{b ? date(b.start) + " – " + date(b.end) : label(s.area)}</small>
          </div>
          <button className="text-link" onClick={() => (b ? jump(s, "trip", b.id) : jump(s))}>
            {b ? t("View trip", "ጉዞ ይመልከቱ") : t("View stay", "ማረፊያ ይመልከቱ")}
          </button>
        </div>
        <div className="g-log" ref={ref} role="log">
          <small>{t("Simulated conversation · Only on this device", "የሙከራ ውይይት · በዚህ መሣሪያ ብቻ")}</small>
          <div className="g-msg">
            {t("Hi, I’m " + s.host[0] + "! ", "ሰላም፣ " + s.host[1] + " ነኝ! ")}
            {b
              ? t(
                  "Thanks for booking. What time do you expect to arrive?",
                  "ቦታ ስላስያዙ አመሰግናለሁ። ስንት ሰዓት ይደርሳሉ?",
                )
              : t("What would you like to know about my home?", "ስለ ቤቴ ምን ማወቅ ይፈልጋሉ?")}
          </div>
          {rows.map((m, i) => (
            <div className={"g-msg " + (m.mine ? "mine" : "")} key={i}>
              {text(m)}
              <small>
                {new Date(m.at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                {m.mine && <CheckCheck size={14} />}
              </small>
            </div>
          ))}
        </div>
        <div className="g-rail">
          {[
            b
              ? t("I’ll arrive at 3 PM.", "ከቀኑ 9 ሰዓት እደርሳለሁ።")
              : t("What time is check-in?", "መግቢያ ስንት ሰዓት ነው?"),
            t("Can I leave my bags early?", "ሻንጣዬን ቀደም ብዬ ላስቀምጥ?"),
            t("Airport pickup?", "ከአየር ማረፊያ ትቀበላላችሁ?"),
            t("How do I get there?", "እንዴት እመጣለሁ?"),
          ].map((a) => (
            <button key={a} className="g-pill" onClick={() => send(a)}>
              {a}
            </button>
          ))}
        </div>
        <form
          className="g-flex"
          onSubmit={(e) => {
            e.preventDefault();
            send(draft);
          }}
        >
          <input
            value={draft}
            maxLength={900}
            onChange={(e) => type(e.target.value)}
            placeholder={t("Message ", "መልዕክት ለ") + label(s.host) + "…"}
          />
          <button className="primary" aria-label={t("Send message", "ላክ")} disabled={!draft.trim()}>
            <Send size={18} />
          </button>
        </form>
      </div>
    </section>
  );
}
