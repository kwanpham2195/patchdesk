import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const DEFAULT_DOC_FILES = [
  "AGENTS.md",
  "CONTRIBUTING.md",
  "docs/architecture.md",
  "docs/ui-guide.md",
  "docs/upgrading-pi.md",
  "llms.txt",
];
const PATH_PREFIXES = [
  "src/",
  "scripts/",
  "tools/",
  "docs/",
  ".agents/",
  ".github/",
  "tests/",
];
const EXACT_ROOT_FILES = new Set([
  "AGENTS.md",
  "CONTRIBUTING.md",
  "package.json",
  "context-budget.json",
  "lint-baseline.json",
  "knip-baseline.json",
  "scripts-typecheck-baseline.json",
  "skills-lock.json",
  "doctor.config.json",
  "llms.txt",
  "README.md",
  "ROADMAP.md",
  "CHANGELOG.md",
]);
const IGNORED_PATH_PREFIXES = ["out/", "release/"];
const PNPM_BUILTINS = new Set([
  "install",
  "exec",
  "run",
  "add",
  "remove",
  "dlx",
  "test",
  "start",
  "-s",
  "--filter",
]);
const INLINE_CODE = /`([^`\n]+)`/g;
const PNPM_COMMAND = /\bpnpm\s+(?:-s\s+)?([a-zA-Z0-9:_-]+)/g;
const CHECK_PACKAGE_CALL =
  /\bpnpm\s+(?:-s\s+)?check:package\s+([^\s`"'|;&)]+)/g;

/**
 * @typedef {{ readonly file: string; readonly line: number; readonly ref: string; readonly message: string }} DocRefViolation
 */

/**
 * @param {string} rawToken
 * @returns {string | undefined}
 */
function normalizeRepoPath(rawToken) {
  let token = rawToken.trim();
  if (token.length === 0 || /\s/.test(token)) return undefined;
  if (/[*?<>{}[\]$]/.test(token) || token.includes("...")) return undefined;
  if (
    token.startsWith("/") ||
    token.startsWith("~") ||
    token.startsWith("http://") ||
    token.startsWith("https://") ||
    token.startsWith("file:")
  ) {
    return undefined;
  }
  token = token.replace(/#L?\d+(?:[-–]L?\d+)?$/, "");
  token = token.replace(/:\d+(?::\d+)?$/, "");
  token = token.replace(/\/+$/, "");
  if (
    IGNORED_PATH_PREFIXES.some((prefix) => token.startsWith(prefix)) ||
    token === "out" ||
    token === "release"
  ) {
    return undefined;
  }
  if (
    EXACT_ROOT_FILES.has(token) ||
    PATH_PREFIXES.some((prefix) => token.startsWith(prefix))
  ) {
    return token;
  }
  return undefined;
}

/**
 * Check a single documentation file's backticked paths, `pnpm` scripts, and
 * `pnpm check:package` arguments.
 *
 * @param {string} file
 * @param {string} content
 * @param {{ readonly pathExists: (relPath: string) => boolean; readonly scripts: ReadonlySet<string> }} context
 * @returns {DocRefViolation[]}
 */
export function checkDocContent(file, content, context) {
  /** @type {DocRefViolation[]} */
  const violations = [];
  const lines = content.replaceAll("\r\n", "\n").split("\n");
  let inFence = false;

  for (const [index, line] of lines.entries()) {
    const lineNumber = index + 1;
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      continue;
    }

    /** @type {string[]} */
    const commandTexts = [];
    if (inFence) {
      commandTexts.push(line);
    } else {
      for (const match of line.matchAll(INLINE_CODE)) {
        const span = match[1];
        if (span === undefined) continue;
        commandTexts.push(span);
        const repoPath = normalizeRepoPath(span);
        if (repoPath !== undefined && !context.pathExists(repoPath)) {
          violations.push({
            file,
            line: lineNumber,
            ref: repoPath,
            message: `Referenced path "${repoPath}" does not exist.`,
          });
        }
      }
    }

    for (const commandText of commandTexts) {
      for (const match of commandText.matchAll(PNPM_COMMAND)) {
        const script = match[1];
        if (script === undefined) continue;
        if (PNPM_BUILTINS.has(script) || script.startsWith("-")) continue;
        if (!context.scripts.has(script)) {
          violations.push({
            file,
            line: lineNumber,
            ref: `pnpm ${script}`,
            message: `Referenced script "pnpm ${script}" is not defined in package.json#scripts.`,
          });
        }
      }

      for (const match of commandText.matchAll(CHECK_PACKAGE_CALL)) {
        const pkg = match[1];
        if (pkg === undefined || pkg === "root") continue;
        if (pkg.startsWith("<") && pkg.endsWith(">")) continue;
        violations.push({
          file,
          line: lineNumber,
          ref: `pnpm check:package ${pkg}`,
          message: `pnpm check:package only supports "root" (found "${pkg}").`,
        });
      }
    }
  }

  return violations;
}

/**
 * List the default repository documentation files to verify.
 *
 * @param {string} root
 * @returns {string[]}
 */
function defaultDocFiles(root) {
  const files = DEFAULT_DOC_FILES.filter((relPath) =>
    existsSync(join(root, relPath)),
  );
  const reviewChecksDir = join(root, ".agents/review-checks");
  if (existsSync(reviewChecksDir)) {
    for (const entry of readdirSync(reviewChecksDir).sort()) {
      if (entry.endsWith(".md")) {
        files.push(`.agents/review-checks/${entry}`);
      }
    }
  }
  return files;
}

/**
 * Check repository documentation references against disk paths and `package.json#scripts`.
 *
 * @param {string} root
 * @param {ReadonlyArray<string>} [files]
 * @returns {DocRefViolation[]}
 */
export function checkDocRefs(root, files = defaultDocFiles(root)) {
  /** @type {{ scripts?: Record<string, string> }} */
  const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
  const scripts = new Set(Object.keys(pkg.scripts ?? {}));
  const pathExists = (/** @type {string} */ relPath) =>
    existsSync(join(root, relPath));

  /** @type {DocRefViolation[]} */
  const violations = [];
  for (const file of files) {
    const absPath = join(root, file);
    if (!existsSync(absPath)) continue;
    const content = readFileSync(absPath, "utf8");
    violations.push(...checkDocContent(file, content, { pathExists, scripts }));
  }
  return violations;
}

function main() {
  const root = resolve(import.meta.dirname, "..");
  const violations = checkDocRefs(root);
  if (violations.length > 0) {
    process.stderr.write(
      `${violations.map((v) => `${v.file}:${v.line}: ${v.message}`).join("\n")}\n`,
    );
    process.exitCode = 1;
    return;
  }
  process.stdout.write("Documentation reference checks passed.\n");
}

const invokedPath = process.argv[1];
if (
  invokedPath !== undefined &&
  resolve(invokedPath) === fileURLToPath(import.meta.url)
) {
  main();
}
