// เหตุการณ์และตัวเลขจริงที่ฉาก “AI ทำอะไรได้” อ้างถึง ตรวจจากแหล่งที่ลิงก์ไว้เมื่อ 29 พ.ย. 2026
// ถ้าแก้ข้อความ ต้องเปิดแหล่งอ้างอิงตรวจอีกครั้ง ฉากที่ไม่มีข้อมูลที่ตรวจได้ไม่ใส่

import type { AiScene } from "./aishow.ts";

export interface Fact {
  /** the figure shown large */
  figure: { th: string; en: string };
  th: string;
  en: string;
  source: string;
  url: string;
}

/** the same checked events along the years, for the opening of the show */
export const STORY: { year: number; of: AiScene["id"]; th: string; en: string }[] = [
  { year: 2012, of: "see", th: "ก้าวกระโดดในการมองภาพ", en: "A leap in seeing" },
  { year: 2016, of: "plan", th: "ชนะเซียนหมากล้อม", en: "Beats a Go champion" },
  { year: 2017, of: "language", th: "กำเนิด Transformer", en: "The Transformer" },
  { year: 2022, of: "hear", th: "ฟังเสียง 680,000 ชั่วโมง", en: "680,000 hours of sound" },
  { year: 2022, of: "draw", th: "ภาพจาก AI ชนะประกวด", en: "AI art wins a prize" },
  { year: 2023, of: "predict", th: "พยากรณ์ 10 วันในไม่ถึงนาที", en: "10-day forecast in a minute" },
  { year: 2024, of: "flood", th: "เสียงปลอมโทรหาผู้เลือกตั้ง", en: "A faked voice calls voters" },
  { year: 2024, of: "learn", th: "โนเบลฟิสิกส์เพื่อการเรียนรู้ของเครื่อง", en: "A Nobel for machine learning" },
  { year: 2024, of: "watch", th: "ฐานข้อมูลใบหน้าถูกปรับ", en: "A face database fined" },
  { year: 2025, of: "reason", th: "เหรียญทองคณิตโอลิมปิก", en: "Olympiad gold level" },
  { year: 2026, of: "code", th: "ข้อสอบแก้โค้ดเกือบเต็ม", en: "Near full marks at fixing code" },
  { year: 2026, of: "control", th: "รายงานนานาชาติเตือนให้จับตา", en: "World report: keep watch" },
];

const same = (text: string) => ({ th: text, en: text });

export const FACTS: Partial<Record<AiScene["id"], Fact>> = {
  see: {
    figure: { th: "15.3%", en: "15.3%" },
    th: "กันยายน 2012 AlexNet ชนะการแข่งจำแนกภาพ ImageNet ด้วยอัตราผิด (top-5) 15.3% ดีกว่าอันดับสองกว่า 10.8 จุด",
    en: "In September 2012 AlexNet won the ImageNet picture contest with a 15.3% top-5 error, over 10.8 points ahead of the runner-up",
    source: "Wikipedia: AlexNet",
    url: "https://en.wikipedia.org/wiki/AlexNet",
  },
  learn: {
    figure: { th: "โนเบล 2024", en: "Nobel 2024" },
    th: "โนเบลฟิสิกส์ 2024 มอบให้ John Hopfield และ Geoffrey Hinton สำหรับการค้นพบพื้นฐานที่ทำให้เครื่องเรียนรู้ด้วยโครงข่ายประสาทเทียมได้",
    en: "The 2024 Physics Nobel went to John Hopfield and Geoffrey Hinton for foundational discoveries enabling machine learning with neural networks",
    source: "Wikipedia: Geoffrey Hinton",
    url: "https://en.wikipedia.org/wiki/Geoffrey_Hinton",
  },
  plan: {
    figure: same("4–1"),
    th: "มีนาคม 2016 AlphaGo ชนะอีเซดอล เซียนหมากล้อมระดับโลก",
    en: "In March 2016 AlphaGo beat Lee Sedol, a world-class Go player",
    source: "Google DeepMind",
    url: "https://deepmind.google/research/breakthroughs/alphago/",
  },
  hear: {
    figure: { th: "680,000 ชม.", en: "680,000 h" },
    th: "งานวิจัยปี 2022 ฝึกโมเดลถอดเสียงด้วยข้อมูลเสียงหลายภาษารวม 680,000 ชั่วโมง",
    en: "A 2022 study trained speech models on 680,000 hours of multilingual data",
    source: "Radford et al., arXiv 2212.04356",
    url: "https://arxiv.org/abs/2212.04356",
  },
  language: {
    figure: same("2017"),
    th: "บทความ “Attention Is All You Need” เสนอโครงสร้าง Transformer ที่ให้โมเดลดูว่าคำไหนเกี่ยวกับคำไหน",
    en: "The paper “Attention Is All You Need” proposed the Transformer, which weighs how words relate",
    source: "arXiv 1706.03762",
    url: "https://arxiv.org/abs/1706.03762",
  },
  code: {
    figure: { th: "60% → เกือบ 100%", en: "60% → near 100%" },
    th: "คะแนนบนชุดทดสอบแก้โค้ด SWE-bench Verified เพิ่มขึ้นภายในปีเดียว",
    en: "Scores on the SWE-bench Verified coding test rose within a single year",
    source: "Stanford AI Index 2026",
    url: "https://hai.stanford.edu/ai-index/2026-ai-index-report",
  },
  draw: {
    figure: same("2022"),
    th: "ภาพที่สร้างด้วย Midjourney ของ Jason Allen ชนะรุ่นศิลปินหน้าใหม่ หมวดศิลปะดิจิทัล ในงานประกวดของรัฐโคโลราโด จนเกิดข้อถกเถียง",
    en: "Jason Allen's Midjourney image won the emerging-artist digital art division at the Colorado State Fair, and stirred debate",
    source: "Wikipedia",
    url: "https://en.wikipedia.org/wiki/Th%C3%A9%C3%A2tre_D%27op%C3%A9ra_Spatial",
  },
  reason: {
    figure: same("35 / 42"),
    th: "กรกฎาคม 2025 Gemini Deep Think ทำคณิตศาสตร์โอลิมปิกระหว่างประเทศได้ 5 จาก 6 ข้อ ระดับเหรียญทอง ตรวจโดยกรรมการของการแข่งขัน",
    en: "In July 2025 Gemini Deep Think solved 5 of 6 International Mathematical Olympiad problems, gold-medal level, graded by IMO coordinators",
    source: "Google DeepMind",
    url: "https://deepmind.google/discover/blog/advanced-version-of-gemini-with-deep-think-officially-achieves-gold-medal-standard-at-the-international-mathematical-olympiad/",
  },
  predict: {
    figure: { th: "< 1 นาที", en: "< 1 minute" },
    th: "GraphCast (2023) พยากรณ์อากาศ 10 วันได้ในไม่ถึงนาที และแม่นกว่าระบบ HRES ในตัวชี้วัดทดสอบกว่า 90%",
    en: "GraphCast (2023) makes a 10-day forecast in under a minute, more accurate than HRES on over 90% of test targets",
    source: "Google DeepMind",
    url: "https://deepmind.google/discover/blog/graphcast-ai-model-for-faster-and-more-accurate-global-weather-forecasting/",
  },
  fake: {
    figure: { th: "≈ 25 ล้านดอลลาร์", en: "≈ US$25M" },
    th: "บริษัท Arup เสียเงินที่สำนักงานฮ่องกง หลังพนักงานถูกหลอกด้วยภาพและเสียงที่ AI สร้างเลียนแบบผู้บริหาร",
    en: "Arup lost it at its Hong Kong office after AI-made video and audio posing as senior officials deceived an employee",
    source: "Wikipedia: Arup Group",
    url: "https://en.wikipedia.org/wiki/Arup_Group",
  },
  watch: {
    figure: { th: "30.5 ล้านยูโร", en: "€30.5M" },
    th: "กันยายน 2024 หน่วยงานคุ้มครองข้อมูลของเนเธอร์แลนด์ปรับ Clearview AI เรื่องฐานข้อมูลใบหน้าที่ผิดกฎหมาย",
    en: "In September 2024 the Dutch data watchdog fined Clearview AI over what it called an illegal face database",
    source: "Wikipedia: Clearview AI",
    url: "https://en.wikipedia.org/wiki/Clearview_AI",
  },
  flood: {
    figure: { th: "6 ล้านดอลลาร์", en: "US$6M" },
    th: "มกราคม 2024 มีโทรศัพท์อัตโนมัติใช้เสียง AI คล้ายประธานาธิบดีไบเดน ชวนไม่ให้ไปเลือกตั้งขั้นต้น ผู้อยู่เบื้องหลังถูก FCC สั่งปรับ",
    en: "In January 2024 AI robocalls sounding like President Biden urged voters to skip a primary; the FCC fined the man behind them",
    source: "Wikipedia",
    url: "https://en.wikipedia.org/wiki/2024_New_Hampshire_Democratic_presidential_primary",
  },
  control: {
    figure: { th: "กุมภาพันธ์ 2026", en: "Feb 2026" },
    th: "รายงานความปลอดภัย AI นานาชาติระบุว่าระบบปัจจุบันยังไม่มีความสามารถพอจะก่อความเสี่ยงสูญเสียการควบคุม แต่กำลังดีขึ้นในด้านที่เกี่ยวข้อง เช่น การทำงานเองโดยอัตโนมัติ",
    en: "The International AI Safety Report says current systems cannot yet pose loss-of-control risks, but are improving in relevant areas such as autonomous operation",
    source: "International AI Safety Report 2026",
    url: "https://internationalaisafetyreport.org/publication/international-ai-safety-report-2026",
  },
};

/** further checked events of a scene, shown under the first */
export const MORE: Partial<Record<AiScene["id"], Fact[]>> = {
  predict: [{
    figure: { th: "โนเบล 2024", en: "Nobel 2024" },
    th: "โนเบลเคมี 2024 ครึ่งหนึ่งมอบให้ Demis Hassabis และ John Jumper เรื่องการทำนายโครงสร้างโปรตีน อีกครึ่งให้ David Baker",
    en: "Half the 2024 Chemistry Nobel went to Demis Hassabis and John Jumper for predicting protein structures, half to David Baker",
    source: "Wikipedia: John Jumper",
    url: "https://en.wikipedia.org/wiki/John_M._Jumper",
  }, {
    figure: { th: "260 ล้าน+", en: "260M+" },
    th: "ฐานข้อมูล AlphaFold เปิดให้ดูโครงสร้างโปรตีนที่ AI ทำนายมากกว่า 260 ล้านรายการ",
    en: "The AlphaFold database offers over 260 million predicted protein structures",
    source: "AlphaFold DB",
    url: "https://alphafold.ebi.ac.uk/",
  }],
  plan: [{
    figure: { th: "100–0", en: "100–0" },
    th: "ตุลาคม 2017 AlphaGo Zero ที่ฝึกด้วยการเล่นกับตัวเอง ชนะรุ่นที่เคยชนะอีเซดอล 100 ต่อ 0 หลังฝึกสามวัน",
    en: "In October 2017 AlphaGo Zero, trained by playing itself, beat the version that beat Lee Sedol 100 to 0 after three days",
    source: "Google DeepMind",
    url: "https://deepmind.google/discover/blog/alphago-zero-starting-from-scratch/",
  }],
  reason: [{
    figure: { th: "3½–2½", en: "3½–2½" },
    th: "พฤษภาคม 1997 คอมพิวเตอร์ Deep Blue ของ IBM ชนะแชมป์หมากรุกโลก Garry Kasparov",
    en: "In May 1997 IBM's Deep Blue beat world chess champion Garry Kasparov",
    source: "Wikipedia",
    url: "https://en.wikipedia.org/wiki/Deep_Blue_versus_Garry_Kasparov",
  }],
  language: [{
    figure: { th: "100 ล้านคน", en: "100M users" },
    th: "ChatGPT เปิดตัว 30 พฤศจิกายน 2022 และมีผู้ใช้รายเดือนถึง 100 ล้านคนในสองเดือน",
    en: "ChatGPT launched on 30 November 2022 and reached 100 million monthly users in two months",
    source: "Wikipedia: ChatGPT",
    url: "https://en.wikipedia.org/wiki/ChatGPT",
  }],
  code: [{
    figure: { th: "88%", en: "88%" },
    th: "ปี 2025 องค์กรที่ถูกสำรวจ 88% รายงานว่าใช้ AI",
    en: "In 2025, 88% of surveyed organisations reported using AI",
    source: "Stanford AI Index 2026",
    url: "https://hai.stanford.edu/ai-index/2026-ai-index-report",
  }],
  watch: [{
    figure: { th: "2 ก.พ. 2025", en: "2 Feb 2025" },
    th: "กฎหมาย AI ของสหภาพยุโรปห้ามกวาดเก็บภาพใบหน้าจากอินเทอร์เน็ตหรือกล้องวงจรปิดแบบไม่เลือก เพื่อสร้างฐานข้อมูลจดจำใบหน้า มีผลตั้งแต่วันนี้",
    en: "Since then the EU AI Act has banned untargeted scraping of faces from the internet or CCTV to build recognition databases",
    source: "EU AI Act, Article 5",
    url: "https://artificialintelligenceact.eu/article/5/",
  }],
  control: [{
    figure: { th: "28 ประเทศ + EU", en: "28 states + EU" },
    th: "พฤศจิกายน 2023 ปฏิญญาเบลตช์ลีย์ว่าด้วยความปลอดภัยของ AI ได้รับความเห็นชอบจาก 28 ประเทศและสหภาพยุโรป",
    en: "In November 2023 the Bletchley Declaration on AI safety was agreed by 28 countries and the European Union",
    source: "GOV.UK",
    url: "https://www.gov.uk/government/publications/ai-safety-summit-2023-the-bletchley-declaration/the-bletchley-declaration-by-countries-attending-the-ai-safety-summit-1-2-november-2023",
  }],
};

/** the page of astonishing things, each checked at its source */
export const WOW: Fact[] = [
  { figure: { th: "2.2 ล้าน", en: "2.2M" }, th: "AI ทำนายผลึกวัสดุใหม่ 2.2 ล้านแบบ ในนั้น 380,000 แบบเสถียรที่สุด (ผลจากการคำนวณ) เมื่อพฤศจิกายน 2023", en: "AI predicted 2.2 million new crystals, 380,000 of them the most stable (computed results), November 2023", source: "Google DeepMind: GNoME", url: "https://deepmind.google/discover/blog/millions-of-new-materials-discovered-with-deep-learning/" },
  { figure: { th: "100 ล้าน+", en: "100M+" }, th: "นักวิจัย MIT ใช้ AI พบว่าสาร halicin ฆ่าแบคทีเรียได้ แล้วให้โมเดลคัดกรองโมเลกุลต่ออีกกว่า 100 ล้านชนิด (2020)", en: "MIT researchers used AI to find that halicin kills bacteria, then had the model screen over 100 million more molecules (2020)", source: "MIT News", url: "https://news.mit.edu/2020/artificial-intelligence-identifies-new-antibiotic-0220" },
  { figure: { th: "2,000+ ตัวอักษร", en: "2,000+ letters" }, th: "ทีมสามคนใช้ AI อ่านม้วนหนังสือที่ไหม้เป็นถ่านจากภูเขาไฟวิสุเวียสโดยไม่ต้องคลี่ ได้ราว 5% ของม้วน และรับรางวัล 700,000 ดอลลาร์ (ประกาศ 2024)", en: "A team of three used AI to read a scroll charred by Vesuvius without unrolling it, about 5% of it, and won $700,000 (announced 2024)", source: "Vesuvius Challenge", url: "https://scrollprize.org/grandprize" },
  { figure: { th: "47 แทน 49", en: "47, not 49" }, th: "AlphaTensor พบวิธีคูณเมทริกซ์ 4×4 ที่คูณเพียง 47 ครั้ง ดีกว่าวิธีปี 1969 ที่คูณ 49 ครั้ง ใช้ได้กับเลขแบบมอด 2 (2022)", en: "AlphaTensor found a way to multiply 4×4 matrices in 47 multiplications, beating the 1969 method's 49, in mod-2 arithmetic (2022)", source: "Wikipedia: Matrix multiplication", url: "https://en.wikipedia.org/wiki/Matrix_multiplication_algorithm" },
  { figure: { th: "คุมพลาสมา", en: "Plasma" }, th: "AI ควบคุมพลาสมาในเครื่องทดลองนิวเคลียร์ฟิวชันของจริงที่เมืองโลซานน์ได้ (กุมภาพันธ์ 2022)", en: "AI controlled the plasma inside a real nuclear fusion experiment in Lausanne (February 2022)", source: "Google DeepMind", url: "https://deepmind.google/discover/blog/accelerating-fusion-science-through-learned-plasma-control/" },
  { figure: { th: "ชนะแชมป์", en: "Beat champions" }, th: "โดรนที่บินเองชื่อ Swift ชนะนักแข่งโดรนระดับแชมป์สามคนในหลายรอบ แต่ยังพลาดเมื่อสภาพต่างจากที่ฝึก (เผยแพร่ 2023)", en: "The self-flying drone Swift won several races against three champion pilots, though it failed when conditions differed from training (published 2023)", source: "University of Zurich", url: "https://www.news.uzh.ch/en/articles/media/2023/Drone-race.html" },
  { figure: { th: "97%", en: "97%" }, th: "ชายที่ป่วยเป็นโรค ALS กลับมาสื่อสารด้วยเสียงได้ผ่านอุปกรณ์ฝังในสมอง ระบบแปลสัญญาณสมองเป็นคำพูดแม่นถึง 97% (2024)", en: "A man with ALS spoke again through a brain implant that turned brain signals into speech with up to 97% accuracy (2024)", source: "UC Davis Health", url: "https://health.ucdavis.edu/news/headlines/new-brain-computer-interface-allows-man-with-als-to-speak-again/2024/08" },
  { figure: { th: "140,000 เซลล์", en: "140,000 cells" }, th: "แผนที่สมองแมลงหวี่ครบทั้งสมอง ราว 140,000 เซลล์ประสาท กว่า 50 ล้านจุดเชื่อมต่อ สร้างด้วย AI โดยมีคนตรวจแก้ (2024)", en: "A wiring map of a whole fruit fly brain, about 140,000 neurons and over 50 million connections, built by AI and checked by people (2024)", source: "FlyWire", url: "https://flywire.ai/" },
];
