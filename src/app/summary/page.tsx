"use client";

// หน้าสรุปพอร์ตขนาด A4 หนึ่งหน้า ดึงข้อมูลชุดเดียวกับหน้าแรก กดพิมพ์แล้วเลือกบันทึกเป็น PDF
// shortcut: Thai only, and made to fit one sheet for a handful of works; when the lists grow past that, let the reader pick what goes in
import { useEffect, useState } from "react";
import { profile, siteUrl, works as defaults, type Work } from "@/content";
import { defaultSite, readSite } from "@/site";
import { summaryOf } from "@/summary";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const load = (name: string) =>
  fetch(`${base}/${name}?t=${Date.now()}`)
    .then((response) => (response.ok ? response.json() : null))
    .catch(() => null);

export default function SummaryPage() {
  const [data, setData] = useState<{ works: Work[]; site: typeof defaultSite } | null>(null);
  useEffect(() => {
    Promise.all([load("works.json"), load("site.json")]).then(([works, words]) => setData({ works: Array.isArray(works) ? works : defaults, site: readSite(words) }));
  }, []);
  if (!data) return <p className="cv-wait">กำลังโหลด…</p>;
  const { site, works } = data;
  return (
    <div className="cv">
      <nav className="cv-tools">
        <a href={`${base}/`}>← กลับหน้าแรก</a>
        <button type="button" onClick={() => print()}>
          พิมพ์ / บันทึกเป็น PDF
        </button>
      </nav>
      <article className="cv-sheet">
        <header>
          <div>
            <h1>{profile.name}</h1>
            <p>{site.intro}</p>
            <ul className="cv-contacts">
              {site.contacts.map((contact) => (
                <li key={`${contact.name} ${contact.value}`}>
                  <b>{contact.name}</b> {contact.href ? <a href={contact.href}>{contact.value}</a> : contact.value}
                </li>
              ))}
            </ul>
          </div>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element -- a static export serves images as they are */}
            <img src={`${base}/qr.svg`} alt={`QR Code ไปที่ ${siteUrl}`} width="104" height="104" />
            <figcaption>พอร์ตฉบับเต็ม</figcaption>
          </figure>
        </header>

        <section>
          <h2>เกี่ยวกับฉัน</h2>
          {site.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>

        <section>
          <h2>ประวัติการศึกษา</h2>
          <ul className="cv-rows">
            {[...site.education].reverse().map((stage) => (
              <li key={stage.level}>
                <time>{stage.period}</time>
                <div>
                  <b>{stage.school}</b>
                  <span>{[stage.level, stage.program].filter(Boolean).join(" · ")}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {site.learning.skills.length > 0 && (
          <section>
            <h2>ทักษะและสิ่งที่ยืนยัน</h2>
            <ul className="cv-skills">
              {site.learning.skills.map((skill) => (
                <li key={skill.name}>
                  <b>{skill.name}</b> {skill.proof}
                </li>
              ))}
            </ul>
          </section>
        )}

        {summaryOf(works).map((section) => (
          <section key={section.id}>
            <h2>{section.title}</h2>
            <ul className="cv-works">
              {section.items.map((work) => (
                <li key={work.title}>
                  <b>{work.title}</b>
                  {work.date && <time> · {work.date}</time>}
                  <span>{work.summary}</span>
                  {work.learned && <span>สิ่งที่ได้เรียนรู้: {work.learned}</span>}
                </li>
              ))}
            </ul>
          </section>
        ))}

        {site.learning.goal && (
          <section>
            <h2>เป้าหมาย</h2>
            <p>{site.learning.goal}</p>
          </section>
        )}
        <footer>{siteUrl}</footer>
      </article>
    </div>
  );
}
