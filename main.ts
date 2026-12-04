// pucuys-office-joke — make.fun "The One-Sentence Office Joke-Off" entry.
// Writes one original office-life joke (exactly one sentence, under 200
// characters) to /output/entry.txt. Deterministic: same bytes every run.
// No network, no model calls, no reads outside this repo.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Facilities finally fixed the flickering light in the break room, and now nobody can find the room because we all navigated by the flicker.";

// Validate the output before writing: exactly one sentence (a single
// terminal period, no other sentence-ending periods), 1-199 characters,
// and not only whitespace. Fail loudly instead of writing bad output.
const terminalPeriods = (JOKE.match(/\./g) ?? []).length;
const singleSentence =
  terminalPeriods === 1 && JOKE.trimEnd().endsWith(".");
if (
  !singleSentence ||
  JOKE.length < 1 ||
  JOKE.length > 199 ||
  JOKE.trim().length === 0
) {
  console.error(
    "error: joke failed output validation (must be exactly one sentence, 1-199 chars, non-blank)",
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
