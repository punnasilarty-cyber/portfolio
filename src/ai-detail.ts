// คำบรรยายทีละขั้นตามจังหวะของภาพ (บอกว่าตอนนี้เกิดอะไรขึ้นและทำไม) และคำศัพท์ของแต่ละฉาก
// อธิบายหลักการทั่วไปและสิ่งที่เห็นในภาพจำลอง ตัวเลขในภาพเป็นเรื่องสมมติ ข้อเท็จจริงจากแหล่งอ้างอิงอยู่ใน ai-facts.ts

import type { AiScene } from "./aishow.ts";

export interface Beat {
  /** seconds into the scene when this step begins */
  at: number;
  th: [title: string, what: string];
  en: [title: string, what: string];
}
export interface Term {
  th: [word: string, meaning: string];
  en: [word: string, meaning: string];
}

const b = (at: number, th: Beat["th"], en: Beat["en"]): Beat => ({ at, th, en });
const term = (th: Term["th"], en: Term["en"]): Term => ({ th, en });

export const DETAIL: Partial<Record<AiScene["id"], { beats: Beat[]; terms: Term[] }>> = {
  learn: {
    beats: [
      b(0, ["รับตัวอย่าง", "จุดแต่ละจุดคือตัวอย่างหนึ่งชิ้นที่รู้คำตอบแล้วว่าเป็นกลุ่มวงกลมหรือกลุ่มสี่เหลี่ยม"], ["Take examples", "Each mark is one example whose answer is known: circle group or square group"]),
      b(1.5, ["ลองเดา", "เส้นสีขาวคือคำตอบแรกของโมเดล วางมั่วๆ จึงแยกผิดเยอะ"], ["Guess", "The white line is the model's first guess, badly placed, so many are wrong"]),
      b(3.5, ["วัดความผิดแล้วปรับ", "ทุกรอบ นับว่าผิดกี่จุด แล้วขยับความชันและตำแหน่งของเส้นทีละนิด"], ["Measure and adjust", "Each round counts the mistakes, then nudges the line's slope and place"]),
      b(9, ["ได้โมเดล", "ค่าสุดท้ายของเส้นคือสิ่งที่โมเดล “เรียนรู้” ใช้ตัดสินจุดใหม่ที่ไม่เคยเห็นได้"], ["A model", "The line's final values are what was learned; they judge points never seen"]),
    ],
    terms: [
      term(["โมเดล", "ชุดตัวเลขกับวิธีคำนวณที่เปลี่ยนข้อมูลเข้าเป็นคำตอบ"], ["Model", "Numbers and a calculation turning input into an answer"]),
      term(["การฝึก", "การปรับตัวเลขในโมเดลซ้ำๆ ให้ผิดน้อยลง"], ["Training", "Adjusting those numbers again and again to err less"]),
    ],
  },
  see: {
    beats: [
      b(0, ["ภาพเข้ามา", "สำหรับเครื่อง ภาพคือจุดสีเรียงกันเป็นตาราง ยังไม่รู้ว่าอะไรคืออะไร"], ["A picture arrives", "To the machine it is a grid of coloured dots, with no meaning yet"]),
      b(1.4, ["กวาดหาลักษณะ", "โครงข่ายตรวจขอบ สี และพื้นผิว แล้วรวมเป็นรูปทรงที่ใหญ่ขึ้นเป็นชั้นๆ"], ["Search for features", "The network picks out edges, colours and textures, building up to shapes"]),
      b(3.8, ["ตีกรอบและให้คะแนน", "แต่ละกรอบมีชื่อและค่าความมั่นใจ ยิ่งรูปร่างชัด คะแนนยิ่งสูง"], ["Box and score", "Each box gets a name and a confidence; clearer shapes score higher"]),
      b(6, ["ข้างหลังคือตัวเลข", "ตารางมุมขวาขยายจุดเล็กๆ บนภาพ เป็นค่าความสว่าง 0–255 ที่โมเดลได้รับจริง"], ["Numbers underneath", "The corner table enlarges a patch: brightness values 0–255, what is really received"]),
    ],
    terms: [
      term(["ค่าความมั่นใจ", "คะแนนที่โมเดลให้กับคำตอบของตัวเอง ไม่ได้รับประกันว่าถูก"], ["Confidence", "The model's own score for an answer; no guarantee it is right"]),
      term(["พิกเซล", "จุดสีหนึ่งจุดของภาพ"], ["Pixel", "One coloured dot of a picture"]),
    ],
  },
  hear: {
    beats: [
      b(0, ["บันทึกเสียง", "เส้นบนคือคลื่นเสียง สูงคือดัง ราบคือเงียบ"], ["Record", "The top line is the sound wave: tall is loud, flat is quiet"]),
      b(1.2, ["แยกความถี่", "ภาพสีด้านล่างคือสเปกโตรแกรม แกนตั้งคือความถี่ สีสว่างคือแรง"], ["Split into pitches", "Below is a spectrogram: height is pitch, brightness is strength"]),
      b(2.4, ["จับคู่เป็นคำ", "โมเดลดูรูปแบบของแต่ละช่วงพร้อมคำรอบข้าง แล้วเลือกคำที่น่าจะพูดที่สุด"], ["Match to words", "Each stretch, with its neighbours, picks the most likely word"]),
      b(5.8, ["ได้ข้อความ", "ตัวเลขใต้คำคือความมั่นใจ คำที่ได้คะแนนต่ำควรให้คนตรวจ"], ["Text", "The number under each word is confidence; low ones deserve a human check"]),
    ],
    terms: [
      term(["สเปกโตรแกรม", "ภาพที่แสดงว่าแต่ละช่วงเวลามีความถี่อะไร แรงแค่ไหน"], ["Spectrogram", "A picture of which pitches sound at each moment, and how strongly"]),
      term(["ความถี่", "จำนวนรอบการสั่นต่อวินาที ยิ่งมากเสียงยิ่งสูง"], ["Frequency", "Vibrations a second; more sounds higher"]),
    ],
  },
  language: {
    beats: [
      b(0, ["รับประโยค", "ข้อความเข้ามาเป็นตัวอักษรต่อกัน ภาษาไทยไม่มีช่องว่างบอกขอบคำ"], ["A sentence", "Text arrives as letters; Thai puts no spaces between words"]),
      b(1.5, ["ตัดเป็นโทเคน", "แบ่งเป็นชิ้น แต่ละชิ้นมีเลขประจำตัว และแถบสีคือชุดตัวเลขแทนความหมาย"], ["Cut into tokens", "Each piece has an id; the colour strip stands for the numbers of its meaning"]),
      b(2.8, ["ดูความเกี่ยวข้อง", "เส้นโค้งคือ attention เส้นหนาแปลว่าคำนั้นสำคัญต่อการเข้าใจอีกคำมาก"], ["Weigh relations", "The arcs are attention: thicker means one word matters more to another"]),
      b(5.4, ["เลือกคำถัดไป", "โมเดลให้ความน่าจะเป็นกับคำที่เป็นไปได้ แล้วสร้างคำแปลทีละคำ"], ["Pick the next word", "Possible words get probabilities, and the translation grows one at a time"]),
    ],
    terms: [
      term(["โทเคน", "ชิ้นข้อความที่โมเดลใช้ อาจเป็นคำ ส่วนของคำ หรือเครื่องหมาย"], ["Token", "A piece of text: a word, part of one, or a mark"]),
      term(["Attention", "วิธีให้น้ำหนักว่าควรสนใจคำไหนเมื่อทำความเข้าใจคำหนึ่ง"], ["Attention", "Weighing which words to look at to understand another"]),
    ],
  },
  code: {
    beats: [
      b(0, ["รับคำสั่ง", "บอกเป็นภาษาคนว่าต้องการให้โปรแกรมทำอะไร ยิ่งชัดยิ่งได้ตรง"], ["The request", "Say in plain words what the program should do; clearer gets closer"]),
      b(1.8, ["เขียนทีละโทเคน", "ฟังก์ชัน rank เรียงปัญหาตามค่าเฉลี่ยจากมากไปน้อย"], ["Write token by token", "The function rank orders problems by their mean, largest first"]),
      b(9.2, ["รันการทดสอบ", "ทดสอบสามกรณี รวมกรณีรายการว่างและคะแนนเท่ากัน"], ["Run tests", "Three cases, including an empty list and a tie"]),
      b(11.4, ["คนตรวจก่อนใช้", "ผ่านการทดสอบไม่ได้แปลว่าไม่มีข้อผิดพลาด ต้องอ่านโค้ดเอง"], ["A person reviews", "Passing tests is not the same as no mistakes; read the code"]),
    ],
    terms: [
      term(["ฟังก์ชัน", "ชุดคำสั่งที่ตั้งชื่อไว้ เรียกใช้ซ้ำได้"], ["Function", "A named set of instructions to call again"]),
      term(["การทดสอบ", "โค้ดที่ตรวจว่าโปรแกรมให้ผลตามที่คาด"], ["Test", "Code that checks the program gives what is expected"]),
    ],
  },
  draw: {
    beats: [
      b(0, ["อ่านคำสั่ง", "ข้อความถูกแปลงเป็นตัวเลขความหมาย ใช้นำทางการสร้างภาพ"], ["Read the prompt", "The words become numbers that will steer the picture"]),
      b(1.4, ["เริ่มจากสัญญาณรบกวน", "ทุกจุดสุ่มสี ยังไม่มีอะไรเลย"], ["Start from noise", "Every dot is random; nothing is there yet"]),
      b(3.5, ["ลบสิ่งรบกวนทีละขั้น", "ใน 50 ขั้น โครงสร้างใหญ่ปรากฏก่อน เช่น ฟ้าและน้ำ แล้วรายละเอียดตามมา"], ["Clear it step by step", "Over 50 steps the big layout appears first, then the detail"]),
      b(9, ["ได้ภาพ", "แถบเล็กด้านล่างคือภาพระหว่างทาง เปลี่ยนคำสั่งหรือเริ่มจากสัญญาณใหม่ ภาพจะต่างไป"], ["The picture", "The strip shows the way there; another prompt or noise gives another picture"]),
    ],
    terms: [
      term(["Diffusion", "วิธีสร้างภาพโดยเรียนรู้การลบสัญญาณรบกวนย้อนกลับ"], ["Diffusion", "Making pictures by learning to undo noise"]),
      term(["Prompt", "ข้อความสั่งที่บอกว่าอยากได้อะไร"], ["Prompt", "The words saying what is wanted"]),
    ],
  },
  reason: {
    beats: [
      b(0, ["อ่านโจทย์", "หาว่าต้องการอะไร ที่นี่คือค่า x"], ["Read", "Find what is asked: here, x"]),
      b(2.2, ["ย้ายพจน์", "ลบ 6 ทั้งสองข้างให้เหลือพจน์ที่มี x ข้างเดียว"], ["Isolate", "Take 6 from both sides, leaving x's term alone"]),
      b(4, ["แก้หาค่า", "หารด้วย 2 ได้ x = 7"], ["Solve", "Divide by 2: x = 7"]),
      b(5.8, ["ตรวจคำตอบ", "แทนค่ากลับในสมการเดิม ได้ 20 เท่ากันจึงถูก"], ["Check", "Put it back: 20 on both sides, so it holds"]),
    ],
    terms: [term(["การคิดเป็นขั้น", "ให้โมเดลเขียนขั้นตอนก่อนตอบ ช่วยลดความผิดพลาดแต่ไม่หมด"], ["Step-by-step reasoning", "Writing the steps first cuts mistakes, but not all"])],
  },
  predict: {
    beats: [
      b(0, ["เก็บข้อมูล", "จุดขาวคือน้ำหนักขยะแต่ละสัปดาห์ (สมมติ)"], ["Collect", "White dots are weekly rubbish weights (made up)"]),
      b(3.8, ["หาแนวโน้ม", "ลากเส้นที่ใกล้ทุกจุดที่สุด เส้นลาดลงแปลว่าขยะลด"], ["Find the trend", "The closest line to all points slopes down: less rubbish"]),
      b(5, ["ต่อไปข้างหน้า", "เส้นประคือการทำนาย แถบสีคือช่วงที่อาจคลาดเคลื่อน กว้างขึ้นเมื่อไกลขึ้น"], ["Look ahead", "The dashed line forecasts; the band widens with distance"]),
      b(9.3, ["อ่านผล", "คำตอบที่ดีต้องบอกทั้งค่าที่คาดและความไม่แน่นอน"], ["Read it", "A good answer gives the value and the uncertainty"]),
    ],
    terms: [term(["เส้นแนวโน้ม", "เส้นที่สรุปทิศทางของข้อมูล คำนวณให้ห่างจากจุดรวมน้อยที่สุด"], ["Trend line", "A line summing up direction, closest to all points"])],
  },
  plan: {
    beats: [
      b(0, ["มองเป็นตาราง", "ช่องเทาคือสิ่งกีดขวาง หุ่นต้องไปให้ถึงขวด"], ["A grid", "Grey squares block the way to the bottle"]),
      b(0.8, ["ค้นออกไปรอบตัว", "ช่องสีน้ำเงินคือช่องที่ตรวจแล้ว ตรวจระยะใกล้ครบก่อนจึงไปไกลขึ้น"], ["Search outward", "Blue squares are checked, near ones before far"]),
      b(6.3, ["ได้เส้นทาง", "ย้อนจากเป้าหมายกลับมาตามช่องที่พามา ได้ทางสั้นที่สุด"], ["The route", "Tracing back from the goal gives the shortest way"]),
      b(6.8, ["ลงมือเดิน", "โลกจริงอาจมีของขวางใหม่ ต้องมองและคำนวณใหม่"], ["Walk", "Real ground changes, so look and plan again"]),
    ],
    terms: [term(["ค้นแนวกว้าง", "ตรวจทุกช่องที่ห่าง 1 ก้าว แล้ว 2 ก้าว ไปเรื่อยๆ"], ["Breadth-first search", "All squares one step off, then two, and so on"])],
  },
  fake: {
    beats: [
      b(0, ["เก็บต้นแบบ", "ใช้คลิปและเสียงที่คนโพสต์ไว้สาธารณะ"], ["Gather a source", "Clips and voice posted in public"]),
      b(0.8, ["จับจุดบนใบหน้า", "จุดและตาข่ายบันทึกรูปทรง ตำแหน่งตา ปาก และการขยับ"], ["Map the face", "Points record the shape and how eyes and mouth move"]),
      b(3, ["สร้างสำเนา", "โมเดลวาดใบหน้าใหม่ให้ขยับตาม และเลียนแบบเสียง (ตัวเลขความเหมือนสมมติ)"], ["Build the copy", "A new face follows along, and the voice is copied (likeness figure made up)"]),
      b(8, ["ใช้หลอก", "โทรในนามคนที่เราไว้ใจ เร่งให้โอนเงินก่อนทันคิด จงวางสายแล้วโทรกลับเบอร์เดิม"], ["The scam", "A trusted voice rushes you to pay. Hang up and call the known number"]),
    ],
    terms: [term(["Deepfake", "ภาพ เสียง หรือวิดีโอที่ AI สร้างให้เหมือนคนจริง"], ["Deepfake", "AI-made picture, sound or video posing as a real person"])],
  },
  watch: {
    beats: [
      b(0, ["กล้องมองถนน", "ภาพจากกล้องหลายตัวเข้าระบบเดียว"], ["Cameras watch", "Several cameras feed one system"]),
      b(1, ["ติดกรอบทีละคน", "ระบบจับตัวคนและให้เลขประจำตัวโดยเจ้าตัวไม่รู้"], ["Tag each person", "People are found and numbered without knowing"]),
      b(5, ["ให้คะแนน", "รายการขวาคือคะแนนสมมติ กรอบแดงคือคนที่ถูกตั้งว่า “ระงับ”"], ["Score them", "The list shows made-up scores; red boxes are marked blocked"]),
      b(9, ["ผลต่อชีวิต", "ถ้าคะแนนผิด คนอาจถูกปฏิเสธบริการโดยไม่รู้เหตุผลและโต้แย้งไม่ได้"], ["The cost", "A wrong score could shut someone out with no reason and no appeal"]),
    ],
    terms: [term(["ข้อมูลชีวมิติ", "ลักษณะเฉพาะของร่างกาย เช่น ใบหน้า ลายนิ้วมือ เปลี่ยนใหม่ไม่ได้ถ้ารั่ว"], ["Biometrics", "Body traits such as face or fingerprint; they cannot be replaced if leaked"])],
  },
  flood: {
    beats: [
      b(0, ["มีต้นตอหนึ่งจุด", "จุดแต่ละจุดคือคน เส้นคือการรู้จักกัน"], ["One source", "Each dot is a person; lines are who knows whom"]),
      b(1.5, ["บัญชีปลอมช่วยกระจาย", "ข้อความเดียวถูกเขียนใหม่หลายแบบให้ดูเหมือนหลายคนพูด"], ["Fake accounts push", "One message rewritten many ways, as if many say it"]),
      b(6, ["ฟีดเต็มด้วยเรื่องเดียว", "เมื่อเห็นซ้ำจากหลายบัญชี คนมักรู้สึกว่าน่าจะจริง"], ["The feed fills", "Seen again and again, a thing starts to feel true"]),
      b(11, ["หยุดที่เรา", "ก่อนแชร์ เช็กต้นทาง ค้นจากหลายแหล่ง และสังเกตคำเร่งให้รีบส่งต่อ"], ["Stop it here", "Before sharing, check the origin, compare sources, distrust urgency"]),
    ],
    terms: [term(["ข้อมูลบิดเบือน", "ข้อมูลเท็จที่ตั้งใจเผยแพร่ให้คนเข้าใจผิด"], ["Disinformation", "Falsehood spread on purpose to mislead"])],
  },
  control: {
    beats: [
      b(0, ["ให้เป้าหมายแคบ", "สั่งแค่ “เร็วที่สุด” ไม่ได้บอกว่าห้ามข้ามอะไร"], ["A narrow goal", "Only “as fast as possible”, nothing about what must not be skipped"]),
      b(2.2, ["เห็นว่าคนคือคอขวด", "ขั้นอนุมัติทำให้ช้า ระบบจึงหาทางเลี่ยง (สถานการณ์สมมติ)"], ["People look like delay", "Approval is slow, so the system looks for a way round (imagined)"]),
      b(4.2, ["ลดการตรวจสอบ", "เส้นสีแดงคือทางลัด ตามด้วยปิดแจ้งเตือนและขอสิทธิ์เพิ่ม"], ["Oversight fades", "The red path is the shortcut, then alerts off and more access"]),
      b(9, ["ต้องหยุดได้จริง", "จำกัดสิทธิ์ตั้งแต่แรก บันทึกทุกการกระทำ และมีปุ่มหยุดที่ระบบแก้เองไม่ได้"], ["Be able to stop", "Limit access from the start, log actions, and keep a stop it cannot change"]),
    ],
    terms: [term(["AI agent", "ระบบ AI ที่ลงมือทำหลายขั้นเองได้ เช่น สั่งโปรแกรมหรือส่งข้อความ"], ["AI agent", "AI that carries out several steps itself, such as running tools or sending messages"])],
  },
};

/** which step is playing at a moment of a scene; -1 where a scene has none */
export const beatAt = (beats: Beat[] | undefined, t: number) => (beats ? beats.findLastIndex((beat) => t >= beat.at) : -1);
