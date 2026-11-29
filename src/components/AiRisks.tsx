// ภาพของฉาก “ด้านน่ากลัวในอนาคต” เป็นสถานการณ์สมมติ วาดจากเวลา t เหมือนฉากอื่น และไม่มีแสงกะพริบ
import { typed } from "@/aishow";

type Props = { t: number; english: boolean };
const show = (when: boolean) => (when ? "ai-part is-in" : "ai-part");

export function Turn({ t, english }: Props) {
  return (
    <div className="ai-turn">
      <p>{typed(english ? "Everything you saw can help people." : "ทุกอย่างที่เห็นช่วยคนได้", t, 22)}</p>
      <p className={show(t >= 2.6)}>
        <b>{english ? "But what if it is used the wrong way?" : "แต่ถ้ามันถูกใช้ผิดทางล่ะ?"}</b>
      </p>
    </div>
  );
}
