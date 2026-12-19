import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SKIP_SUBJECT = /^(?:Merge |Revert )/;
const CONVENTIONAL_SUBJECT =
  /^(?:feat|fix|chore|refactor|test|docs|ci|perf)(?:\([^)]+\))?!?: [a-z0-9].*[^.]$/;
const EMOJI_PATTERN = /\p{Extended_Pictographic}/u;
const AI_CO_AUTHOR =
  /^co-authored-by:.*\b(?:claude|anthropic|codex|openai|chatgpt|copilot|gemini|antigravity|bot|\[bot\])\b/i;
const GENERATED_TRAILER = /^generated (?:with|by)\b/i;
const AI_SIGNED_OFF = /^signed-off-by:.*\b(?:claude|codex|antigravity)\b/i;
const GIT_SCISSORS = /^# -+ >8 -+$/;

/**
 * Strip git comment lines and anything after the git scissors marker.
 *
 * @param {string} raw
 * @returns {string[]}
 */
function meaningfulLines(raw) {
  /** @type {string[]} */
  const lines = [];
  for (const line of raw.replaceAll("\r\n", "\n").split("\n")) {
    if (GIT_SCISSORS.test(line)) break;
    if (line.startsWith("#")) continue;
    lines.push(line);
  }
  return lines;
}

/**
 * Validate a commit message against Patchdesk's subject, emoji, and AI-trailer rules.
 *
 * @param {string} rawMessage
 * @returns {string[]}
 */
export function checkCommitMessage(rawMessage) {
  const lines = meaningfulLines(rawMessage);
  const subjectIndex = lines.findIndex((line) => line.trim().length > 0);
  if (subjectIndex === -1) return ["Commit message must not be empty."];

  const subject = lines[subjectIndex] ?? "";
  if (SKIP_SUBJECT.test(subject)) return [];

  /** @type {string[]} */
  const violations = [];
  if (!CONVENTIONAL_SUBJECT.test(subject)) {
    violations.push(
      `Commit subject must match conventional format "<type>(<scope>): <lowercase summary>" without a trailing period (got: "${subject}").`,
    );
  }

  for (const [offset, line] of lines.entries()) {
    if (EMOJI_PATTERN.test(line)) {
      violations.push(
        `Commit message line ${offset + 1} contains an emoji; remove emojis from commit messages.`,
      );
    }
    if (offset === subjectIndex) continue;
    if (
      AI_CO_AUTHOR.test(line) ||
      GENERATED_TRAILER.test(line) ||
      AI_SIGNED_OFF.test(line)
    ) {
      violations.push(
        `Commit message line ${offset + 1} contains a forbidden AI/co-authored trailer: "${line}".`,
      );
    }
  }

  return violations;
}

function main() {
  const messagePath = process.argv[2];
  if (messagePath === undefined) {
    process.stderr.write("Usage: node scripts/check-commit-msg.mjs <file>\n");
    process.exitCode = 2;
    return;
  }
  const violations = checkCommitMessage(readFileSync(messagePath, "utf8"));
  if (violations.length > 0) {
    process.stderr.write(`${violations.join("\n")}\n`);
    process.exitCode = 1;
  }
}

const invokedPath = process.argv[1];
if (
  invokedPath !== undefined &&
  resolve(invokedPath) === fileURLToPath(import.meta.url)
) {
  main();
}
