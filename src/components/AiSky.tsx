"use client";

import { useEffect, useRef } from "react";
import { scatter } from "@/aishow";

type Pen = CanvasRenderingContext2D;
const TAU = Math.PI * 2;

function glow(pen: Pen, x: number, y: number, r: number, inner: string, outer = "rgba(0,0,0,0)") {
  const fill = pen.createRadialGradient(x, y, 0, x, y, r);
  fill.addColorStop(0, inner);
  fill.addColorStop(1, outer);
  pen.fillStyle = fill;
  pen.fillRect(x - r, y - r, r * 2, r * 2);
}

function disc(pen: Pen, x: number, y: number, r: number, fill: string | CanvasGradient) {
  pen.fillStyle = fill;
  pen.beginPath();
  pen.arc(x, y, r, 0, TAU);
  pen.fill();
}

/** faint clouds of gas and a river of stars */
function deep(pen: Pen, w: number, h: number, seed: number, hues: number[]) {
  const size = Math.max(w, h);
  pen.globalCompositeOperation = "lighter";
  // the clouds gather along a slanting band, a different one for every scene
  const from = h * (0.1 + scatter(seed) * 0.8);
  const to = h * (0.1 + scatter(seed + 1) * 0.8);
  for (let i = 0; i < 90; i++) {
    const along = scatter(seed + i * 3);
    const x = along * w + (scatter(seed + i * 5) - 0.5) * size * 0.2;
    const y = from + (to - from) * along + (scatter(seed + i * 7) - 0.5) * size * 0.34;
    const hue = hues[i % hues.length];
    glow(pen, x, y, size * (0.03 + scatter(seed + i * 11) ** 2 * 0.2), `hsla(${hue}, 85%, 55%, ${0.008 + scatter(seed + i) * 0.022})`);
  }
  const stars = Math.min(2600, Math.round((w * h) / 520));
  for (let i = 0; i < stars; i++) {
    // two in five crowd into the band
    const along = scatter(i + seed * 9);
    const inBand = i % 5 < 2;
    const x = along * w;
    const y = inBand ? from + (to - from) * along + (scatter(i + 41) - 0.5) * scatter(i + 77) * size * 0.3 : scatter(i + 13) * h;
    const r = 0.25 + scatter(i + 29) ** 6 * 1.7;
    disc(pen, x, y, r, `hsla(${i % 7 ? 215 : 40}, ${i % 3 ? 70 : 20}%, ${72 + scatter(i) * 28}%, ${0.15 + scatter(i + 5) * 0.45})`);
  }
  pen.globalCompositeOperation = "source-over";
}

/** a banded giant lit from one side, with its air glowing and a ring that passes behind and in front */
function planet(pen: Pen, x: number, y: number, r: number, seed: number, hue: number, ringed: boolean, light: number) {
  const ring = (front: boolean) => {
    if (!ringed) return;
    pen.save();
    pen.translate(x, y);
    pen.rotate(-0.38);
    for (let i = 0; i < 22; i++) {
      pen.strokeStyle = `hsla(${hue + 20}, 70%, ${60 + (i % 4) * 9}%, ${i % 6 === 3 ? 0.04 : 0.12 + scatter(seed + i) * 0.3})`;
      pen.lineWidth = r * 0.028;
      pen.beginPath();
      pen.ellipse(0, 0, r * (1.35 + i * 0.033), r * (0.34 + i * 0.0083), 0, front ? 0 : Math.PI, front ? Math.PI : TAU);
      pen.stroke();
    }
    pen.restore();
  };
  glow(pen, x, y, r * 1.7, `hsla(${hue}, 90%, 62%, 0.1)`);
  ring(false);
  pen.save();
  pen.beginPath();
  pen.arc(x, y, r, 0, TAU);
  pen.clip();
  disc(pen, x, y, r, `hsl(${hue}, 55%, 34%)`);
  pen.translate(x, y);
  pen.rotate(-0.38);
  for (let i = 0; i < 26; i++) {
    pen.fillStyle = `hsla(${hue + (scatter(seed + i) - 0.5) * 60}, 65%, ${28 + scatter(seed + i * 3) * 42}%, 0.6)`;
    pen.beginPath();
    pen.ellipse(0, -r + (i / 25) * r * 2, r * 1.2, r * (0.02 + scatter(seed + i * 7) * 0.07), (scatter(i) - 0.5) * 0.08, 0, TAU);
    pen.fill();
  }
  pen.rotate(0.38);
  // day on one side, night on the other
  const shade = pen.createRadialGradient(light * r * 0.55, -r * 0.5, r * 0.1, light * r * 0.2, -r * 0.15, r * 1.55);
  shade.addColorStop(0, "rgba(255,245,225,0.16)");
  shade.addColorStop(0.35, "rgba(0,0,0,0)");
  shade.addColorStop(0.75, "rgba(1,3,12,0.82)");
  shade.addColorStop(1, "rgba(1,3,12,0.96)");
  disc(pen, 0, 0, r, shade);
  pen.restore();
  pen.strokeStyle = `hsla(${hue}, 60%, 70%, 0.28)`;
  pen.lineWidth = Math.max(1, r * 0.012);
  pen.beginPath();
  pen.arc(x, y, r, light > 0 ? -2.1 : -2.9, light > 0 ? -0.2 : -1);
  pen.stroke();
  ring(true);
}

/** for the dark side: a black hole swallowing a disc of fire */
function hole(pen: Pen, x: number, y: number, r: number, seed: number) {
  glow(pen, x, y, r * 3.2, "rgba(255,80,40,0.12)");
  const sheet = (front: boolean) => {
    pen.save();
    pen.globalCompositeOperation = "lighter";
    pen.translate(x, y);
    pen.rotate(-0.28);
    for (let i = 0; i < 46; i++) {
      pen.strokeStyle = `hsla(${8 + (1 - i / 45) * 40}, 100%, ${72 - i * 0.7}%, ${0.17 * (1 - i / 52) * (0.4 + scatter(seed + i) * 0.6)})`;
      pen.lineWidth = r * 0.05;
      pen.beginPath();
      pen.ellipse(0, 0, r * (1.15 + i * 0.045), r * (0.24 + i * 0.012), 0, front ? 0 : Math.PI, front ? Math.PI : TAU);
      pen.stroke();
    }
    pen.restore();
  };
  sheet(false);
  // light from behind is bent over and under the hole
  pen.save();
  pen.shadowColor = "#ff7a30";
  pen.shadowBlur = r * 0.15;
  for (const [reach, width, alpha] of [[1.08, 0.07, 0.45], [1.24, 0.035, 0.22], [1.4, 0.02, 0.12]]) {
    pen.strokeStyle = `rgba(255,200,130,${alpha})`;
    pen.lineWidth = r * width;
    pen.beginPath();
    pen.arc(x, y, r * reach, 0, TAU);
    pen.stroke();
  }
  pen.restore();
  disc(pen, x, y, r, "#000");
  sheet(true);
}

function paint(pen: Pen, w: number, h: number, at: number, dark: boolean) {
  const seed = at * 131 + 7;
  pen.fillStyle = dark ? "#030001" : "#000104";
  pen.fillRect(0, 0, w, h);
  deep(pen, w, h, seed, dark ? [350, 12, 28, 320] : [[220, 262, 195], [255, 305, 215], [190, 225, 165], [232, 280, 35]][at % 4]);
  // the great body stands to one side, out of the way of the words, and changes sides from scene to scene
  const side = at % 2 ? -1 : 1;
  const small = Math.min(w, h);
  const x = w * (side > 0 ? 0.94 : 0.06);
  const y = h * (0.22 + scatter(seed + 99) * 0.56);
  if (dark) hole(pen, x, y, small * 0.13, seed);
  else planet(pen, x, y, small * (0.2 + scatter(seed + 3) * 0.12), seed, [212, 28, 268, 176, 340][at % 5], at % 3 !== 2, -side);
  // a far moon on the other side
  planet(pen, w * (side > 0 ? 0.09 : 0.91), h * (0.12 + scatter(seed + 8) * 0.7), small * 0.035, seed + 5, dark ? 12 : 225, false, side);
  // night over everything, so the page stays very dark
  pen.fillStyle = "rgba(0,0,0,0.52)";
  pen.fillRect(0, 0, w, h);
  // a dimmer lane down the middle, where the reading is
  const lane = pen.createLinearGradient(0, 0, w, 0);
  const half = Math.min(0.5, 460 / w);
  lane.addColorStop(Math.max(0, 0.5 - half - 0.1), "rgba(2,4,12,0)");
  lane.addColorStop(Math.max(0, 0.5 - half + 0.05), "rgba(2,4,12,0.62)");
  lane.addColorStop(Math.min(1, 0.5 + half - 0.05), "rgba(2,4,12,0.62)");
  lane.addColorStop(Math.min(1, 0.5 + half + 0.1), "rgba(2,4,12,0)");
  pen.fillStyle = lane;
  pen.fillRect(0, 0, w, h);
}

/** the space behind the AI show: painted once for each scene, and still, so nothing pulls the eye from the words */
export function AiSky({ at, dark }: { at: number; dark: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const draw = () => {
      const sheet = canvas.current!;
      const ratio = Math.min(2, devicePixelRatio || 1);
      const [w, h] = [sheet.clientWidth, sheet.clientHeight];
      sheet.width = Math.round(w * ratio);
      sheet.height = Math.round(h * ratio);
      const pen = sheet.getContext("2d")!;
      pen.setTransform(ratio, 0, 0, ratio, 0, 0);
      paint(pen, w, h, at, dark);
    };
    // the observer also calls once when the dialog opens, which happens after this runs
    const watch = new ResizeObserver(draw);
    watch.observe(canvas.current!);
    return () => watch.disconnect();
  }, [at, dark]);
  return <canvas ref={canvas} className="ai-sky" aria-hidden="true" />;
}
