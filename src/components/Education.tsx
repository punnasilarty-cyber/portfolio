import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { LearningRoute } from "@/components/LearningRoute";
import { SchoolScene } from "@/components/SchoolScene";
import { useLang } from "@/i18n";
import { useSite } from "@/site-store";
import { englishPeriod } from "@/translations";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const VIEWS = [
  { id: "route", label: "เส้นทางการเรียนรู้", note: "สรุปจากข้อมูลการศึกษาและผลงานในเว็บนี้" },
  { id: "model", label: "โมเดลโรงเรียน", note: "ผังจำลองจากแผนผังโรงเรียน ภาพมุมสูง และภาพถ่ายดาวเทียม ย่อส่วนและมีบางจุดเป็นการประมาณ" },
] as const;

/** false hides the school models for now; set true to bring the tab back */
const SCHOOL_MODELS: boolean = false;

/** where the schooling happened: the learning route or school models, then a card per stage (see motion.ts) */
export function Education() {
  const { education } = useSite();
  // one scene per school, in the order first reached
  const schools = education.filter((stop, i) => education.findIndex((other) => other.school === stop.school) === i);

  const { english, t } = useLang();
  // closed to begin with, so the whole schooling is seen at once
  const [view, setView] = useState<(typeof VIEWS)[number]["id"] | null>(null);
  const box = useRef<HTMLDivElement>(null);
  // the card the journey is at stands out from the others
  const [reading, setReading] = useState(0);
  // the animations are rebuilt for the view now showing, which also measures its new height
  useEffect(() => {
    window.dispatchEvent(new Event("view-change"));
  }, [view, education]);

  // the school models: each builds itself when its turn comes (globals.css). On wide screens one stays in view and
  // changes with the card being read; on narrow ones they are stacked and build as they scroll into sight
  useEffect(() => {
    if (view !== "model" || document.querySelector<HTMLInputElement>("#calm")?.checked) return;
    const edu = box.current!;
    const stage = edu.querySelector<HTMLElement>(".edu-stage")!;
    const scenes = Array.from(stage.querySelectorAll<HTMLElement>(".edu-scene"));
    if (!matchMedia("(min-width: 900px)").matches) {
      const seen = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-on")), { threshold: 0.2 });
      scenes.forEach((scene) => seen.observe(scene));
      return () => {
        seen.disconnect();
        scenes.forEach((scene) => scene.classList.remove("is-on"));
      };
    }
    stage.classList.add("edu-live");
    const cards = Array.from(edu.querySelectorAll<HTMLElement>(".edu-stop"));
    let frame = 0;
    const read = () => {
      frame = 0;
      // the last card whose top has passed the reading line, or the first
      const card = cards.findLast((each) => each.getBoundingClientRect().top < window.innerHeight * 0.6) ?? cards[0];
      scenes.forEach((scene) => scene.classList.toggle("is-on", scene.dataset.school === card?.dataset.school));
    };
    const moved = () => {
      frame ||= requestAnimationFrame(read);
    };
    // after the cards have slid to their places
    const first = setTimeout(read, 620);
    window.addEventListener("scroll", moved, { passive: true });
    return () => {
      clearTimeout(first);
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", moved);
      stage.classList.remove("edu-live");
      scenes.forEach((scene) => scene.classList.remove("is-on"));
    };
  }, [view, education]);

  /** opens a panel, swaps it, or closes it; the cards slide from where they were to where they belong */
  function toggle(id: (typeof VIEWS)[number]["id"]) {
    const edu = box.current!;
    const cards = Array.from(edu.querySelectorAll<HTMLElement>(".edu-stop"));
    const before = cards.map((card) => card.getBoundingClientRect());
    const opening = view !== id;
    flushSync(() => setView(opening ? id : null));
    // pressed from further down, the new layout starts again under the menu bar instead of half off the screen
    if (edu.getBoundingClientRect().top < 96) edu.scrollIntoView({ block: "start", behavior: "instant" });
    if (document.querySelector<HTMLInputElement>("#calm")?.checked) return;
    const timing = { duration: 600, easing: "cubic-bezier(0.3, 0.9, 0.25, 1)" };
    const slides = cards.map((card, i) => {
      const now = card.getBoundingClientRect();
      // from its old place and size: one scale for both directions, so the words are never squashed
      const from = { translate: `${before[i].x - now.x}px ${before[i].y - now.y}px`, scale: String(before[i].width / now.width), transformOrigin: "0 0" };
      return card.animate([from, { translate: "0px 0px", scale: "1", transformOrigin: "0 0" }], timing);
    });
    if (opening) edu.querySelector(id === "route" ? ".edu-route-view" : ".edu-stage")?.animate([{ opacity: 0, translate: "-3rem 0" }, { opacity: 1, translate: "0 0" }], timing);
    // the learning route picked its year while the cards were still on their way; have it look again
    void Promise.allSettled(slides.map((slide) => slide.finished)).then(() => window.dispatchEvent(new Event("scroll")));
  }

  return (
    <div ref={box} className={["edu", view && "is-open", view === "route" && "edu--route"].filter(Boolean).join(" ")}>
      <figure className="edu-stage-wrap">
        <div role="group" aria-label={t("เลือกมุมมอง")} className="edu-tabs">
          {VIEWS.filter(({ id }) => SCHOOL_MODELS || id !== "model").map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={view === id} aria-expanded={view === id} onClick={() => toggle(id)}>
              {t(label)}
              <span aria-hidden="true">{view === id ? "✕" : "＋"}</span>
            </button>
          ))}
        </div>
        <div className="edu-stage" hidden={view !== "model"}>
          {schools.map((stop) => (
            <div key={stop.school} className="edu-scene" data-school={stop.school}>
              <SchoolScene
                school={stop.school}
                logo={stop.logo}
                wall={stop.schoolColors?.[0]?.hex ?? "#7f1d1d"}
                trim={stop.schoolColors?.[1]?.hex ?? "#f87171"}
              />
              <p className="edu-scene-name">{t(stop.school)}</p>
            </div>
          ))}
        </div>
        {/* unmounted while away, so it follows the scroll afresh on every visit */}
        {view === "route" && <LearningRoute onStage={setReading} />}
        {view && <figcaption className="mt-2 text-center text-[11px] text-[var(--muted)]">{t(VIEWS.find(({ id }) => id === view)!.note)}</figcaption>}
      </figure>

      <div className="edu-list">
        {education.map((stop, i) => (
          // the school's colours paint the card
          <article
            key={`${i} ${stop.level}`}
            className={view === "route" && i === reading ? "edu-stop is-reading" : "edu-stop"}
            data-school={stop.school}
            style={{ "--a": stop.schoolColors?.[1]?.hex ?? "#f87171", "--b": stop.schoolColors?.[0]?.hex ?? "#7f1d1d" } as React.CSSProperties}
          >
            <div className="edu-card solx-card">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="edu-step">{String(i + 1).padStart(2, "0")}</span>
                <span className="edu-level">{t(stop.level)}</span>
                {stop.current && <span className="edu-now">{t("กำลังศึกษา")}</span>}
              </p>
              {stop.program && <p className="edu-program">{t(stop.program)}</p>}
              <p className="mt-1 text-sm text-[var(--muted)]">{english ? `Academic years ${englishPeriod(stop.period)}` : `ปีการศึกษา ${stop.period}`}</p>
              <div className="edu-school mt-4 flex items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element -- a static export serves images as they are */}
                {stop.logo && <img src={base + stop.logo} alt={english ? `Crest of ${t(stop.school)}` : `ตรา${stop.school}`} className="edu-logo" />}
                <h3 className="text-xl font-bold sm:text-2xl">{t(stop.school)}</h3>
              </div>
              {!!stop.tried?.length && (
                <div className="edu-tried">
                  <b>{english ? "Back then I" : "ตอนนั้นผม"}</b>
                  <ul>
                    {stop.tried.map((line) => (
                      <li key={line}>{t(line)}</li>
                    ))}
                  </ul>
                </div>
              )}
              {stop.why && (
                <p className="edu-tried">
                  <b>{english ? "Why this stage" : "ที่เลือกสายนี้ เพราะ"}</b> {t(stop.why)}
                </p>
              )}
              <ul className="mt-4 space-y-1.5 text-sm">
                {stop.mottos.map((motto) => (
                  <li key={motto.text} className="edu-fact">
                    {motto.label && t(motto.label)} {t(motto.text)}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                {stop.website && (
                  <a href={stop.website} target="_blank" rel="noopener noreferrer" className="solx-btn-ghost px-4 py-2 text-sm">
                    {t("เว็บไซต์โรงเรียน")} <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
