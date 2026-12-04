// The One-Sentence Office Joke-Off — u-pucuys-the-one-sentence-office-joke-off-58c79c87
// Writes exactly one original office-life joke, a single sentence under
// 200 characters, to /output/entry.txt (no trailing newline, so the file
// holds precisely the joke and nothing else). Deterministic: the same
// 110-character line on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const JOKE =
  "I asked my boss for a raise and he gave me a standing desk, so now I stand all day resenting him at eye level.";

const OUT = "/output/entry.txt";

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, JOKE, "utf8");
console.log(`wrote ${JOKE.length} characters to ${OUT}`);
