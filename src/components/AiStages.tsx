// ภาพของแต่ละฉากใน “AI ทำอะไรได้” วาดจากเวลา t (วินาทีในฉาก) อย่างเดียว จึงหยุดและย้อนได้
import { EXAMPLES, GROUND, rightShare, shortestPath, trend, type AiScene } from "@/aishow";
import { AiPicture } from "@/components/AiPicture";
import { WOW } from "@/ai-facts";
import { Turn } from "@/components/AiRisks";
import { profile } from "@/content";

type Props = { t: number; english: boolean };

/** a part that arrives at its own moment */
const show = (when: boolean) => (when ? "ai-part is-in" : "ai-part");

function Reason({ t, english }: Props) {
  const say = (th: string, en: string) => (english ? en : th);
  const steps = [
    [say("โจทย์", "Problem"), "2x + 6 = 20"],
    [say("ลบ 6 ทั้งสองข้าง", "Take 6 from both sides"), "2x = 14"],
    [say("หารด้วย 2", "Divide by 2"), "x = 7"],
    [say("ตรวจคำตอบ", "Check"), "2(7) + 6 = 20 ✓"],
  ];
  return (
    <ol className="ai-steps">
      {steps.map(([label, line], i) => (
        <li key={line} className={show(t >= 0.4 + i * 1.8)}>
          <small>{label}</small>
          <b>{line}</b>
        </li>
      ))}
    </ol>
  );
}

/** from 0 to 1 over the seconds from `start` to `end` */
const part = (t: number, start: number, end: number) => Math.min(1, Math.max(0, (t - start) / (end - start)));

function Learn({ t, english }: Props) {
  // the line starts badly placed and is nudged round by round toward one that separates the two kinds
  const done = Math.floor(part(t, 1.5, 9) * 20) / 20;
  const slope = -0.5 + 1.5 * done;
  const start = 72 - 72 * done;
  const share = Math.round(rightShare(slope, start) * 100);
  return (
    <div>
      <svg viewBox="0 0 100 100" role="img" aria-label={english ? "A line learning to separate two groups of dots" : "เส้นแบ่งค่อยๆ เรียนรู้จนแยกจุดสองกลุ่มได้"} className="ai-field">
        <rect width="100" height="100" fill="#0b1220" />
        {EXAMPLES.map((point, i) =>
          point.above ? (
            <circle key={i} cx={point.x} cy={100 - point.y} r="2.2" fill="var(--a2)" className={show(t >= i * 0.05)} />
          ) : (
            <rect key={i} x={point.x - 2} y={98 - point.y} width="4" height="4" fill="#7dd3fc" className={show(t >= i * 0.05)} />
          ),
        )}
        <line x1="0" y1={100 - start} x2="100" y2={100 - (slope * 100 + start)} stroke="#fff" strokeWidth="1" />
      </svg>
      <p className="ai-meter">
        {english ? `Round ${done * 20} of 20 · sorted correctly ${share}%` : `รอบที่ ${done * 20} จาก 20 · แยกถูก ${share}%`}
      </p>
    </div>
  );
}

const WEEKS = [14, 13, 14.5, 12, 11.5, 11.8, 10, 9.4];
const AHEAD = 4;

function Predict({ t, english }: Props) {
  const line = trend(WEEKS);
  const x = (week: number) => 24 + week * 26;
  const y = (kg: number) => 140 - kg * 8;
  const shown = Math.ceil(part(t, 0.3, 3.5) * WEEKS.length);
  const reach = WEEKS.length - 1 + part(t, 5, 9) * AHEAD;
  // the doubt grows the further ahead it looks
  const doubt = (week: number) => line.spread * (1 + (week - WEEKS.length + 1) * 0.6);
  const steps = Array.from({ length: 13 }, (_, i) => WEEKS.length - 1 + ((reach - WEEKS.length + 1) * i) / 12);
  const band = [...steps.map((week) => `${x(week)},${y(line.at(week) + doubt(week))}`), ...steps.reverse().map((week) => `${x(week)},${y(line.at(week) - doubt(week))}`)];
  const next = WEEKS.length - 1 + AHEAD;
  return (
    <div>
      <svg viewBox="0 0 330 160" role="img" aria-label={english ? "Weekly amounts with a trend line continued into coming weeks" : "ปริมาณรายสัปดาห์ พร้อมเส้นแนวโน้มต่อไปในสัปดาห์ข้างหน้า"}>
        <rect width="330" height="160" fill="#0b1220" />
        {[0, 5, 10, 15].map((kg) => (
          <g key={kg}>
            <path d={`M20 ${y(kg)}H320`} stroke="#ffffff1a" />
            <text x="4" y={y(kg) + 3} fill="#a1a1aa" fontSize="8">
              {kg}
            </text>
          </g>
        ))}
        {t > 5 && <polygon points={band.join(" ")} fill="var(--a2)" opacity="0.25" />}
        {t > 3.8 && <path d={`M${x(0)} ${y(line.at(0))}L${x(WEEKS.length - 1)} ${y(line.at(WEEKS.length - 1))}`} stroke="var(--a2)" strokeWidth="1.5" />}
        {t > 5 && <path d={`M${x(WEEKS.length - 1)} ${y(line.at(WEEKS.length - 1))}L${x(reach)} ${y(line.at(reach))}`} stroke="var(--a2)" strokeWidth="2" strokeDasharray="5 4" />}
        {WEEKS.slice(0, shown).map((kg, i) => (
          <circle key={i} cx={x(i)} cy={y(kg)} r="3.5" fill="#fff" />
        ))}
      </svg>
      <p className={`${show(t >= 9.3)} ai-meter`}>
        {english ? `Week ${next + 1}: about ${line.at(next).toFixed(1)} kg (± ${doubt(next).toFixed(1)})` : `สัปดาห์ที่ ${next + 1}: ราว ${line.at(next).toFixed(1)} กก. (± ${doubt(next).toFixed(1)})`}
      </p>
    </div>
  );
}

const ROUTE = shortestPath(GROUND);

function Plan({ t, english }: Props) {
  const width = GROUND[0].length;
  const looked = new Set(ROUTE.reached.slice(0, Math.ceil(part(t, 0.8, 6) * ROUTE.reached.length)));
  const walked = Math.floor(part(t, 6.8, 11) * (ROUTE.path.length - 1));
  const trail = new Set(t >= 6.3 ? ROUTE.path : []);
  const robot = ROUTE.path[walked];
  const at = (cell: number) => ({ x: (cell % width) * 24, y: Math.floor(cell / width) * 24 });
  return (
    <div>
      <svg viewBox={`0 0 ${width * 24} ${GROUND.length * 24}`} role="img" aria-label={english ? "A grid with the robot searching for and walking the shortest route" : "ตารางที่หุ่นยนต์ค้นหาและเดินตามเส้นทางสั้นที่สุด"}>
        {[...GROUND.join("")].map((cell, i) => (
          <rect key={i} {...at(i)} width="23" height="23" rx="3" fill={cell === "#" ? "#52525b" : trail.has(i) ? "var(--a2)" : looked.has(i) ? "#1e3a5f" : "#0b1220"} />
        ))}
        <text x={at(ROUTE.path.at(-1)!).x + 12} y={at(ROUTE.path.at(-1)!).y + 17} textAnchor="middle" fontSize="14">
          🍾
        </text>
        <text x={at(robot).x + 12} y={at(robot).y + 17} textAnchor="middle" fontSize="15">
          🤖
        </text>
      </svg>
      <p className="ai-meter">
        {english ? `Squares checked ${looked.size} · route ${t >= 6.3 ? ROUTE.path.length - 1 : "…"} steps` : `ตรวจแล้ว ${looked.size} ช่อง · เส้นทาง ${t >= 6.3 ? ROUTE.path.length - 1 : "…"} ก้าว`}
      </p>
    </div>
  );
}

function Wow({ english }: Props) {
  return (
    <ol className="ai-wow">
      {WOW.map((each) => (
        <li key={each.url}>
          <b>{each.figure[english ? "en" : "th"]}</b>
          <p>{each[english ? "en" : "th"]}</p>
          <a href={each.url} target="_blank" rel="noopener noreferrer">
            {english ? "Source" : "ที่มา"}: {each.source} ↗
          </a>
        </li>
      ))}
    </ol>
  );
}

function End({ t, english }: Props) {
  const habits = english
    ? ["Check facts against reliable sources", "Keep personal data out of it", "Say where AI helped", "The work is still yours to answer for"]
    : ["ตรวจข้อเท็จจริงกับแหล่งที่เชื่อถือได้", "ไม่ใส่ข้อมูลส่วนตัวของตนเองและผู้อื่น", "บอกให้ชัดว่าใช้ AI ช่วยตรงไหน", "ผลงานยังเป็นความรับผิดชอบของเรา"];
  return (
    <div className="ai-end">
      <p className={show(t >= 0.3)}>{english ? "The future is not written yet. People choose it." : "อนาคตยังไม่ถูกเขียน คนเป็นผู้เลือก"}</p>
      <ul>
        {habits.map((habit, i) => (
          <li key={habit} className={show(t >= 1 + i * 0.8)}>
            ✓ {habit}
          </li>
        ))}
      </ul>
      <b className={show(t >= 4.6)}>{profile.name}</b>
    </div>
  );
}

const picture = (name: Parameters<typeof AiPicture>[0]["name"]) => {
  const Shown = (props: Props) => <AiPicture name={name} {...props} />;
  return Shown;
};
const Hello = ({ english }: Props) => <AiPicture name="story" t={0} english={english} />;
const [See, Hear, Language, Code, Draw, Fake, Watch, Flood, Control] = (["see", "hear", "language", "code", "draw", "fake", "watch", "flood", "control"] as const).map(picture);

export const AI_STAGES: Record<AiScene["id"], (props: Props) => React.JSX.Element> = { turn: Turn, fake: Fake, watch: Watch, flood: Flood, control: Control, hello: Hello, wow: Wow, learn: Learn, predict: Predict, plan: Plan, see: See, language: Language, code: Code, draw: Draw, hear: Hear, reason: Reason, end: End };
