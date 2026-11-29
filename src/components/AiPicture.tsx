"use client";

import { useEffect, useRef } from "react";
import { H, PICTURES, W } from "@/ai-pictures";

const ABOUT: Record<keyof typeof PICTURES, { th: string; en: string }> = {
  story: { th: "เส้นเวลาปี 2012 ถึง 2026 ของเหตุการณ์สำคัญด้าน AI ที่มีที่มากำกับในฉากต่างๆ", en: "A line of years, 2012 to 2026, of the AI events cited in the scenes" },
  see: { th: "ภาพสระน้ำที่ถูกตีกรอบสิ่งของพร้อมค่าความมั่นใจ และตารางตัวเลขสีของภาพ", en: "A pond picture with its things boxed and scored, and the numbers behind the picture" },
  draw: { th: "ภาพดอกบัวยามเช้าค่อยๆ ปรากฏจากจุดรบกวนใน 50 ขั้น", en: "A lotus at dawn emerging from noise over 50 steps" },
  hear: { th: "คลื่นเสียงและสเปกโตรแกรมที่ถูกถอดเป็นคำทีละคำ", en: "A waveform and spectrogram turned into words one by one" },
  language: { th: "ประโยคถูกตัดเป็นชิ้น เส้นแสดงว่าคำไหนเกี่ยวกับคำไหน แล้วแปลเป็นภาษาอังกฤษ", en: "A sentence split into tokens, lines showing how they relate, then a translation" },
  code: { th: "หน้าต่างเขียนโค้ดที่โค้ดถูกพิมพ์ขึ้นและผ่านการทดสอบ", en: "An editor where code is written and passes its tests" },
  fake: { th: "ใบหน้าถูกจับจุดแล้วสร้างสำเนาที่พูดได้ พร้อมสายโทรหลอก", en: "A face mapped and copied into a talking fake, then a scam call" },
  watch: { th: "กล้องสี่ตัวติดป้ายและให้คะแนนคนเดินถนน", en: "Four cameras tagging and scoring people in the street" },
  flood: { th: "ข่าวเท็จแพร่ไปในเครือข่ายคนและเต็มหน้าฟีดโทรศัพท์", en: "A false story spreading through a network and filling a phone feed" },
  control: { th: "ระบบข้ามขั้นที่คนอนุมัติ จนคนต้องกดหยุด", en: "A system routing round the human check until someone presses stop" },
};

/** one of the lifelike moving pictures of the AI show, drawn for the moment t */
export function AiPicture({ name, t, english }: { name: keyof typeof PICTURES; t: number; english: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const sheet = canvas.current!;
    // as sharp as the screen it is shown on, within reason
    const ratio = Math.min(2, Math.max(1, (sheet.clientWidth * (devicePixelRatio || 1)) / W));
    if (sheet.width !== Math.round(W * ratio)) {
      sheet.width = Math.round(W * ratio);
      sheet.height = Math.round(H * ratio);
    }
    const pen = sheet.getContext("2d")!;
    pen.setTransform(ratio, 0, 0, ratio, 0, 0);
    PICTURES[name](pen, t, english);
  }, [name, t, english]);
  return <canvas ref={canvas} className="ai-picture" role="img" aria-label={ABOUT[name][english ? "en" : "th"]} />;
}
