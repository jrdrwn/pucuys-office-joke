// pucuys-office-joke — make.fun "The One-Sentence Office Joke-Off" entry.
// Writes one original office-life joke (exactly one sentence, under 200
// characters) to /output/entry.txt. Deterministic: same bytes every run.
// No network, no model calls, no reads outside this repo.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Facilities finally fixed the flickering light in the break room, and now nobody can find the room because we all navigated by the flicker.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
