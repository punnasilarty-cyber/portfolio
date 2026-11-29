// ข้อมูลของหน้าสรุปพอร์ตและโหมด Portfolio: จัดผลงานเป็นหมวดตามที่เว็บแสดง
import { sectionOf, sections, type Work } from "./content.ts";
import { documentsOf } from "./items.ts";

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

/** the same sections, where each title also carries every file saved under it */
export function filedOf(works: Work[]) {
  return summaryOf(works).map((section) => ({
    ...section,
    items: section.items.map((told) => {
      const same = works.filter((work) => sectionOf(work) === section.id && work.title === told.title);
      // the one with a picture or the fullest words speaks for them all
      const work = same.find((each) => each.image) ?? same[0];
      return { work, files: [...new Map(same.flatMap(documentsOf).map((file) => [file.link, file])).values()] };
    }),
  }));
}
