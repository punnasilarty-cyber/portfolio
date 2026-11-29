"use client";

import { useEffect, useRef, useState } from "react";
import { AiSky } from "@/components/AiSky";
import { AI_STAGES } from "@/components/AiStages";
import { beatAt, DETAIL } from "@/ai-detail";
import { FACTS, MORE } from "@/ai-facts";
import { PHOTOS } from "@/ai-photos";
import { AI_SCENES, sceneAt, sceneStart } from "@/aishow";
import { onFeature, slideAfter } from "@/features";
import { useLang } from "@/i18n";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** a full-screen account of what AI can do, one subject to a page */
export function AiShow() {
  const [on, setOn] = useState(false);
  useEffect(() => onFeature("ai", () => setOn(true)), []);
  return on ? <Show onDone={() => setOn(false)} /> : null;
}

function Show({ onDone }: { onDone: () => void }) {
  const { english } = useLang();
  const language = english ? "en" : "th";
  const dialog = useRef<HTMLDialogElement>(null);
  // with animation stopped nothing runs by itself: each scene is shown finished, and the reader steps through
  const [calm] = useState(() => !!document.querySelector("#calm:checked"));
  const [t, setT] = useState(calm ? AI_SCENES[0].seconds : 0);
  const [paused, setPaused] = useState(false);
  const { at, local } = sceneAt(calm ? t - 0.001 : t);
  const scene = AI_SCENES[at];
  // a scene plays its picture once and waits there, so the reader sets the pace
  const end = sceneStart(at + 1) - 0.001;
  const over = t >= end;
  const Stage = AI_STAGES[scene.id];
  const fact = FACTS[scene.id];
  const detail = DETAIL[scene.id];
  const photo = PHOTOS[scene.id];
  const beat = beatAt(detail?.beats, local);
  const step3 = detail?.beats[beat];
  // the picture alone, as large as the screen allows
  const [large, setLarge] = useState(false);
  /** shows a step as it stands when finished, and holds there to be read */
  function toBeat(to: number) {
    const until = detail!.beats[to + 1]?.at ?? scene.seconds;
    setPaused(true);
    setT(sceneStart(at) + until - 0.02);
  }
  useEffect(() => {
    if (!dialog.current!.open) dialog.current!.showModal();
  }, []);

  useEffect(() => {
    dialog.current!.scrollTop = 0;
  }, [scene.id]);

  useEffect(() => {
    if (calm || paused || over) return;
    let frame = 0;
    let before = 0;
    const tick = (now: number) => {
      // about thirty drawings a second is plenty here
      if (!before) before = now;
      else if (now - before >= 30) {
        const step = Math.min(0.1, (now - before) / 1000);
        before = now;
        setT((time) => Math.min(sceneStart(sceneAt(time).at + 1) - 0.001, time + step));
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [calm, paused, over]);

  const go = (to: number) => {
    setPaused(false);
    setT(calm ? sceneStart(to + 1) : sceneStart(to));
  };
  const step = (by: number) => go(slideAfter(at, by, AI_SCENES.length));

  return (
    <dialog
      ref={dialog}
      onClose={onDone}
      aria-label={english ? "What AI can do" : "AI ทำอะไรได้"}
      className={`ai${scene.dark ? " is-dark" : ""}${large ? " is-large" : ""}`}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") step(1);
        if (event.key === "ArrowLeft") step(-1);
      }}
    >
      <AiSky at={at} dark={!!scene.dark} />
      <div className="ai-room">
        <ol className="ai-bar">
          {AI_SCENES.map((each, i) => (
            <li key={each.id} className={each.dark ? "is-dark" : undefined}>
              <button type="button" onClick={() => go(i)} aria-label={`${i + 1}. ${each.title[language]}`} aria-current={i === at ? "step" : undefined}>
                <i style={{ transform: `scaleX(${i < at ? 1 : i > at ? 0 : Math.min(1, local / each.seconds)})` }} />
              </button>
            </li>
          ))}
        </ol>
        <h2 aria-live="polite">{scene.title[language]}</h2>
        <p className="ai-lead">{scene.caption[language]}</p>
        {/* a new scene starts from a clean stage */}
        <div key={scene.id} className="ai-stage">
          <Stage t={local} english={english} />
        </div>
        {detail && step3 && (
          <div className="ai-beats">
            <ol aria-label={english ? "Steps of this scene" : "ขั้นตอนของฉากนี้"}>
              {detail.beats.map((each, i) => (
                <li key={each.en[0]} className={i < beat ? "is-done" : ""}>
                  <button type="button" aria-current={i === beat ? "step" : undefined} onClick={() => toBeat(i)}>
                    <b>{i + 1}</b>
                    <span>{each[language][0]}</span>
                  </button>
                </li>
              ))}
            </ol>
            <p key={`${scene.id} ${beat}`} className="ai-now" aria-live="polite">
              <strong>{step3[language][0]}</strong> {step3[language][1]}
            </p>
            <dl>
              {detail.terms.map((each) => (
                <div key={each.en[0]}>
                  <dt>{each[language][0]}</dt>
                  <dd>{each[language][1]}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
        {photo && (
          <figure key={`photo-${scene.id}`} className="ai-photo">
            {/* eslint-disable-next-line @next/next/no-img-element -- the site is exported as plain files */}
            <img src={`${base}/ai/${scene.id}.webp`} width={photo.width} height={photo.height} alt={photo[language]} />
            <figcaption>
              {photo[language]}
              <span>
                {english ? "Picture" : "ภาพ"}:{" "}
                <a href={photo.source} target="_blank" rel="noopener noreferrer">
                  {photo.author}, Wikimedia Commons ↗
                </a>{" "}
                ·{" "}
                <a href={photo.licenceUrl} target="_blank" rel="noopener noreferrer">
                  {photo.licence}
                </a>{" "}
                · {english ? "resized" : "ย่อขนาด"}
              </span>
            </figcaption>
          </figure>
        )}
        {fact && (
          // what has really happened, apart from the drawing above, with where to check it
          <aside className="ai-fact">
            <span>{english ? "This really happened" : "เกิดขึ้นจริง"}</span>
            <b>{fact.figure[language]}</b>
            <p>{fact[language]}</p>
            <a href={fact.url} target="_blank" rel="noopener noreferrer">
              {english ? "Source" : "ที่มา"}: {fact.source} ↗
            </a>
            {MORE[scene.id] && (
              <ul>
                {MORE[scene.id]!.map((each) => (
                  <li key={each.url}>
                    <strong>{each.figure[language]}</strong> {each[language]}{" "}
                    <a href={each.url} target="_blank" rel="noopener noreferrer">
                      {each.source} ↗
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </aside>
        )}
        {scene.more && (
          <div className="ai-more">
            <section>
              <h3>{scene.dark ? (english ? "How it could happen" : "เกิดขึ้นได้อย่างไร") : english ? "How it works" : "ทำงานอย่างไร"}</h3>
              <ol>
                {scene.more.how.map((line) => (
                  <li key={line.en}>{line[language]}</li>
                ))}
              </ol>
            </section>
            <section>
              <h3>{scene.dark ? (english ? "What it harms" : "ผลกระทบ") : english ? "Used for" : "ใช้จริงในงานแบบไหน"}</h3>
              <p>{scene.more.uses[language]}</p>
            </section>
            <section>
              <h3>{scene.dark ? (english ? "How to guard against it" : "รับมืออย่างไร") : english ? "Where it fails" : "ข้อจำกัด"}</h3>
              <p>{scene.more.limit[language]}</p>
            </section>
          </div>
        )}
        <div className="ai-controls">
          <button type="button" onClick={() => step(-1)} disabled={at === 0} aria-label={english ? "Previous" : "ก่อนหน้า"}>
            ‹
          </button>
          {!calm && (
            <button
              type="button"
              onClick={() => {
                if (over) {
                  setT(sceneStart(at));
                  setPaused(false);
                } else setPaused(!paused);
              }}
            >
              {over ? (english ? "Replay" : "ดูภาพอีกครั้ง") : paused ? (english ? "Play" : "เล่นต่อ") : english ? "Pause" : "หยุด"}
            </button>
          )}
          <button type="button" onClick={() => step(1)} disabled={at === AI_SCENES.length - 1} aria-label={english ? "Next" : "ถัดไป"}>
            ›
          </button>
          <button type="button" aria-pressed={large} onClick={() => setLarge(!large)}>
            {large ? (english ? "Smaller" : "ย่อภาพ") : english ? "Larger" : "ขยายภาพ"}
          </button>
          <button autoFocus type="button" onClick={() => dialog.current!.close()}>
            {english ? "Close" : "ปิด"} (Esc)
          </button>
        </div>
        <small>{english ? "The pictures are simulations drawn for this page: no real AI is called, and the people and numbers in them are made up. The boxes marked as real cite their sources; credited pictures come from Wikimedia Commons" : "ภาพเคลื่อนไหวเป็นการจำลองที่วาดขึ้น ไม่ได้เรียก AI จริง ผู้คนและตัวเลขในภาพเป็นเรื่องสมมติ กรอบ “เกิดขึ้นจริง” มีที่มากำกับ ภาพที่มีชื่อผู้ถ่ายมาจาก Wikimedia Commons"}</small>
      </div>
    </dialog>
  );
}
