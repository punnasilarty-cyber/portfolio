"use client";

// โหมด Portfolio: หน้าแยกแบบเป็นทางการ อ่านจากบนลงล่าง ไม่มีลูกเล่นของหน้าแรก ข้อมูลชุดเดียวกัน
// พื้นหลังและสีตามแนว xenonhub.pro ที่เจ้าของเว็บเลือก หน้าตาเป็นของเราเอง ตัวเลขทุกตัวนับจากข้อมูลจริง
// shortcut: Thai only; add the other language here when it is asked for
import { useEffect, useState } from "react";
import { profile, works as defaults, type Work } from "@/content";
import { defaultSite, readSite } from "@/site";
import { filedOf } from "@/summary";
import "./standard.css";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const load = (name: string) =>
  fetch(`${base}/${name}?t=${Date.now()}`)
    .then((response) => (response.ok ? response.json() : null))
    .catch(() => null);
/** pictures are saved from the site's root, other links are full addresses */
const address = (link: string) => (link.startsWith("/") ? `${base}${link}` : link);
const kindOf = (name: string) => name.split(".").pop()!.toUpperCase();

const MENU = [
  ["about", "ประวัติย่อ"],
  ["work", "ผลงาน"],
  ["skills", "ทักษะ"],
  ["school", "การศึกษา"],
  ["contact", "ติดต่อ"],
];

/** a numbered part: its name holds the left column while its matter is read on the right */
function Part({ id, no, title, en, children }: { id: string; no: number; title: string; en: string; children: React.ReactNode }) {
  return (
    <section id={id} className="std-part" aria-labelledby={`${id}-title`}>
      <header>
        <span aria-hidden="true">{String(no).padStart(2, "0")}</span>
        <h2 id={`${id}-title`}>{title}</h2>
        <p lang="en">{en}</p>
      </header>
      <div>{children}</div>
    </section>
  );
}

/** set to true to let visitors in, and give the front page its link back */
const OPEN: boolean = false;

export default function StandardPage() {
  const [data, setData] = useState<{ works: Work[]; site: typeof defaultSite } | null>(null);
  useEffect(() => {
    Promise.all([load("works.json"), load("site.json")]).then(([works, words]) => setData({ works: Array.isArray(works) ? works : defaults, site: readSite(words) }));
  }, []);
  if (!OPEN)
    return (
      <p className="std std-wait">
        โหมด Portfolio กำลังจัดทำ ยังไม่เปิดให้เข้าชม <a href={`${base}/`}>← กลับหน้าหลัก</a>
      </p>
    );
  if (!data) return <p className="std std-wait">กำลังโหลด…</p>;
  const { site, works } = data;
  const filed = filedOf(works);
  const items = filed.flatMap((section) => section.items);
  const now = site.education.find((stage) => stage.current) ?? site.education.at(-1);
  const email = site.contacts.find((contact) => contact.href?.startsWith("mailto:"));
  const anchor = (title: string) => {
    const at = items.findIndex((item) => item.work.title === title);
    return at < 0 ? undefined : `#work-${at}`;
  };
  const figures = [
    [items.length, "ผลงาน"],
    [items.reduce((sum, item) => sum + item.files.length, 0), "เอกสารให้เปิดอ่าน"],
    [site.learning.skills.length, "ทักษะที่มีผลงานรองรับ"],
    [site.education.length, "ช่วงการศึกษา"],
  ].filter(([value]) => value);

  return (
    <div className="std" id="top">
      <header className="std-bar">
        <div>
          <a href="#top" className="std-name">
            {profile.name}
          </a>
          <nav aria-label="หัวข้อในหน้า">
            {MENU.map(([id, title]) => (
              <a key={id} href={`#${id}`}>
                {title}
              </a>
            ))}
          </nav>
          <a href={`${base}/`} className="std-back">
            กลับหน้าหลัก
          </a>
        </div>
      </header>

      <main>
        <div className="std-cover">
          <div>
            <p className="std-kicker" lang="en">
              Student Portfolio
            </p>
            <h1>{profile.thaiName}</h1>
            <p className="std-english" lang="en">
              {profile.name}
            </p>
            <p className="std-lead">{site.intro}</p>
            <div className="std-actions">
              <a href="#work" className="std-primary">
                ชมผลงาน
              </a>
              <a href={`${base}/summary.html`} className="std-plain">
                ประวัติย่อ PDF
              </a>
            </div>
          </div>
          {now && (
            <aside className="std-id" aria-label="ข้อมูลการศึกษาปัจจุบัน">
              {/* eslint-disable-next-line @next/next/no-img-element -- a static export serves images as they are */}
              {now.logo && <img src={`${base}${now.logo}`} alt="" width="96" height="96" />}
              <p className="std-school-name">{now.school}</p>
              <dl>
                <div>
                  <dt>ระดับชั้น</dt>
                  <dd>{now.level}</dd>
                </div>
                {now.program && (
                  <div>
                    <dt>แผนการเรียน</dt>
                    <dd>{now.program}</dd>
                  </div>
                )}
                <div>
                  <dt>ปีการศึกษา</dt>
                  <dd>{now.period}</dd>
                </div>
                {site.learning.interests && (
                  <div>
                    <dt>ความสนใจ</dt>
                    <dd>{site.learning.interests}</dd>
                  </div>
                )}
              </dl>
            </aside>
          )}
        </div>

        <dl className="std-figures">
          {figures.map(([value, label]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        <Part id="about" no={1} title="ประวัติย่อ" en="Profile">
          {site.about.map((paragraph) => (
            <p key={paragraph} className="std-text">
              {paragraph}
            </p>
          ))}
          {site.learning.goal && (
            <blockquote>
              <span>เป้าหมาย</span>
              {site.learning.goal}
            </blockquote>
          )}
        </Part>

        <Part id="work" no={2} title="ผลงาน" en="Selected work">
          {items.length === 0 && <p className="std-text">ยังไม่มีรายการ</p>}
          {filed.map((section) => (
            <div key={section.id}>
              <h3>{section.title}</h3>
              <ul className="std-works">
                {section.items.map(({ work, files }) => {
                  const at = items.findIndex((item) => item.work === work);
                  return (
                    <li key={work.title} id={`work-${at}`} className={at === 0 && work.image ? "is-first" : undefined}>
                      {work.image ? (
                        <a href={address(work.image)} target="_blank" rel="noopener noreferrer" aria-label={`ดูภาพ ${work.title}`}>
                          {/* eslint-disable-next-line @next/next/no-img-element -- a static export serves images as they are */}
                          <img src={address(work.image)} alt="" loading="lazy" />
                        </a>
                      ) : (
                        <span aria-hidden="true" className="std-file">
                          เอกสาร
                        </span>
                      )}
                      <div>
                        <small>{[work.kind, work.date].filter(Boolean).join(" · ")}</small>
                        <h4>{work.title}</h4>
                        <p>{work.summary}</p>
                        {work.role && <p>บทบาท: {work.role}</p>}
                        {work.learned && <p>สิ่งที่ได้เรียนรู้: {work.learned}</p>}
                        <p className="std-links">
                          {work.image && (
                            <a href={address(work.image)} target="_blank" rel="noopener noreferrer">
                              ดูภาพเต็ม
                            </a>
                          )}
                          {files.map((file) => (
                            <a key={file.link} href={address(file.link)} target="_blank" rel="noopener noreferrer" download={file.name} aria-label={`ดาวน์โหลด ${file.name}`}>
                              {kindOf(file.name)} ↓
                            </a>
                          ))}
                          {work.link && !files.some((file) => file.link === work.link) && (
                            <a href={address(work.link)} target="_blank" rel="noopener noreferrer">
                              เปิดลิงก์
                            </a>
                          )}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </Part>

        <Part id="skills" no={3} title="ทักษะ" en="Skills and evidence">
          <table>
            <thead>
              <tr>
                <th scope="col">ทักษะ</th>
                <th scope="col">หลักฐาน</th>
              </tr>
            </thead>
            <tbody>
              {site.learning.skills.map((skill) => {
                const to = skill.work ? anchor(skill.work) : undefined;
                return (
                  <tr key={skill.name}>
                    <th scope="row">{skill.name}</th>
                    <td>
                      {skill.proof}
                      {to && <a href={to}> ดูผลงาน ↑</a>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Part>

        <Part id="school" no={4} title="การศึกษา" en="Education">
          <ol className="std-line">
            {[...site.education].reverse().map((stage) => (
              <li key={stage.level} className={stage.current ? "is-now" : undefined}>
                {/* eslint-disable-next-line @next/next/no-img-element -- a static export serves images as they are */}
                {stage.logo ? <img src={`${base}${stage.logo}`} alt="" width="48" height="48" loading="lazy" /> : <span />}
                <div>
                  <time>{stage.period}</time>
                  <h4>{stage.school}</h4>
                  <p>{[stage.level, stage.program].filter(Boolean).join(" · ")}</p>
                </div>
              </li>
            ))}
          </ol>
        </Part>

        <section id="contact" className="std-contact" aria-labelledby="contact-title">
          <p className="std-kicker" lang="en">
            Contact
          </p>
          <h2 id="contact-title">ติดต่อ</h2>
          {email && (
            <a href={email.href} className="std-primary">
              {email.value}
            </a>
          )}
          <dl>
            {site.contacts
              .filter((contact) => contact !== email)
              .map((contact) => (
                <div key={`${contact.name} ${contact.value}`}>
                  <dt>{contact.name}</dt>
                  <dd>
                    {contact.href ? (
                      <a href={contact.href} {...(contact.href.startsWith("https:") && { target: "_blank", rel: "noopener noreferrer" })}>
                        {contact.value}
                      </a>
                    ) : (
                      contact.value
                    )}
                  </dd>
                </div>
              ))}
          </dl>
        </section>
      </main>

      <footer>
        © 2026 {profile.name}
        <a href="#top">กลับขึ้นด้านบน ↑</a>
      </footer>
    </div>
  );
}
