"use client";

import { useEffect, useState, useRef } from "react";
import {
  ArrowDownUp,
  Map as MapIcon,
  List,
  ChevronDown,
  ChevronRight,
  Heart,
  SearchX,
  BriefcaseBusiness,
  X,
} from "lucide-react";
import { LocaleProvider, useLocale, useStored } from "../lib/locale";
import {
  quote,
  nights,
  emptySearch,
  matches,
  noFilters,
  type Criteria,
  type Trip,
} from "../lib/booking";
import { areas, destinations, photo, stays, type Stay } from "../lib/stays";
import Navigation, { type Page } from "./Navigation";
import Hero from "./Hero";
import SearchBar from "./SearchBar";
import CategoryBar from "./CategoryBar";
import PropertyGrid from "./PropertyGrid";
import ListingDraft, { QuickFilters } from "./StayTools";
import { readStage, type GuestStage, type Inbox, type Selection, type Party } from "../lib/guest";
import Atlas, { Districts } from "./Atlas";
import Guest, { refund } from "./Guest";
import { Mail } from "./Mail";
import { TiletBorder, TiletField } from "./TiletBorder";
import { Modal } from "./Shared";

import { Events, Tours } from "./Discover";
import ActivityBooking from "./ActivityBooking";
import { travelPhoto, type LocalEvent, type Tour } from "../lib/experiences";
import { experiences } from "../lib/packages";

function Marketplace() {
  const { t, label, money, date, guestLabel } = useLocale();
  const [page, setPage] = useState<Page>("explore");
  const [activity, join] = useState<Tour | LocalEvent | null>(null);
  const [hiking, pickHiking] = useState(false);
  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash.slice(1);
      const [section, stayId, stage, ref = ""] = hash.split("/");
      join(null);
      askCancel(null);
      if (section === "stay" && stays.some((s) => s.id === +stayId)) {
        select({ id: +stayId, stage: readStage(stage), ref });
        setPage(history.state?.page || "explore");
        window.scrollTo(0, 0);
        return;
      }
      pickHiking(hash === "hiking");
      setPage(
        hash === "hiking"
          ? "events"
          : hash === "tours" ||
              hash === "events" ||
              hash === "saved" ||
              hash === "trips" ||
              hash === "messages"
            ? hash
            : "explore",
      );
      select(null);
      if (history.state?.y) requestAnimationFrame(() => window.scrollTo(0, history.state.y));
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const [saved, setSaved] = useStored<number[]>("saved", []);
  const [trips, setTrips] = useStored<Trip[]>("trips", []);
  const [selected, select] = useState<Selection | null>(null);
  const [map, setMap] = useState(false),
    [hover, focus] = useState(0);
  const [threads, setThreads] = useStored<Inbox>("inbox", {});
  const [dates, setDates] = useState<Party | null>(null);
  function jump(stay: Stay, stage: GuestStage = "detail", ref = "", replace = false) {
    if (!selected || selected.id !== stay.id) setDates(null);
    if (!replace) history.replaceState({ y: window.scrollY, inside: !!history.state?.inside, page }, "");
    const path = "#stay/" + stay.id + "/" + stage + (ref ? "/" + ref : "");
    history[replace ? "replaceState" : "pushState"]({ page, inside: true }, "", path);
    select({ id: stay.id, stage, ref });
    window.scrollTo(0, 0);
  }
  function visit(s: Stay) {
    jump(s);
  }
  const active = stays.find((s) => s.id === selected?.id);
  const pickArea = (where: string) => submit({ ...query, where }, map);
  function back() {
    if (history.state?.inside) history.back();
    else go("explore");
  }
  const inbox = { threads, setThreads, trips, jump, go };

  const [cancel, askCancel] = useState<Trip | null>(null);
  const [query, search] = useState(emptySearch);
  const [filters, refine] = useState(noFilters);
  const [sort, order] = useState("featured");
  const anchor = useRef<HTMLDivElement>(null);
  function save(id: number) {
    setSaved((prev) => (prev.includes(id) ? prev.filter((n) => n !== id) : [...prev, id]));
  }
  function reset() {
    search(emptySearch);
    setMap(false);
    focus(0);
    refine(noFilters);
    order("featured");
  }
  function go(next: Page) {
    if (next === "explore" && page === "explore") reset();
    select(null);
    join(null);
    pickHiking(false);
    setPage(next);
    const hash = next === "explore" ? "#stays" : "#" + next;
    if (location.hash !== hash) history.pushState(null, "", hash);
    window.scrollTo({ top: 0 });
  }
  function submit(criteria: Criteria, keepMap = false) {
    search(criteria);
    focus(0);
    setMap(keepMap || (!!criteria.where && window.innerWidth > 720));
    requestAnimationFrame(() =>
      anchor.current?.scrollIntoView({
        block: "start",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      }),
    );
  }

  const explore = page === "explore",
    wish = page === "saved";
  const results = stays.filter((s) =>
    explore ? matches(s, query, filters, trips) : saved.includes(s.id),
  );
  const price = (s: Stay) => (explore && nights(query) ? quote(s, query).total : s.price);
  if (sort === "low") results.sort((a, b) => price(a) - price(b));
  if (sort === "high") results.sort((a, b) => price(b) - price(a));
  if (sort === "rating") results.sort((a, b) => b.rating - a.rating);
  const where = [...destinations, ...areas].find((p) => p.includes(query.where));
  const params = [
    where ? label(where) : query.where,
    query.start && date(query.start) + " – " + date(query.end),
    query.guests ? guestLabel(query.guests) : "",
  ].filter(Boolean);
  const limited = Boolean(
    params.length ||
    query.type ||
    filters.minimum ||
    filters.maximum !== noFilters.maximum ||
    filters.amenities.length ||
    filters.beds ||
    filters.rooms ||
    filters.baths ||
    filters.privacy ||
    filters.instant,
  );
  const heading = wish
    ? t("Saved stays", "የተቀመጡ ማረፊያዎች")
    : !explore
      ? t("My Bookings", "የያዝኳቸው ቦታዎች")
      : limited
        ? t(results.length + " " + (results.length === 1 ? "stay" : "stays"), results.length + " ማረፊያዎች")
        : t("Featured stays", "ተመራጭ ማረፊያዎች");

  return (
    <>
      <Navigation page={selected?.stage === "chat" ? "messages" : page} go={go} />
      <main>
        {active && selected ? (
          <Guest
            key={active.id + "-" + selected.stage}
            stay={active}
            stage={selected.stage}
            reference={selected.ref}
            q={dates || (explore ? query : emptySearch)}
            setDates={setDates}
            saved={saved.includes(active.id)}
            save={() => save(active.id)}
            back={back}
            {...inbox}
            book={(trip) => setTrips((prev) => [trip, ...prev])}
            cancel={askCancel}
          />
        ) : page === "messages" ? (
          <Mail {...inbox} />
        ) : page === "events" ? (
          <Events
            join={join}
            hiking={hiking}
            pickHiking={(val) => {
              pickHiking(val);
              history.replaceState(null, "", val ? "#hiking" : "#events");
            }}
          />
        ) : page === "tours" ? (
          <Tours join={join} checkout={!!activity} />
        ) : (
          <>
            {explore && (
              <Hero onVisit={visit}>
                <SearchBar value={query} submit={submit} />
              </Hero>
            )}
            <div
              className={"wrap listing-section" + (explore ? (map ? " g-mapped" : "") : " collection")}
              ref={anchor}
            >
              {explore && (
                <CategoryBar
                  type={query.type}
                  pick={(type) => search({ ...query, type })}
                  filters={filters}
                  setFilters={refine}
                />
              )}
              <div className="results-head g-head">
                <h2 aria-live="polite">{heading}</h2>
                {explore && <Districts query={query} pick={pickArea} />}
                {page !== "trips" && results.length > 0 && (
                  <label className="sorting">
                    <ArrowDownUp size={15} />
                    <select
                      value={sort}
                      onChange={(e) => order(e.target.value)}
                      aria-label={t("Sort stays", "ማረፊያዎችን ደርድር")}
                    >
                      <option value="featured">{t("Recommended", "የሚመከሩ")}</option>
                      <option value="low">{t("Lowest price", "ዝቅተኛ ዋጋ")}</option>
                      <option value="high">{t("Highest price", "ከፍተኛ ዋጋ")}</option>
                      <option value="rating">{t("Top rated", "ከፍተኛ ደረጃ")}</option>
                    </select>
                    <ChevronDown size={14} />
                  </label>
                )}
                {explore && !!results.length && (
                  <button
                    className="g-pill g-show"
                    aria-pressed={map}
                    onClick={() => {
                      setMap(!map);
                      focus(0);
                      requestAnimationFrame(() =>
                        anchor.current?.scrollIntoView({ block: "start", behavior: "smooth" }),
                      );
                    }}
                  >
                    {map ? <List size={17} /> : <MapIcon size={17} />}
                    {map ? t("List", "ዝርዝር") : t("Map", "ካርታ")}
                  </button>
                )}
              </div>
              {explore && [...areas, destinations[0]].some((a) => a.includes(query.where)) && (
                <div className="g-rail">
                  {[destinations[0], ...areas].map((a, i) => (
                    <button
                      className="g-pill"
                      key={a[0]}
                      aria-pressed={a.includes(query.where)}
                      onClick={() => pickArea(a[0])}
                    >
                      {i ? label(a) : t("All Addis", "መላ አዲስ አበባ")}
                    </button>
                  ))}
                </div>
              )}
              {explore && query.where && <QuickFilters filters={filters} set={refine} />}
              {explore && limited && (
                <div className="flex items-center flex-wrap text-muted mb-5 gap-3 text-sm">
                  {params.join(" · ")}{" "}
                  {nights(query) > 0 && t(" · Totals include fees and VAT", " · ክፍያዎችንና ተ.እ.ታን ያካትታል")}
                  <button className="text-link flex items-center gap-1" onClick={reset}>
                    <X size={15} />
                    {t("Clear all", "ሁሉንም አጽዳ")}
                  </button>
                </div>
              )}
              {page === "trips" ? (
                <div className="space-y-4">
                  {trips.map((trip) => {
                    const item = experiences.find((e) => e.id === trip.activity);
                    if (item) {
                      const operator = "operator" in item;
                      return (
                        <article key={trip.id} className="trip">
                          <img src={travelPhoto(item.photo)} alt="" />
                          <div className="flex-1 space-y-1">
                            <p className="verified">
                              {operator
                                ? t("Tour", "ጉዞ")
                                : item.trail
                                  ? t("Hiking", "የእግር ጉዞ")
                                  : t("Event", "ሁነት")}{" "}
                              · {t("Demo booking", "የሙከራ ቦታ ማስያዝ")} · {trip.id}
                            </p>
                            <h3 className="font-bold text-lg">{label(item.title)}</h3>
                            <p>
                              {date(trip.start, true)}
                              {trip.end !== trip.start && " – " + date(trip.end, true)} ·{" "}
                              {guestLabel(trip.guests)}
                            </p>
                            <p className="text-muted">
                              {money(trip.total, true)} · {trip.method}
                            </p>
                          </div>
                          <button className="text-link" onClick={() => askCancel(trip)}>
                            {t("Cancel trip", "ጉዞ ሰርዝ")}
                          </button>
                        </article>
                      );
                    }
                    const home = stays.find((s) => s.id === trip.stay);
                    if (!home) return null;
                    return (
                      <article key={trip.id} className="trip">
                        <button onClick={() => jump(home, "trip", trip.id)}>
                          <img src={photo(home.id)} alt={label(home.title)} />
                        </button>
                        <div className="flex-1 space-y-1">
                          <p className="verified">
                            {t("Demo booking", "የሙከራ ቦታ ማስያዝ")} · {trip.id}
                          </p>
                          <h3 className="font-bold text-lg">{label(home.title)}</h3>
                          <p>
                            {date(trip.start, true)} – {date(trip.end, true)} · {guestLabel(trip.guests)}
                          </p>
                          <p className="text-muted">
                            {money(trip.total, true)} · {trip.method}
                          </p>
                        </div>
                        <div className="g-flex g-wrap">
                          <button className="text-link" onClick={() => jump(home, "chat", trip.id)}>
                            {t("Message", "መልዕክት")}
                          </button>
                          <button className="primary" onClick={() => jump(home, "trip", trip.id)}>
                            {t("View trip", "ጉዞ ይመልከቱ")}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className={explore && map && results.length ? "g-split" : ""}>
                  <PropertyGrid
                    results={results}
                    saved={saved}
                    save={save}
                    visit={visit}
                    focus={focus}
                    dates={explore ? query : emptySearch}
                  />
                  {explore && map && !!results.length && (
                    <aside className="g-holder">
                      <Atlas
                        key={query.where}
                        items={results}
                        hover={hover}
                        dates={query}
                        pick={pickArea}
                        visit={visit}
                      />
                    </aside>
                  )}
                </div>
              )}
              {(page === "trips" ? !trips.length : !results.length) && (
                <section className="empty">
                  {wish ? <Heart /> : explore ? <SearchX /> : <BriefcaseBusiness />}
                  <h3>
                    {wish
                      ? t("No saved stays yet", "የተቀመጡ ማረፊያዎች የሉም")
                      : explore
                        ? t("No stays match this search", "ከፍለጋዎ ጋር የሚዛመድ ማረፊያ የለም")
                        : t("No trips yet", "ገና ጉዞ የለም")}
                  </h3>
                  <p>
                    {wish
                      ? t("Tap the heart on a stay to save it here.", "ለማስቀመጥ በማረፊያው ላይ ያለውን ልብ ይጫኑ።")
                      : explore
                        ? t(
                            "Try different dates, fewer filters or another destination.",
                            "ሌሎች ቀናትን ወይም ሌላ መዳረሻ ይሞክሩ።",
                          )
                        : t("Your demo bookings will appear here.", "ለሙከራ ያስያዟቸው ቦታዎች እዚህ ይታያሉ።")}
                  </p>
                  <button
                    className="primary"
                    onClick={() => {
                      reset();
                      go("explore");
                    }}
                  >
                    {t("Explore all stays", "ሁሉንም ማረፊያዎች ያስሱ")}
                    <ChevronRight size={17} />
                  </button>
                </section>
              )}
            </div>
          </>
        )}
      </main>
      <footer>
        <TiletField />
        <TiletBorder height={18} />
        <div className="wrap">
          <b>© {t("Gojo", "ጎጆ")}</b>
          <ListingDraft />
        </div>
      </footer>
      {activity && (
        <ActivityBooking
          item={activity}
          trips={trips}
          book={(trip) => setTrips((prev) => [trip, ...prev])}
          close={() => join(null)}
          back={page === "tours" ? () => join(null) : undefined}
          showTrips={() => go("trips")}
        />
      )}
      {cancel && (
        <Modal title={t("Cancel this demo trip?", "ይህን የሙከራ ጉዞ ይሰርዙ?")} close={() => askCancel(null)}>
          <p className="p-6">
            {date(cancel.start, true)}
            {cancel.start !== cancel.end && " – " + date(cancel.end, true)} · {cancel.id}
          </p>
          {cancel.stay && (
            <p className="g-refund">
              {t("Sample refund", "የሙከራ ተመላሽ")} · <b>{money(refund(cancel), true)}</b>
            </p>
          )}
          <div className="panel-foot">
            <button className="text-link" onClick={() => askCancel(null)}>
              {t("Keep trip", "ጉዞው ይቆይ")}
            </button>
            <button
              className="primary"
              onClick={() => {
                setTrips(trips.filter((b) => b.id !== cancel.id));
                if (selected) go("trips");
                askCancel(null);
              }}
            >
              {t("Cancel trip", "ጉዞ ሰርዝ")}
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
export default function Gojo() {
  return (
    <LocaleProvider>
      <Marketplace />
    </LocaleProvider>
  );
}
