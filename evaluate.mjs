import {readFileSync} from "node:fs";
import {classifyDarija, darijaFixtures} from "./fixtures.mjs";
const measurementScript = readFileSync(new URL("./assets/ocr-measurements.js", import.meta.url), "utf8");
const match = /^window\s*\.\s*OcrResults\s*=\s*(\{[\s\S]+\});\s*$/.exec(measurementScript);
if (!match) throw new Error("Expected the Windows OCR measurements object.");
const measured = JSON.parse(match[1]);
console.table(darijaFixtures.map(fixture => {
  const transcript = measured[fixture.id] ?? fixture.simulated;
  return {
    id: fixture.id, source: fixture.text, transcript,
    OCR: Object.hasOwn(measured, fixture.id) ? "Windows en-US" : "illustrative",
    exact: transcript === fixture.text,
    expected: fixture.label, predicted: classifyDarija(transcript)
  };
}));
