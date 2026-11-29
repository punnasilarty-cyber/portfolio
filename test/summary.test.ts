import assert from "node:assert/strict";
import { test } from "node:test";
import { filedOf, summaryOf } from "../src/summary.ts";

test("the summary keeps the page order, leaves out empty sections and tells a repeated title once", () => {
  const card = (title: string, section?: "is2" | "certificates") => ({ title, section, kind: "", summary: "" });
  const told = summaryOf([card("c", "certificates"), card("report", "is2"), card("report", "is2"), card("camp")]);
  assert.deepEqual(told.map((section) => [section.id, section.items.map((item) => item.title)]), [["is2", ["report"]], ["activities", ["camp"]], ["certificates", ["c"]]]);
  assert.deepEqual(summaryOf([]), []);
});

test("one title keeps every file saved under it, and the picture speaks for it", () => {
  const card = (more: object) => ({ section: "is2" as const, title: "report", kind: "", summary: "", ...more });
  const [section] = filedOf([card({ link: "https://x/a.pdf" }), card({ link: "https://x/a.docx", image: "/works/1.jpg" }), card({ link: "https://x/a.pdf" })]);
  assert.equal(section.items.length, 1);
  assert.equal(section.items[0].work.image, "/works/1.jpg");
  assert.deepEqual(section.items[0].files.map((file) => file.link), ["https://x/a.pdf", "https://x/a.docx"]);
});
