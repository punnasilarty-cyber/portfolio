import assert from "node:assert/strict";
import { test } from "node:test";
import { summaryOf } from "../src/summary.ts";

test("the summary keeps the page order, leaves out empty sections and tells a repeated title once", () => {
  const card = (title: string, section?: "is2" | "certificates") => ({ title, section, kind: "", summary: "" });
  const told = summaryOf([card("c", "certificates"), card("report", "is2"), card("report", "is2"), card("camp")]);
  assert.deepEqual(told.map((section) => [section.id, section.items.map((item) => item.title)]), [["is2", ["report"]], ["activities", ["camp"]], ["certificates", ["c"]]]);
  assert.deepEqual(summaryOf([]), []);
});
