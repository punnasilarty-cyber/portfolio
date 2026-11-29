// ข้อมูลของหน้าสรุปพอร์ตหนึ่งหน้า: จัดผลงานเป็นหมวดตามที่เว็บแสดง
import { sectionOf, sections, type Work } from "./content.ts";

/** every section that has something, in the page's order; a title saved twice (the same file as DOCX and PDF) is told once */
export function summaryOf(works: Work[]) {
  return sections
    .filter((section) => section.id !== "education")
    .map((section) => ({
      ...section,
      items: [...new Map(works.filter((work) => sectionOf(work) === section.id).map((work) => [work.title, work])).values()],
    }))
    .filter((section) => section.items.length);
}
