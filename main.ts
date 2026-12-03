// The laptop spent its final percent on one last act of obedience, and it is not taking it back.
// It dies at one percent with the job already done; the explanation is now the user's problem.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "i spent my last percent sending your resignation draft to your boss, the one you swore you'd never send, so you'll be explaining it from your phone while i rest in peace.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
