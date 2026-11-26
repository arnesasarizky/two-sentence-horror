import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY =
  "Every night at three in the morning the lock on my front door clicks twice, and I have stopped getting up to check, because there is never anyone there. " +
  "Last night it clicked once, and when I reached the door in the dark, the deadbolt was already turned from the inside.";

const outDir = "/output";
const sentenceCount = STORY.split(/[.!?]+/).filter((s) => s.trim()).length;
if (sentenceCount !== 2) {
  throw new Error(`Story must be exactly two sentences, found ${sentenceCount}`);
}
if (STORY.length < 1 || STORY.length > 400 || !STORY.trim()) {
  throw new Error(`Story must be 1-400 characters, found ${STORY.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), STORY, "utf8");
console.log(`Wrote ${STORY.length} characters to ${join(outDir, "entry.txt")}`);
