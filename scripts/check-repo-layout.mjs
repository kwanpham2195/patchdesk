import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const FORBIDDEN_PATHS = [
  "CONTEXT.md",
  ".agents/PLANS",
  ".agents/research",
  ".agents/tasks",
];
const FORBIDDEN_DEPENDENCY_EXACT = new Set([
  "framer-motion",
  "motion",
  "gsap",
  "animejs",
  "lottie-web",
]);
const FORBIDDEN_DEPENDENCY_PREFIXES = ["@react-spring/", "@axe-core/"];
const ALLOWED_GLOB_WEAKENING = new Map([
  [
    "tests/**",
    new Set(["anti-slop/require-safety-comment-for-type-assertion"]),
  ],
]);

/**
 * @param {unknown} setting
 * @returns {boolean}
 */
function isWeakeningSetting(setting) {
  const level = Array.isArray(setting) ? setting[0] : setting;
  return level === "off" || level === "warn" || level === 0 || level === 1;
}

/**
 * @param {string} name
 * @returns {boolean}
 */
function isForbiddenDependency(name) {
  return (
    FORBIDDEN_DEPENDENCY_EXACT.has(name) ||
    FORBIDDEN_DEPENDENCY_PREFIXES.some((prefix) => name.startsWith(prefix))
  );
}

/**
 * Validate repository layout rules, `.oxlintrc.json` anti-slop override scoping,
 * and forbidden animation/axe dependencies in `package.json`.
 *
 * @param {string} root
 * @returns {string[]}
 */
export function checkRepoLayout(root) {
  /** @type {string[]} */
  const violations = [];

  for (const relPath of FORBIDDEN_PATHS) {
    if (existsSync(join(root, relPath))) {
      violations.push(
        `Forbidden path exists: ${relPath}. Keep docs and tracking in their canonical locations.`,
      );
    }
  }

  const oxlintPath = join(root, ".oxlintrc.json");
  if (!existsSync(oxlintPath)) {
    violations.push("Missing .oxlintrc.json.");
  } else {
    /** @type {{ overrides?: ReadonlyArray<{ files?: ReadonlyArray<string>; rules?: Record<string, unknown> }> }} */
    const config = JSON.parse(readFileSync(oxlintPath, "utf8"));
    for (const [index, override] of (config.overrides ?? []).entries()) {
      const files = override.files ?? [];
      const globFiles = files.filter((pattern) => pattern.includes("*"));
      if (globFiles.length === 0) continue;
      for (const [rule, setting] of Object.entries(override.rules ?? {})) {
        if (!rule.startsWith("anti-slop/") || !isWeakeningSetting(setting)) {
          continue;
        }
        const disallowedGlobs = globFiles.filter(
          (pattern) => !ALLOWED_GLOB_WEAKENING.get(pattern)?.has(rule),
        );
        if (disallowedGlobs.length > 0) {
          violations.push(
            `.oxlintrc.json overrides[${index}] weakens ${rule} with glob ${disallowedGlobs.join(", ")}; list explicit files instead.`,
          );
        }
      }
    }
  }

  const packagePath = join(root, "package.json");
  if (!existsSync(packagePath)) {
    violations.push("Missing package.json.");
  } else {
    /** @type {{ dependencies?: Record<string, string>; devDependencies?: Record<string, string> }} */
    const pkg = JSON.parse(readFileSync(packagePath, "utf8"));
    for (const section of /** @type {const} */ ([
      "dependencies",
      "devDependencies",
    ])) {
      for (const dep of Object.keys(pkg[section] ?? {})) {
        if (isForbiddenDependency(dep)) {
          violations.push(
            `package.json ${section} contains forbidden dependency "${dep}".`,
          );
        }
      }
    }
  }

  return violations;
}

function main() {
  const root = resolve(import.meta.dirname, "..");
  const violations = checkRepoLayout(root);
  if (violations.length > 0) {
    process.stderr.write(`${violations.join("\n")}\n`);
    process.exitCode = 1;
    return;
  }
  process.stdout.write("Repository layout checks passed.\n");
}

const invokedPath = process.argv[1];
if (
  invokedPath !== undefined &&
  resolve(invokedPath) === fileURLToPath(import.meta.url)
) {
  main();
}
