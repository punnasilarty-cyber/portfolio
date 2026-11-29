// ภาพจริงจาก Wikimedia Commons (ย่อขนาดแล้ว) ต้องแสดงชื่อผู้ถ่ายและสัญญาอนุญาตคู่กับภาพเสมอ
import type { AiScene } from "./aishow.ts";

export type Photo = { width: number; height: number; th: string; en: string; author: string; licence: string; licenceUrl: string; source: string };

export const PHOTOS: Partial<Record<AiScene["id"], Photo>> = {
  learn: {
    "width": 960,
    "height": 638,
    "th": "ช่างทำงานกับตู้เซิร์ฟเวอร์ที่ศูนย์คอมพิวเตอร์ NERSC การฝึกโมเดล AI ขนาดใหญ่ใช้เครื่องลักษณะนี้จำนวนมาก",
    "en": "A technician at a server rack in the NERSC computing centre. Training large AI models takes many machines of this kind",
    "author": "Derrick Coetzee",
    "licence": "CC0",
    "licenceUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Technician_with_laptop_working_on_server_rack_at_NERSC.jpg"
  },
  see: {
    "width": 960,
    "height": 640,
    "th": "รถขับเองของ Waymo บนถนนในเมืองเมาน์เทนวิว รถแบบนี้ต้อง “มองเห็น” ถนน คน และรถคันอื่น",
    "en": "A Waymo self-driving car in Mountain View. Such a car has to “see” the road, people and other cars",
    "author": "Grendelkhan",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Waymo_self-driving_car_front_view.gk.jpg"
  },
  reason: {
    "width": 720,
    "height": 960,
    "th": "ตู้เครื่อง Deep Blue ของ IBM ที่ตั้งแสดง คอมพิวเตอร์ที่ชนะแชมป์หมากรุกโลกในปี 1997",
    "en": "IBM's Deep Blue on display, the computer that beat the world chess champion in 1997",
    "author": "Erik Pitti",
    "licence": "CC BY 2.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/2.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Say_hello_to_Deep_Blue_(2586059148).jpg"
  },
  predict: {
    "width": 960,
    "height": 735,
    "th": "แบบจำลองโครงสร้างโปรตีนมนุษย์ ZNF555 ที่ AlphaFold ทำนาย (ภาพจากคอมพิวเตอร์ ไม่ใช่ภาพถ่าย)",
    "en": "AlphaFold's predicted structure of the human protein ZNF555 (a computer image, not a photograph)",
    "author": "ไม่ระบุผู้ทำ / unknown author",
    "licence": "CC BY 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:AlphaFold_ZNF555_Protein_Structure.png"
  },
  watch: {
    "width": 960,
    "height": 394,
    "th": "ห้องควบคุมกล้องวงจรปิดในที่สาธารณะ จอ 15 จอดูกล้อง 176 ตัว (ภาพประกอบ ต้นทางไม่ได้บอกว่าใช้ AI)",
    "en": "A public-space CCTV control room, 15 monitors for 176 cameras (for illustration: the source does not say AI is used)",
    "author": "Mark Yeomans",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:CCTV_control_room_monitor_wall.jpg"
  },
  control: {
    "width": 960,
    "height": 640,
    "th": "ป้ายการประชุมความปลอดภัย AI ที่เบลตช์ลีย์พาร์ก 1–2 พฤศจิกายน 2023",
    "en": "The sign of the AI Safety Summit at Bletchley Park, 1–2 November 2023",
    "author": "UK Government",
    "licence": "CC BY 2.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/2.0/",
    "source": "https://commons.wikimedia.org/wiki/File:UK_Government_hosts_AI_Summit_at_Bletchley_Park_(53302263013).jpg"
  },
};
