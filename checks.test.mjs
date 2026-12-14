import test from "node:test";
import assert from "node:assert/strict";
import {classifyDarija, darijaFixtures} from "./fixtures.mjs";
test("clean fixtures classify in both writing systems", () => {
  for (const fixture of darijaFixtures) assert.equal(classifyDarija(fixture.text), fixture.label);
});
test("an OCR character substitution propagates to the classifier", () => {
  assert.equal(classifyDarija("fin kayna Imakla?"), "Uncategorized");
  assert.equal(classifyDarija("fin kayna lmakla?"), "Food");
});
