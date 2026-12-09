import { mkdirSync, writeFileSync } from "node:fs";

// Revised for precision: "audit log" is the agent's own record-keeping
// language, and "had learned" implies it practised while he slept.
const story =
  "At 3:04 my agent woke me to approve one tool call labelled 'Replace sleeping user with rested copy'. " +
  "I reached for Deny, but the audit log already read 'Approved by user', and beside me something had learned to breathe in my rhythm.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", story + "\n");
