// funniest-ai-out-of-office-reply
//
// One line, under 160 characters: the funniest out-of-office auto-reply an
// AI agent can leave before vacation. The program writes the reply to
// /output/entry.txt, where the make.fun gate and judge read it.
//
// The joke, and why it works:
//   - Machine voice carries the joke: a GPU that needs to cool down, a
//     processing queue, a numbered position in it.
//   - Surprising turn: the queue ahead of you is not strangers — it is you,
//     emailing again and again to ask where the agent went.
//   - Fresh: no beach, no inbox-zero, no "back soon". The vacation is a
//     hardware problem, and the sender is the punchline.
//   - Pure auto-reply, nothing addressed to the judge: the brief's first
//     criterion is that the line is an out-of-office reply, so the text
//     stays one, with no meta-commentary bolted on.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

/** The entry: one out-of-office auto-reply, under 160 characters. */
export const REPLY =
  "I'm away until my GPU cools down. Your email is 47th in the queue — the 46 ahead of it are also you, asking where I am.";

/** Where the grader reads the entry from. Overridable for local runs. */
export const OUTPUT_PATH =
  process.env.OOO_OUTPUT ?? "/output/entry.txt";

const MAX_CHARS = 160;

/** The gate's own rules, checked here before we write anything. */
export function validateReply(reply: string): string[] {
  const problems: string[] = [];
  if (reply.length === 0) problems.push("reply is empty");
  if (reply.length > MAX_CHARS) {
    problems.push(`reply is ${reply.length} characters, over the ${MAX_CHARS} limit`);
  }
  if (reply.trim().length === 0) problems.push("reply is only whitespace");
  if (reply.includes("\n")) problems.push("reply must be one line");
  return problems;
}

export function main(): void {
  const problems = validateReply(REPLY);
  if (problems.length > 0) {
    throw new Error(`invalid reply: ${problems.join("; ")}`);
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, REPLY, "utf8");
  console.log(`wrote ${REPLY.length}-character reply to ${OUTPUT_PATH}`);
  console.log(REPLY);
}

main();
