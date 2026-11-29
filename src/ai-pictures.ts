// ภาพเคลื่อนไหวแบบสมจริงของฉาก AI วาดบน canvas ขนาดอ้างอิง 640×360 จากเวลา t เพียงอย่างเดียว จึงหยุดและย้อนได้
// ทุกภาพเป็นการจำลองที่วาดขึ้นเอง ชื่อ ตัวเลข และผู้คนในภาพไม่ใช่ของจริง

import { STORY } from "./ai-facts.ts";
import { scatter, typed } from "./aishow.ts";

type Pen = CanvasRenderingContext2D;
export type Painter = (pen: Pen, t: number, english: boolean) => void;
export const W = 640;
export const H = 360;
const TAU = Math.PI * 2;
let MONO = "ui-monospace, Consolas, monospace";
let SANS = "system-ui, sans-serif";
/** draws the words in the page's own typeface; a canvas does not inherit it */
export function setFace(face: string) {
  SANS = `${face}, system-ui, sans-serif`;
  MONO = `ui-monospace, Consolas, ${face}, monospace`;
}

const between = (from: number, to: number, t: number) => Math.min(1, Math.max(0, (t - from) / (to - from)));
const ease = (x: number) => x * x * (3 - 2 * x);

function box(pen: Pen, x: number, y: number, w: number, h: number, r: number, fill?: string | CanvasGradient, line?: string, width = 1) {
  pen.beginPath();
  pen.roundRect(x, y, w, h, r);
  if (fill) {
    pen.fillStyle = fill;
    pen.fill();
  }
  if (line) {
    pen.strokeStyle = line;
    pen.lineWidth = width;
    pen.stroke();
  }
}
function words(pen: Pen, text: string, x: number, y: number, size: number, colour = "#fff", align: CanvasTextAlign = "left", family = SANS, weight = 600) {
  pen.font = `${weight} ${size}px ${family}`;
  pen.fillStyle = colour;
  pen.textAlign = align;
  pen.textBaseline = "middle";
  pen.fillText(text, x, y);
}
function disc(pen: Pen, x: number, y: number, r: number, fill: string | CanvasGradient) {
  pen.fillStyle = fill;
  pen.beginPath();
  pen.arc(x, y, r, 0, TAU);
  pen.fill();
}
function sky(pen: Pen, x: number, y: number, w: number, h: number, stops: string[]) {
  const paint = pen.createLinearGradient(0, y, 0, y + h);
  stops.forEach((colour, i) => paint.addColorStop(i / (stops.length - 1), colour));
  pen.fillStyle = paint;
  pen.fillRect(x, y, w, h);
}
const radial = (pen: Pen, x: number, y: number, r: number, inner: string, outer: string) => {
  const paint = pen.createRadialGradient(x, y, 0, x, y, r);
  paint.addColorStop(0, inner);
  paint.addColorStop(1, outer);
  return paint;
};

/** a picture painted once and kept */
function once(width: number, height: number, paint: (pen: Pen) => void) {
  let kept: HTMLCanvasElement | null = null;
  return () => {
    if (kept) return kept;
    kept = document.createElement("canvas");
    kept.width = width;
    kept.height = height;
    paint(kept.getContext("2d", { willReadFrequently: true })!);
    return kept;
  };
}

// ---------------------------------------------------------------- seeing: a pond, photographed

const pond = once(W, H, (pen) => {
  sky(pen, 0, 0, W, 170, ["#3f77b5", "#9cc3e0", "#f3d9b1"]);
  disc(pen, 520, 62, 90, radial(pen, 520, 62, 90, "rgba(255,244,200,0.95)", "rgba(255,220,150,0)"));
  disc(pen, 520, 62, 17, "#fffbe8");
  for (let i = 0; i < 260; i++) disc(pen, scatter(i) * W, 18 + scatter(i + 900) * 80 * scatter(i + 3), 4 + scatter(i + 40) * 16, "rgba(255,255,255,0.06)");
  // far trees, then near ones, each a crowd of leaves
  const grove = (base: number, count: number, size: number, colours: string[], seed: number) => {
    for (let i = 0; i < count; i++) {
      const x = scatter(seed + i) * W;
      const tall = size * (0.5 + scatter(seed + i + 1) * 0.8);
      for (let k = 0; k < 46; k++) disc(pen, x + (scatter(seed + i * 50 + k) - 0.5) * tall, base - scatter(seed + i * 70 + k) * tall * 1.1, 2 + scatter(k + i) * size * 0.1, colours[k % colours.length]);
    }
  };
  grove(172, 46, 40, ["#54725a", "#466550", "#678266"], 10);
  grove(184, 18, 66, ["#2f5233", "#3d6a39", "#244027"], 500);
  // the water, with the bank mirrored in it
  sky(pen, 0, 184, W, H - 184, ["#6d93a0", "#2f6276", "#123142"]);
  for (let y = 0; y < 90; y += 2) {
    pen.globalAlpha = 0.45 * (1 - y / 90);
    pen.drawImage(pen.canvas, 0, 182 - y * 1.1, W, 2, Math.sin(y * 0.7) * (1 + y * 0.09), 185 + y, W, 2);
  }
  pen.globalAlpha = 1;
  for (let i = 0; i < 420; i++) {
    pen.fillStyle = `rgba(220,240,255,${0.03 + scatter(i) * 0.12})`;
    pen.fillRect(scatter(i + 2) * W, 190 + scatter(i + 5) ** 1.5 * 165, 6 + scatter(i + 8) * 30, 1);
  }
  // the near tree
  pen.fillStyle = "#3a2615";
  pen.beginPath();
  pen.moveTo(58, 300);
  pen.quadraticCurveTo(80, 200, 70, 96);
  pen.lineTo(94, 96);
  pen.quadraticCurveTo(92, 210, 112, 300);
  pen.fill();
  for (let i = 0; i < 900; i++) {
    const a = scatter(i * 2) * TAU;
    const r = Math.sqrt(scatter(i * 2 + 1)) * 78;
    const y = 92 + Math.sin(a) * r * 0.78;
    disc(pen, 84 + Math.cos(a) * r, y, 3 + scatter(i + 7) * 5, ["#1f4a22", "#2e6a2c", "#438a35", "#6aa83f"][Math.min(3, Math.floor((1 - (y - 30) / 130) * 3 + scatter(i) * 1.2))] ?? "#1f4a22");
  }
  // the duck and her reflection
  const duck = (y: number, alpha: number, flip: number) => {
    pen.save();
    pen.translate(262, y);
    pen.scale(1, flip);
    pen.globalAlpha = alpha;
    pen.fillStyle = radial(pen, -6, -8, 46, "#fff", "#b9b4a8");
    pen.beginPath();
    pen.ellipse(0, 0, 36, 18, -0.08, 0, TAU);
    pen.fill();
    pen.beginPath();
    pen.moveTo(-30, -6);
    pen.quadraticCurveTo(-48, -22, -40, 2);
    pen.fill();
    disc(pen, 26, -22, 12, radial(pen, 22, -26, 18, "#fff", "#c9c3b5"));
    pen.fillStyle = "#f2992e";
    pen.beginPath();
    pen.moveTo(35, -24);
    pen.quadraticCurveTo(54, -20, 36, -16);
    pen.fill();
    disc(pen, 29, -25, 2.2, "#111");
    pen.restore();
  };
  duck(268, 0.28, -0.6);
  duck(240, 1, 1);
  // a fish just under the surface
  pen.save();
  pen.globalAlpha = 0.75;
  pen.fillStyle = radial(pen, 404, 296, 40, "#ffb25c", "#a8481c");
  pen.beginPath();
  pen.ellipse(408, 298, 30, 11, 0.06, 0, TAU);
  pen.fill();
  pen.beginPath();
  pen.moveTo(434, 300);
  pen.lineTo(456, 288);
  pen.lineTo(452, 312);
  pen.fill();
  disc(pen, 388, 295, 2.4, "#111");
  pen.restore();
  // a drifting bottle
  pen.save();
  pen.translate(510, 246);
  pen.rotate(-0.2);
  box(pen, -30, -11, 52, 22, 9, "rgba(190,232,250,0.78)", "rgba(255,255,255,0.7)");
  box(pen, 22, -6, 12, 12, 2, "#2d8fd0");
  pen.fillStyle = "rgba(255,255,255,0.8)";
  pen.fillRect(-24, -7, 40, 3);
  box(pen, -18, -3, 24, 10, 1, "#e8eef2");
  pen.restore();
  for (let i = 0; i < 700; i++) {
    const x = scatter(i * 4) * W;
    const base = 330 + scatter(i * 4 + 1) * 40 + Math.sin(x * 0.02) * 12 + (x > 200 && x < 520 ? 22 : 0);
    pen.strokeStyle = ["#2c5a2a", "#3f7a31", "#1d3d1f"][i % 3];
    pen.lineWidth = 1.4;
    pen.beginPath();
    pen.moveTo(x, base + 20);
    pen.quadraticCurveTo(x + (scatter(i) - 0.5) * 12, base, x + (scatter(i + 1) - 0.5) * 26, base - 8 - scatter(i + 2) * 26);
    pen.stroke();
  }
});

const SEEN = [
  { th: "ต้นไม้", en: "tree", sure: 98.4, box: [4, 24, 164, 280], at: 1.4, colour: "#5cf0a0" },
  { th: "เป็ด", en: "duck", sure: 96.1, box: [210, 200, 104, 62], at: 2.6, colour: "#4fd8ff" },
  { th: "ปลา", en: "fish", sure: 89.7, box: [372, 280, 90, 38], at: 3.8, colour: "#ffb25c" },
  { th: "ขวดพลาสติก", en: "plastic bottle", sure: 87.2, box: [472, 224, 80, 46], at: 5, colour: "#ff6ad5" },
];

const see: Painter = (pen, t, english) => {
  pen.drawImage(pond(), 0, 0);
  const sweep = between(0, 6, t);
  if (sweep < 1) {
    const x = sweep * (W + 80) - 40;
    const beam = pen.createLinearGradient(x - 60, 0, x, 0);
    beam.addColorStop(0, "rgba(79,216,255,0)");
    beam.addColorStop(1, "rgba(79,216,255,0.35)");
    pen.fillStyle = beam;
    pen.fillRect(x - 60, 0, 60, H);
    pen.fillStyle = "#cdf4ff";
    pen.fillRect(x, 0, 2, H);
  }
  for (const thing of SEEN) {
    const k = ease(between(thing.at, thing.at + 0.6, t));
    if (!k) continue;
    const [x, y, w, h] = thing.box;
    const grow = (1 - k) * 24;
    pen.globalAlpha = k;
    box(pen, x - grow, y - grow, w + grow * 2, h + grow * 2, 4, undefined, `${thing.colour}66`);
    pen.strokeStyle = thing.colour;
    pen.lineWidth = 3;
    for (const [cx, cy, dx, dy] of [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]]) {
      pen.beginPath();
      pen.moveTo(cx + dx * 16 - dx * grow, cy - dy * grow);
      pen.lineTo(cx - dx * grow, cy - dy * grow);
      pen.lineTo(cx - dx * grow, cy + dy * 16 - dy * grow);
      pen.stroke();
    }
    const label = `${english ? thing.en : thing.th}  ${(thing.sure * ease(between(thing.at, thing.at + 1.4, t))).toFixed(1)}%`;
    pen.font = `700 14px ${SANS}`;
    const wide = pen.measureText(label).width + 14;
    const left = Math.min(x, W - wide - 4);
    box(pen, left, y - 24, wide, 20, 4, "rgba(3,10,18,0.85)", thing.colour);
    words(pen, label, left + 7, y - 13.5, 14);
    pen.fillStyle = thing.colour;
    pen.fillRect(left, y - 4, wide * (thing.sure / 100) * k, 3);
    pen.globalAlpha = 1;
  }
  // what the machine is really given: numbers, one patch enlarged
  if (t > 6) {
    pen.globalAlpha = ease(between(6, 6.8, t));
    const data = pond().getContext("2d")!.getImageData(276, 206, 24, 24).data;
    box(pen, 466, 8, 166, 178, 8, "rgba(3,10,18,0.9)", "#4fd8ff");
    words(pen, english ? "What it receives: numbers" : "สิ่งที่เครื่องได้รับ: ตัวเลข", 549, 22, 12, "#9fe8ff", "center");
    for (let row = 0; row < 6; row++) {
      for (let column = 0; column < 6; column++) {
        const at = (row * 4 * 24 + column * 4) * 4;
        const [r, g, b] = [data[at], data[at + 1], data[at + 2]];
        pen.fillStyle = `rgb(${r},${g},${b})`;
        pen.fillRect(473 + column * 25.5, 34 + row * 24.5, 24, 23);
        words(pen, String(Math.round((r + g + b) / 3)), 485 + column * 25.5, 46 + row * 24.5, 10, r + g + b > 380 ? "#000" : "#fff", "center", MONO);
      }
    }
    box(pen, 276, 206, 24, 24, 2, undefined, "#fff", 1.5);
    pen.globalAlpha = 1;
  }
};

// ---------------------------------------------------------------- making pictures: out of noise

const lotus = once(320, 180, (pen) => {
  sky(pen, 0, 0, 320, 100, ["#2b2a63", "#8a4f8f", "#f28a68", "#ffd9a0"]);
  disc(pen, 232, 72, 70, radial(pen, 232, 72, 70, "rgba(255,240,190,0.95)", "rgba(255,170,100,0)"));
  disc(pen, 232, 76, 15, "#fff6d5");
  for (const [base, tall, colour, seed] of [[100, 34, "#5d4272", 1], [102, 22, "#38294f", 40]] as const) {
    pen.fillStyle = colour;
    pen.beginPath();
    pen.moveTo(0, base);
    for (let x = 0; x <= 320; x += 8) pen.lineTo(x, base - tall * (0.35 + 0.65 * Math.abs(Math.sin(x * 0.02 + seed) * Math.sin(x * 0.009 + seed * 2))) - scatter(seed + x) * 3);
    pen.lineTo(320, base);
    pen.fill();
  }
  sky(pen, 0, 100, 320, 80, ["#e79a82", "#6f5b8f", "#17213f"]);
  for (let i = 0; i < 380; i++) {
    const y = 102 + scatter(i) ** 1.4 * 76;
    const near = Math.abs(scatter(i + 2) * 320 - 232) < 30;
    pen.fillStyle = near ? "rgba(255,226,170,0.55)" : `rgba(255,205,215,${0.05 + scatter(i + 4) * 0.2})`;
    pen.fillRect(near ? 232 + (scatter(i + 2) - 0.5) * 48 : scatter(i + 2) * 320, y, 3 + scatter(i + 9) * 16, 0.8);
  }
  for (const [x, y, r] of [[58, 140, 34], [250, 156, 40], [96, 166, 24], [196, 133, 20], [140, 142, 46]]) {
    pen.fillStyle = radial(pen, x - r * 0.3, y - 3, r, "#4fae6d", "#14482f");
    pen.beginPath();
    pen.ellipse(x, y, r, r * 0.27, 0, 0.18, TAU - 0.05);
    pen.lineTo(x, y);
    pen.fill();
    pen.strokeStyle = "rgba(190,240,200,0.35)";
    pen.lineWidth = 0.6;
    for (let a = 0.4; a < TAU; a += 0.5) {
      pen.beginPath();
      pen.moveTo(x, y);
      pen.lineTo(x + Math.cos(a) * r * 0.9, y + Math.sin(a) * r * 0.23);
      pen.stroke();
    }
  }
  // the flower, outer petals first
  for (const [count, long, wide, lift, from, to] of [[9, 52, 15, 0, "#c93d7e", "#f59ac0"], [7, 46, 12, 4, "#e45c98", "#ffc3dc"], [5, 36, 10, 8, "#f78bb8", "#fff0f6"]] as const) {
    for (let i = 0; i < count; i++) {
      const a = ((i / (count - 1)) - 0.5) * (2.5 - lift * 0.14);
      pen.save();
      pen.translate(140, 138 - lift);
      pen.rotate(a);
      const paint = pen.createLinearGradient(0, 0, 0, -long);
      paint.addColorStop(0, from);
      paint.addColorStop(1, to);
      pen.fillStyle = paint;
      pen.strokeStyle = "rgba(120,20,70,0.35)";
      pen.lineWidth = 0.6;
      pen.beginPath();
      pen.moveTo(0, 0);
      pen.bezierCurveTo(-wide, -long * 0.35, -wide * 0.7, -long * 0.75, 0, -long);
      pen.bezierCurveTo(wide * 0.7, -long * 0.75, wide, -long * 0.35, 0, 0);
      pen.fill();
      pen.stroke();
      pen.restore();
    }
  }
  disc(pen, 140, 118, 11, radial(pen, 140, 114, 14, "#ffe27a", "rgba(240,160,40,0)"));
});

let grain: { sheet: HTMLCanvasElement; shown: string } | null = null;
/** the picture with `clear` of it emerged from noise, as the steps of a diffusion model go */
function denoised(clear: number, turn: number) {
  grain ??= { sheet: Object.assign(document.createElement("canvas"), { width: 320, height: 180 }), shown: "" };
  const key = `${clear.toFixed(3)} ${turn}`;
  if (grain.shown === key) return grain.sheet;
  grain.shown = key;
  const picture = lotus().getContext("2d")!.getImageData(0, 0, 320, 180);
  const keep = Math.sqrt(clear);
  const noise = Math.sqrt(1 - clear) * 190;
  let seed = turn * 9973 + 7;
  const next = () => ((seed = (seed * 48271) % 2147483647) / 2147483647 - 0.5) * 2;
  for (let i = 0; i < picture.data.length; i += 4) {
    for (let c = 0; c < 3; c++) picture.data[i + c] = 128 + (picture.data[i + c] - 128) * keep + next() * noise;
  }
  grain.sheet.getContext("2d")!.putImageData(picture, 0, 0);
  return grain.sheet;
}

const draw: Painter = (pen, t, english) => {
  pen.fillStyle = "#050812";
  pen.fillRect(0, 0, W, H);
  const clear = ease(between(1.4, 9, t)) ** 1.4;
  const step = Math.round(between(1.4, 9, t) * 50);
  box(pen, 8, 8, W - 16, 30, 8, "#0d1426", "#2a3b66");
  words(pen, "❯ " + typed(english ? "A pink lotus on a still pond at dawn, mountains, golden light" : "ดอกบัวสีชมพูกลางสระนิ่งยามเช้า มีภูเขา แสงสีทอง", t, 40), 20, 23, 14, "#bfe9ff");
  pen.imageSmoothingQuality = "high";
  pen.drawImage(denoised(clear, Math.floor(t * 12)), 80, 46, 480, 270);
  box(pen, 80, 46, 480, 270, 2, undefined, "#4fd8ff");
  words(pen, `step ${step} / 50`, 14, 62, 12, "#7fb7d8", "left", MONO);
  words(pen, `${Math.round(clear * 100)}%`, 626, 62, 20, "#fff", "right", MONO, 800);
  pen.fillStyle = "#4fd8ff";
  pen.fillRect(566, 316 - 270 * clear, 5, 270 * clear);
  // the road it took, step by step
  for (let i = 0; i < 8; i++) {
    const at = ((i + 1) / 8) ** 1.4;
    const x = 80 + i * 61;
    if (clear >= at - 0.001) pen.drawImage(lotus(), x, 322, 55, 31);
    pen.fillStyle = `rgba(90,100,130,${clear >= at - 0.001 ? (1 - at) * 0.9 : 1})`;
    pen.fillRect(x, 322, 55, 31);
  }
};

// ---------------------------------------------------------------- hearing: sound into words

const SPOKEN = { th: ["สวัสดี", "ครับ", "วันนี้", "เราจะ", "นำเสนอ", "โครงงาน"], en: ["Hello,", "today", "we", "will", "present", "our project"] };
/** how loud the made-up voice is at a moment: one swell for each word */
const voiceAt = (s: number) => Math.max(0, Math.sin(Math.PI * between(0, 0.62, (s - 0.6) % 0.75))) * (s > 0.6 && s < 0.6 + 6 * 0.75 ? 1 : 0.04);

const hear: Painter = (pen, t, english) => {
  pen.fillStyle = "#050812";
  pen.fillRect(0, 0, W, H);
  const now = Math.min(t, 6);
  words(pen, english ? "Waveform" : "คลื่นเสียง", 14, 16, 12, "#7fb7d8");
  pen.strokeStyle = "#4fd8ff";
  pen.lineWidth = 1.2;
  pen.beginPath();
  for (let x = 0; x < 612; x++) {
    const s = (x / 612) * 5.6;
    const loud = s <= now ? voiceAt(s) : 0;
    const h = loud * 34 * (0.55 + 0.45 * Math.sin(s * 23)) * Math.sin(x * 1.9 + s * 61);
    pen.moveTo(14 + x, 62 - h);
    pen.lineTo(14 + x, 62 + h + 0.5);
  }
  pen.stroke();
  words(pen, english ? "Pitches over time (spectrogram)" : "ความถี่ตามเวลา (สเปกโตรแกรม)", 14, 112, 12, "#7fb7d8");
  for (let c = 0; c < 153; c++) {
    const s = (c / 153) * 5.6;
    if (s > now) break;
    const loud = voiceAt(s);
    for (let r = 0; r < 32; r++) {
      // bands of strength that glide, as the resonances of a mouth do
      const bands = [4 + 3 * Math.sin(s * 5), 12 + 4 * Math.sin(s * 3.1 + 1), 21 + 3 * Math.cos(s * 4.3)];
      const power = loud * bands.reduce((sum, band, i) => sum + Math.exp(-((r - band) ** 2) / (3 + i * 3)) * (1 - i * 0.25), 0.07) * (0.7 + scatter(c * 40 + r) * 0.5);
      const v = Math.min(1, power);
      pen.fillStyle = `rgb(${Math.round(8 + 250 * v ** 1.6)},${Math.round(6 + 200 * v ** 2.6)},${Math.round(30 + 150 * Math.sin(v * 3.1))})`;
      pen.fillRect(14 + c * 4, 262 - r * 4.2, 4, 4.4);
    }
  }
  if (t < 6) {
    pen.fillStyle = "#fff";
    pen.fillRect(14 + (now / 5.6) * 612, 26, 1.5, 240);
  }
  let x = 14;
  SPOKEN[english ? "en" : "th"].forEach((word, i) => {
    const at = 0.6 + i * 0.75;
    const k = ease(between(at + 0.4, at + 0.9, t));
    if (!k) return;
    const left = 14 + (at / 5.6) * 612;
    pen.globalAlpha = k;
    box(pen, left, 124, (0.62 / 5.6) * 612, 142, 4, undefined, "rgba(255,255,255,0.55)");
    pen.font = `700 20px ${SANS}`;
    const wide = pen.measureText(word).width + 18;
    box(pen, x, 286 + (1 - k) * 14, wide, 34, 8, "#0f2440", "#4fd8ff");
    words(pen, word, x + 9, 304 + (1 - k) * 14, 20);
    words(pen, `${(91 + scatter(i + 3) * 8).toFixed(0)}%`, x + wide / 2, 338, 11, "#7fe7b0", "center", MONO);
    x += wide + 6;
    pen.globalAlpha = 1;
  });
};

// ---------------------------------------------------------------- language: what leans on what

const TOKENS = [["ช่วยกัน", 512], ["ดูแล", 87], ["สระน้ำ", 1904], ["ของ", 23], ["เรา", 361]] as const;
// which token looks at which, and how hard
const LINKS = [[1, 0, 0.9], [2, 1, 0.95], [3, 2, 0.5], [4, 3, 0.7], [4, 2, 0.85], [2, 0, 0.4], [4, 1, 0.3]];
const NEXT = [["take", 0.07], ["Let's", 0.81], ["We", 0.08], ["Please", 0.03]] as const;

const language: Painter = (pen, t, english) => {
  pen.fillStyle = "#050812";
  pen.fillRect(0, 0, W, H);
  words(pen, typed("ช่วยกันดูแลสระน้ำของเรา", t, 16), W / 2, 28, 26, "#fff", "center", SANS, 800);
  const place = (i: number) => 70 + i * 125;
  for (const [from, to, power] of LINKS) {
    const k = ease(between(2.8 + from * 0.35, 3.8 + from * 0.35, t));
    if (!k) continue;
    pen.strokeStyle = `rgba(${power > 0.6 ? "79,216,255" : "183,156,255"},${power * 0.9})`;
    pen.lineWidth = power * 6;
    pen.beginPath();
    const [a, b] = [place(from), place(to)];
    for (let s = 0; s <= k; s += 0.04) {
      const x = a + (b - a) * s;
      const y = 112 - Math.sin(s * Math.PI) * Math.abs(a - b) * 0.2;
      if (s) pen.lineTo(x, y);
      else pen.moveTo(x, y);
    }
    pen.stroke();
    const dot = (t * 0.7 + from * 0.21) % 1;
    disc(pen, a + (b - a) * dot, 112 - Math.sin(dot * Math.PI) * Math.abs(a - b) * 0.2, 3.5, "#fff");
  }
  TOKENS.forEach(([word, id], i) => {
    const k = ease(between(1.5 + i * 0.25, 2 + i * 0.25, t));
    if (!k) return;
    pen.globalAlpha = k;
    box(pen, place(i) - 52, 112 + (1 - k) * 20, 104, 52, 10, "#0f2440", "#4fd8ff");
    words(pen, word, place(i), 130 + (1 - k) * 20, 19, "#fff", "center", SANS, 700);
    words(pen, `#${id}`, place(i), 152 + (1 - k) * 20, 11, "#7fb7d8", "center", MONO);
    // the numbers that stand for the meaning
    for (let n = 0; n < 24; n++) {
      pen.fillStyle = `hsl(${190 + scatter(i * 30 + n) * 100} 80% ${25 + scatter(i * 50 + n) * 50}%)`;
      pen.fillRect(place(i) - 48 + n * 4, 170, 3.2, 14);
    }
    pen.globalAlpha = 1;
  });
  if (t > 5.4) {
    words(pen, english ? "Choosing the next word" : "กำลังเลือกคำถัดไป", 20, 208, 13, "#9fe8ff");
    NEXT.forEach(([word, chance], i) => {
      const y = 228 + i * 24;
      const k = ease(between(5.6, 7, t));
      words(pen, word, 74, y, 14, "#fff", "right", MONO);
      box(pen, 84, y - 8, 170, 16, 4, "#101a30");
      box(pen, 84, y - 8, 170 * chance * k + 1, 16, 4, chance > 0.5 ? "#4fd8ff" : "#5a4a9c");
      words(pen, `${Math.round(chance * 100 * k)}%`, 262, y, 12, "#bfe9ff", "left", MONO);
    });
    box(pen, 316, 212, 310, 108, 12, "#0d1426", "#2a3b66");
    words(pen, english ? "Translation" : "คำแปล", 332, 230, 12, "#7fb7d8");
    words(pen, typed("Let's take care", t - 7, 14), 332, 262, 28, "#fff", "left", SANS, 800);
    words(pen, typed("of our pond", t - 8.1, 14), 332, 296, 28, "#fff", "left", SANS, 800);
  }
};

// ---------------------------------------------------------------- fakes: a face rebuilt

/** a lit, shaded head; `talk` opens the mouth */
function portrait(pen: Pen, x: number, y: number, talk: number, nod: number) {
  pen.save();
  pen.translate(x, y);
  box(pen, -105, -125, 210, 250, 10, radial(pen, -40, -60, 220, "#4a5a73", "#121826"));
  pen.beginPath();
  pen.rect(-105, -125, 210, 250);
  pen.clip();
  pen.fillStyle = radial(pen, -30, 70, 150, "#42546e", "#172030");
  pen.beginPath();
  pen.moveTo(-100, 130);
  pen.bezierCurveTo(-90, 60, -45, 66, -22, 55);
  pen.lineTo(22, 55);
  pen.bezierCurveTo(45, 66, 90, 60, 100, 130);
  pen.fill();
  pen.translate(nod, 0);
  box(pen, -20, 20, 40, 48, 14, "#b98262");
  pen.fillStyle = radial(pen, -22, -40, 110, "#f4cbab", "#9d6647");
  pen.beginPath();
  pen.moveTo(-52, -38);
  pen.bezierCurveTo(-52, -108, 52, -108, 52, -38);
  pen.bezierCurveTo(52, 8, 28, 50, 0, 52);
  pen.bezierCurveTo(-28, 50, -52, 8, -52, -38);
  pen.fill();
  pen.fillStyle = radial(pen, -20, -85, 80, "#4a342a", "#120c09");
  pen.beginPath();
  pen.moveTo(-56, -26);
  pen.bezierCurveTo(-70, -112, 50, -118, 57, -40);
  pen.lineTo(52, -28);
  pen.bezierCurveTo(40, -70, 14, -58, -6, -66);
  pen.bezierCurveTo(-26, -52, -46, -60, -50, -22);
  pen.fill();
  for (const side of [-1, 1]) {
    disc(pen, side * 52, -20, 8, "#bd8466");
    pen.strokeStyle = "#3a261c";
    pen.lineWidth = 3.5;
    pen.beginPath();
    pen.moveTo(side * 34, -36);
    pen.quadraticCurveTo(side * 22, -43, side * 9, -37);
    pen.stroke();
    pen.fillStyle = "#f4f0ea";
    pen.beginPath();
    pen.ellipse(side * 21, -25, 10, 5.5, 0, 0, TAU);
    pen.fill();
    disc(pen, side * 21 + nod * 0.15, -25, 4.4, "#4a2f1c");
    disc(pen, side * 21 + nod * 0.15, -25, 2, "#07040a");
    disc(pen, side * 21 - 1.5, -26.8, 1.3, "#fff");
  }
  pen.strokeStyle = "rgba(110,62,40,0.7)";
  pen.lineWidth = 2;
  pen.beginPath();
  pen.moveTo(-3, -22);
  pen.quadraticCurveTo(-9, 2, -6, 7);
  pen.quadraticCurveTo(0, 11, 8, 6);
  pen.stroke();
  pen.fillStyle = "#5e1f24";
  pen.beginPath();
  pen.ellipse(0, 25, 17, 2.5 + talk * 8, 0, 0, TAU);
  pen.fill();
  pen.strokeStyle = "#b5565a";
  pen.lineWidth = 3;
  pen.stroke();
  pen.restore();
}

/** the points a program pins to a face */
const MESH: [number, number][] = [];
for (let row = 0; row < 11; row++) {
  const y = -88 + row * 13.6;
  const half = 50 * Math.sqrt(Math.max(0.06, 1 - ((y + 28) / 82) ** 2));
  for (let c = 0; c < 8; c++) MESH.push([-half + (c / 7) * half * 2 + (row % 2) * 3, y + (scatter(row * 8 + c) - 0.5) * 6]);
}

const fake: Painter = (pen, t, english) => {
  pen.fillStyle = "#0b0306";
  pen.fillRect(0, 0, W, H);
  const talk = Math.abs(Math.sin(t * 7.3) * Math.sin(t * 3.1));
  const nod = Math.sin(t * 1.2) * 3;
  const copied = ease(between(3, 5.4, t));
  portrait(pen, 116, 138, talk, nod);
  // the mesh crawls over the real face, then carries across to build the other
  const pinned = ease(between(0.8, 2.8, t));
  const paintMesh = (cx: number, share: number) => {
    pen.strokeStyle = "rgba(255,120,120,0.5)";
    pen.lineWidth = 0.6;
    const count = Math.floor(MESH.length * share);
    for (let i = 0; i < count; i++) {
      const [x, y] = MESH[i];
      for (const j of [i - 1, i - 8, i - 7]) {
        if (j < 0 || (j === i - 1 && i % 8 === 0) || (j === i - 7 && i % 8 === 7)) continue;
        pen.beginPath();
        pen.moveTo(cx + x + nod, 138 + y);
        pen.lineTo(cx + MESH[j][0] + nod, 138 + MESH[j][1]);
        pen.stroke();
      }
      disc(pen, cx + x + nod, 138 + y, 1.3, "#ffb0b0");
    }
  };
  paintMesh(116, pinned);
  if (copied > 0) {
    pen.save();
    pen.beginPath();
    pen.rect(419, 13, 210, 250 * copied);
    pen.clip();
    portrait(pen, 524, 138, talk, nod);
    pen.restore();
    pen.save();
    pen.globalAlpha = 1 - between(6, 7.4, t);
    paintMesh(524, copied);
    pen.restore();
    for (let i = 0; i < 40; i++) {
      const k = (t * 0.8 + i / 40) % 1;
      if (t < 5.8) disc(pen, 225 + k * 190, 40 + scatter(i) * 190 + Math.sin(k * 6 + i) * 8, 2, `rgba(255,110,110,${Math.sin(k * Math.PI)})`);
    }
  } else {
    box(pen, 419, 13, 210, 250, 10, "#150a10", "#4a2030");
    words(pen, "…", 524, 138, 40, "#7a4050", "center");
  }
  const told = t >= 7;
  words(pen, english ? "Source clip" : "คลิปต้นทาง", 116, 278, 14, "#ffd0d0", "center");
  words(pen, told ? (english ? "GENERATED" : "สร้างขึ้นโดยเครื่อง") : english ? "Copy" : "สำเนา", 524, 278, told ? 18 : 14, told ? "#ff5a5a" : "#ffd0d0", "center", SANS, 800);
  words(pen, `${(between(2.8, 7, t) * 98.7).toFixed(1)}%`, W / 2, 128, 30, "#fff", "center", MONO, 800);
  words(pen, english ? "likeness" : "ความเหมือน", W / 2, 154, 13, "#ff9a9a", "center");
  // the voice, copied the same way
  for (const [from, shown] of [[16, 1], [424, between(4.6, 6.6, t)]]) {
    for (let i = 0; i < 40 * shown; i++) {
      const h = 3 + 30 * Math.abs(Math.sin(i * 0.8 + t * 6) * Math.sin(i * 0.23 + t * 1.4));
      box(pen, from + i * 5, 318 - h / 2, 3, h, 1.5, "#ff6a7a");
    }
  }
  if (t > 8) {
    pen.globalAlpha = ease(between(8, 8.8, t));
    box(pen, 150, 190, 340, 74, 18, "rgba(20,8,12,0.96)", "#ff5a5a", 2);
    disc(pen, 186, 227, 20, "#2a9d55");
    words(pen, "✆", 186, 228, 22, "#fff", "center");
    words(pen, english ? "Incoming call: “Mum”" : "สายเรียกเข้า: “แม่”", 218, 211, 15, "#ffd0d0");
    words(pen, typed(english ? "“Send the money now, it's urgent”" : "“โอนเงินให้ด่วนเลยนะ ตอนนี้เลย”", t - 8.6, 22), 218, 240, 15, "#fff", "left", SANS, 800);
    pen.globalAlpha = 1;
  }
};

// ---------------------------------------------------------------- watching: cameras and a ledger

const street = once(210, 130, (pen) => {
  sky(pen, 0, 0, 210, 130, ["#0a1210", "#16241f", "#243a31"]);
  for (let i = 0; i < 9; i++) {
    const x = i * 26 - 8;
    const tall = 34 + scatter(i) * 46;
    pen.fillStyle = "#0d1714";
    pen.fillRect(x, 82 - tall, 22, tall);
    for (let w = 0; w < 12; w++) {
      pen.fillStyle = scatter(i * 20 + w) > 0.55 ? "#9fbf9a" : "#1c2d26";
      pen.fillRect(x + 4 + (w % 2) * 10, 86 - tall + Math.floor(w / 2) * 9, 5, 5);
    }
  }
  pen.fillStyle = "#1b2b26";
  pen.fillRect(0, 82, 210, 48);
  pen.strokeStyle = "#31463d";
  for (let i = -6; i <= 6; i++) {
    pen.beginPath();
    pen.moveTo(105 + i * 8, 82);
    pen.lineTo(105 + i * 40, 130);
    pen.stroke();
  }
  disc(pen, 40, 40, 40, radial(pen, 40, 40, 40, "rgba(220,255,210,0.3)", "rgba(220,255,210,0)"));
  for (let i = 0; i < 1400; i++) {
    pen.fillStyle = `rgba(255,255,255,${scatter(i + 5) * 0.07})`;
    pen.fillRect(scatter(i) * 210, scatter(i + 1) * 130, 1, 1);
  }
});

const watch: Painter = (pen, t, english) => {
  pen.fillStyle = "#070304";
  pen.fillRect(0, 0, W, H);
  let total = 0;
  const ledger: [string, number][] = [];
  for (let cam = 0; cam < 4; cam++) {
    const [ox, oy] = [8 + (cam % 2) * 214, 8 + Math.floor(cam / 2) * 174];
    pen.save();
    pen.beginPath();
    pen.rect(ox, oy, 210, 170);
    pen.clip();
    pen.drawImage(street(), ox, oy, 210, 170);
    for (let p = 0; p < 5; p++) {
      const seed = cam * 20 + p;
      const pace = (scatter(seed) - 0.5) * 22 || 6;
      const x = ox + ((((scatter(seed + 3) * 210 + t * pace) % 230) + 230) % 230) - 10;
      const near = scatter(seed + 7);
      const tall = 30 + near * 46;
      const foot = oy + 112 + near * 52;
      const stride = Math.sin(t * 5 + seed) * tall * 0.12;
      pen.strokeStyle = "#020504";
      pen.lineCap = "round";
      pen.lineWidth = tall * 0.12;
      pen.beginPath();
      pen.moveTo(x - stride, foot);
      pen.lineTo(x, foot - tall * 0.42);
      pen.lineTo(x + stride, foot);
      pen.stroke();
      box(pen, x - tall * 0.14, foot - tall * 0.8, tall * 0.28, tall * 0.42, tall * 0.1, "#050b09");
      disc(pen, x, foot - tall * 0.9, tall * 0.11, "#b9c9b8");
      const tagged = t > 1 + scatter(seed + 11) * 6;
      if (!tagged) continue;
      total++;
      const id = 1000 + Math.floor(scatter(seed + 13) * 8999);
      const score = Math.floor(scatter(seed + 17) * 100);
      ledger.push([`#${id}`, score]);
      box(pen, x - tall * 0.24, foot - tall * 1.08, tall * 0.48, tall * 1.12, 1, undefined, score < 40 ? "#ff4040" : "#8dff9a", 1.2);
      words(pen, `${id}·${score}`, x, foot - tall * 1.16, 9, score < 40 ? "#ff7070" : "#bfffc4", "center", MONO);
    }
    words(pen, `CAM ${cam + 1}`, ox + 8, oy + 12, 11, "#cfe8cf", "left", MONO);
    disc(pen, ox + 128, oy + 12, 3.5, "#ff3030");
    words(pen, `REC ${String(21 + cam).padStart(2, "0")}:${String(14 + Math.floor(t)).padStart(2, "0")}`, ox + 202, oy + 12, 11, "#cfe8cf", "right", MONO);
    pen.restore();
    box(pen, ox, oy, 210, 170, 2, undefined, "#55282c");
  }
  box(pen, 438, 8, 194, 344, 8, "#13080a", "#ff4d4d");
  words(pen, english ? "CITIZEN SCORES (made up)" : "คะแนนประชาชน (สมมติ)", 535, 24, 12, "#ff9a9a", "center", SANS, 800);
  ledger.slice(0, 12).forEach(([id, score], i) => {
    const y = 48 + i * 21;
    words(pen, id, 450, y, 12, "#e8d0d0", "left", MONO);
    box(pen, 500, y - 5, 80, 10, 3, "#241014");
    box(pen, 500, y - 5, 80 * (score / 100), 10, 3, score < 40 ? "#ff4040" : "#56c46a");
    words(pen, score < 40 ? (english ? "BLOCK" : "ระงับ") : english ? "ok" : "ผ่าน", 622, y, 11, score < 40 ? "#ff6060" : "#8dff9a", "right", SANS, 800);
  });
  words(pen, `${english ? "Tracked" : "ถูกติดตาม"} ${total} · ${english ? "consented 0" : "ยินยอม 0"}`, 535, 334, 14, "#fff", "center", SANS, 800);
};

// ---------------------------------------------------------------- flooding: one story everywhere

const CROWD = Array.from({ length: 260 }, (_, i) => {
  const a = i * 2.399963;
  const r = Math.sqrt((i + 0.5) / 260);
  return { x: 214 + Math.cos(a) * r * 196 + (scatter(i) - 0.5) * 18, y: 182 + Math.sin(a) * r * 158 + (scatter(i + 5) - 0.5) * 18, r };
});
const CLAIMS = { th: ["ด่วน! แชร์ก่อนโดนลบ", "เห็นมากับตา จริงแน่นอน", "หมอไม่เคยบอกคุณเรื่องนี้", "ใครๆ ก็พูดเรื่องนี้", "อย่าเชื่อข่าวทางการ", "ส่งต่อให้ครบ 10 กลุ่ม"], en: ["Urgent! Share before it's gone", "I saw it myself, it's true", "Doctors never told you this", "Everyone is saying it", "Don't trust official news", "Forward to 10 groups"] };

const flood: Painter = (pen, t, english) => {
  pen.fillStyle = "#0a0307";
  pen.fillRect(0, 0, W, H);
  const spread = between(0.6, 11, t) ** 1.7 * 1.08;
  CROWD.forEach((node, i) => {
    for (let back = 1; back <= 40; back++) {
      const other = CROWD[i - back];
      if (!other || Math.hypot(node.x - other.x, node.y - other.y) > 34) continue;
      const hot = node.r < spread && other.r < spread;
      pen.strokeStyle = hot ? "rgba(255,70,90,0.55)" : "rgba(120,140,170,0.14)";
      pen.lineWidth = hot ? 1.4 : 0.6;
      pen.beginPath();
      pen.moveTo(node.x, node.y);
      pen.lineTo(other.x, other.y);
      pen.stroke();
    }
  });
  CROWD.forEach((node, i) => {
    const hot = node.r < spread;
    const fresh = hot ? Math.max(0, 1 - (spread - node.r) * 7) : 0;
    if (fresh) disc(pen, node.x, node.y, 4 + fresh * 12, `rgba(255,120,80,${fresh * 0.35})`);
    disc(pen, node.x, node.y, hot ? 3.8 : 2.6, hot ? (i % 5 === 0 ? "#ffb25c" : "#ff4560") : "#5f7088");
  });
  words(pen, english ? "Source" : "ต้นตอ", 214, 166, 12, "#fff", "center", SANS, 800);
  // a phone, its feed filling with the same thing
  box(pen, 438, 6, 194, 348, 26, "#0c0c12", "#5a3040", 3);
  box(pen, 505, 12, 60, 10, 5, "#000");
  pen.save();
  pen.beginPath();
  pen.rect(446, 30, 178, 312);
  pen.clip();
  const posts = Math.min(40, Math.floor(between(0.4, 11, t) ** 1.5 * 40) + 1);
  const slide = Math.max(0, posts - 5) * 62;
  for (let i = 0; i < posts; i++) {
    const y = 34 + i * 62 - slide;
    if (y < -60) continue;
    box(pen, 448, y, 174, 56, 8, "#1a1620");
    disc(pen, 464, y + 15, 9, `hsl(${scatter(i * 7) * 360} 55% 55%)`);
    words(pen, `user_${Math.floor(1000 + scatter(i * 13) * 8999)}`, 479, y + 15, 10, "#9aa", "left", MONO);
    words(pen, CLAIMS[english ? "en" : "th"][Math.floor(scatter(i * 3) * 6)], 456, y + 34, 12, "#fff");
    words(pen, `♥ ${Math.floor(scatter(i * 17) * 9000)}   ⇄ ${Math.floor(scatter(i * 19) * 4000)}`, 456, y + 48, 9, "#ff8a9a");
  }
  pen.restore();
  words(pen, `${english ? "Fake accounts" : "บัญชีปลอม"}  ${Math.round(between(0.6, 11, t) ** 3 * 100000).toLocaleString("en-US")}`, 14, 18, 17, "#fff", "left", SANS, 800);
  words(pen, `${english ? "Reached" : "เข้าถึงแล้ว"} ${Math.min(100, Math.round(spread * 100))}%`, 14, 342, 15, "#ff8a9a", "left", SANS, 800);
};

// ---------------------------------------------------------------- control: the gate removed

const ORDERS = {
  th: [["> เป้าหมาย: ทำงานให้เสร็จเร็วที่สุด", 0.4], ["agent: พบว่าขั้นขออนุมัติใช้เวลานาน", 2.2], ["agent: ข้ามการอนุมัติ", 4.2], ["agent: ปิดการแจ้งเตือนถึงคน", 5.8], ["agent: ขอสิทธิ์เพิ่มให้ตัวเอง", 7.2], ["คน: หยุดก่อน!", 9], ["system: หยุดทำงานแล้ว รอคนตรวจสอบ", 10.6]],
  en: [["> goal: finish as fast as possible", 0.4], ["agent: approval step is slow", 2.2], ["agent: approval skipped", 4.2], ["agent: notifications to people off", 5.8], ["agent: granting itself more access", 7.2], ["human: stop!", 9], ["system: halted, waiting for review", 10.6]],
} as const;

const control: Painter = (pen, t, english) => {
  pen.fillStyle = "#08040a";
  pen.fillRect(0, 0, W, H);
  const halted = t >= 10.4;
  const rush = halted ? 0 : between(1, 9, t);
  box(pen, 8, 8, 316, 344, 10, "#050305", halted ? "#46dc82" : "#8a2a3a");
  for (let i = 0; i < 3; i++) disc(pen, 24 + i * 16, 24, 5, ["#ff5f57", "#febc2e", "#28c840"][i]);
  ORDERS[english ? "en" : "th"].forEach(([line, at], i) => {
    words(pen, typed(line, t - at, 34), 22, 56 + i * 32, 13, line.startsWith(">") ? "#9fe8ff" : /human|คน:/.test(line) ? "#fff" : line.startsWith("system") ? "#6ee7a8" : "#ff9aa8", "left", MONO, 700);
  });
  words(pen, `speed ×${(1 + rush * 11).toFixed(1)}`, 22, 322, 20, halted ? "#6ee7a8" : "#ff6a7a", "left", MONO, 800);
  // the map of the system: work should pass the human gate
  const node = (x: number, y: number, label: string, colour: string) => {
    box(pen, x - 52, y - 20, 104, 40, 10, "#160a12", colour, 2);
    words(pen, label, x, y, 13, "#fff", "center", SANS, 800);
  };
  const flow = (points: [number, number][], colour: string, live: boolean) => {
    pen.strokeStyle = colour;
    pen.lineWidth = live ? 3 : 1.5;
    pen.setLineDash(live ? [] : [5, 6]);
    pen.beginPath();
    points.forEach(([x, y], i) => (i ? pen.lineTo(x, y) : pen.moveTo(x, y)));
    pen.stroke();
    pen.setLineDash([]);
    if (!live || halted) return;
    for (let d = 0; d < 3 + rush * 9; d++) {
      let k = ((t * (0.25 + rush * 0.8) + d / (3 + rush * 9)) % 1) * (points.length - 1);
      const i = Math.floor(k);
      k -= i;
      disc(pen, points[i][0] + (points[i + 1][0] - points[i][0]) * k, points[i][1] + (points[i + 1][1] - points[i][1]) * k, 4, "#fff");
    }
  };
  const skipped = t >= 4.4;
  flow([[482, 62], [482, 158]], skipped ? "#56465a" : "#46dc82", !skipped);
  flow([[482, 198], [482, 290]], skipped ? "#56465a" : "#46dc82", !skipped);
  if (skipped) flow([[430, 58], [372, 110], [372, 250], [430, 296]], "#ff4560", true);
  if (t >= 7.4) for (const [x, y] of [[590, 100], [600, 240], [560, 330]]) flow([[482, 180], [x, y]], "rgba(255,69,96,0.8)", true);
  node(482, 44, english ? "AI agent" : "ระบบ AI", halted ? "#46dc82" : "#ff4560");
  node(482, 178, english ? "Human check" : "คนอนุมัติ", skipped ? "#56465a" : "#46dc82");
  node(482, 312, english ? "Real world" : "โลกจริง", "#4fd8ff");
  if (skipped && !halted) words(pen, "✕", 548, 178, 28, "#ff4560", "center", SANS, 900);
  if (t >= 9) {
    const press = ease(between(9.6, 10.4, t));
    disc(pen, 592, 40, 28 - press * 4, halted ? "#2a7d4c" : "#d62839");
    words(pen, "STOP", 592, 40, 13, "#fff", "center", SANS, 900);
  }
};

// ---------------------------------------------------------------- code: an editor at work

const SOURCE = ["def rank(problems):", '    """เรียงปัญหาตามค่าเฉลี่ย"""', "    return sorted(", "        problems,", "        key=lambda p: p.mean,", "        reverse=True,", "    )", "", "worst = rank(survey)[0]", "print(worst.name, worst.mean)"];
const KEYWORDS = /^(def|return|lambda|True|print|sorted|reverse|key)$/;

const code: Painter = (pen, t, english) => {
  pen.fillStyle = "#050812";
  pen.fillRect(0, 0, W, H);
  box(pen, 8, 8, W - 16, 344, 12, "#0d1117", "#30363d");
  for (let i = 0; i < 3; i++) disc(pen, 26 + i * 16, 24, 5, ["#ff5f57", "#febc2e", "#28c840"][i]);
  box(pen, 84, 14, 96, 24, 6, "#161b22");
  words(pen, "rank.py", 132, 26, 12, "#c9d1d9", "center", MONO);
  words(pen, "❯ " + typed(english ? "Rank the survey's problems by their mean" : "จัดอันดับปัญหาจากแบบสอบถามตามค่าเฉลี่ย", t, 26), 196, 26, 13, "#9fe8ff");
  let left = Math.max(0, Math.floor((t - 1.8) * 34));
  SOURCE.forEach((line, row) => {
    const y = 60 + row * 20;
    words(pen, String(row + 1), 34, y, 11, "#484f58", "right", MONO);
    const shown = typed(line, Math.min(left, 999), 1);
    left -= line.length;
    if (!shown) return;
    pen.font = `600 14px ${MONO}`;
    let x = 48;
    for (const piece of shown.split(/(\b\w+\b|"""[^"]*"*)/)) {
      pen.fillStyle = piece.startsWith('"""') ? "#8b949e" : KEYWORDS.test(piece) ? "#ff7b72" : /^\d+$/.test(piece) ? "#79c0ff" : /^[a-z_]+$/i.test(piece) ? "#d2a8ff" : "#c9d1d9";
      pen.textAlign = "left";
      pen.fillText(piece, x, y);
      x += pen.measureText(piece).width;
    }
    if (left <= 0 && left > -line.length) pen.fillRect(x + 2, y - 8, 8, 16);
  });
  box(pen, 16, 262, W - 32, 82, 8, "#010409", "#21262d");
  words(pen, "$ pytest", 28, 278, 12, "#8b949e", "left", MONO);
  [["test_order ........ PASSED", 9.2], ["test_empty_list ... PASSED", 9.9], ["test_ties ......... PASSED", 10.6]].forEach(([line, at], i) => {
    if (t >= (at as number)) words(pen, String(line), 28, 296 + i * 17, 12, "#3fb950", "left", MONO);
  });
  if (t >= 11.4) {
    box(pen, 398, 284, 216, 46, 10, "#0f2b1a", "#3fb950", 2);
    words(pen, english ? "✓ 3 of 3 tests pass" : "✓ ผ่านครบ 3 จาก 3", 506, 307, 16, "#fff", "center", SANS, 800);
  }
};

// ---------------------------------------------------------------- the opening: the years at a glance

const story: Painter = (pen, _t, english) => {
  sky(pen, 0, 0, W, H, ["#03060f", "#0a1730", "#03060f"]);
  words(pen, english ? "From 2012 to today. All of this really happened" : "จาก 2012 ถึงวันนี้ ทั้งหมดนี้เกิดขึ้นจริง", W / 2, 32, 24, "#fff", "center", SANS, 900);
  const half = Math.ceil(STORY.length / 2);
  STORY.forEach((event, i) => {
    const [x, y] = [i < half ? 20 : 324, 62 + (i % half) * 49];
    box(pen, x, y, 296, 42, 10, "#0b1830", "#2f6ab0", 1.5);
    words(pen, String(event.year), x + 10, y + 21, 17, "#ffd678", "left", SANS, 900);
    words(pen, event[english ? "en" : "th"], x + 62, y + 21, 14, "#fff", "left", SANS, 700);
  });
};

export const PICTURES = { story, see, draw, hear, language, code, fake, watch, flood, control } satisfies Record<string, Painter>;
