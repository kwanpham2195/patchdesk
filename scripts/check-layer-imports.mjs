import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { API } from "typescript/unstable/sync";
import { createVirtualFileSystem } from "typescript/unstable/fs";
import * as ts from "typescript/unstable/ast";

const ADAPTER_TO_SERVICE_ALLOWLIST = new Set([
  "src/adapters/storage/explanation-prepared-evidence-validation.ts",
  "src/adapters/storage/insight-evidence-store.ts",
  "src/adapters/storage/insight-explanation-preparation-job.ts",
]);
const LOCAL_APPLY_OWNER = "src/services/local-apply-service.ts";
const GIT_FLAGS_WITH_VALUE = new Set([
  "-C",
  "-c",
  "--git-dir",
  "--work-tree",
  "--exec-path",
  "--namespace",
  "--config-env",
]);
const GIT_SPAWN_NAMES = new Set([
  "execFile",
  "execFileSync",
  "spawn",
  "spawnSync",
]);
const RENDERER_FORBIDDEN_RUNTIME = /^#src\/(?:main|services|adapters|mcp)\//;
const MCP_FORBIDDEN_RUNTIME = /^#src\/(?:main|services|renderer)\//;

/**
 * @typedef {{ readonly path: string; readonly source: string }} SourceInput
 */

/**
 * Check a single source file for layer-boundary and git-apply violations.
 *
 * @param {string} path
 * @param {string} source
 * @returns {string[]}
 */
export function findLayerViolations(path, source) {
  return findLayerViolationsInFiles([{ path, source }], {
    checkStaleAllowlist: false,
  }).violations;
}

/**
 * Parse all provided files in one TypeScript AST session and check layer rules
 * plus stale allowlist entries.
 *
 * @param {ReadonlyArray<SourceInput>} files
 * @param {{ readonly checkStaleAllowlist?: boolean }} [options]
 * @returns {{ readonly violations: string[]; readonly usedAllowlist: Set<string> }}
 */
export function findLayerViolationsInFiles(
  files,
  options = { checkStaleAllowlist: true },
) {
  const usedAllowlist = new Set();
  if (files.length === 0) return { violations: [], usedAllowlist };

  const root = "/__patchdesk_layer_check__";
  const configPath = `${root}/tsconfig.json`;
  const fs = createVirtualFileSystem(
    Object.fromEntries([
      [
        configPath,
        JSON.stringify({
          compilerOptions: {
            allowJs: true,
            noLib: true,
            noResolve: true,
            types: [],
          },
          files: files.map(({ path }) => `./${path}`),
        }),
      ],
      ...files.map(({ path, source }) => [`${root}/${path}`, source]),
    ]),
  );
  const api = new API({ cwd: root, fs });
  /** @type {string[]} */
  const violations = [];
  try {
    const snapshot = api.updateSnapshot({ openProjects: [configPath] });
    try {
      const project = snapshot.getProject(configPath);
      for (const { path } of files) {
        const normalized = path.replaceAll("\\", "/");
        const file = project?.program.getSourceFile(`${root}/${path}`);
        if (file === undefined) {
          throw new Error(`Layer checker could not parse ${path}`);
        }
        const found = checkSourceFile(normalized, file, usedAllowlist);
        violations.push(...found);
      }
    } finally {
      snapshot.dispose();
    }
  } finally {
    api.close();
  }

  if (options.checkStaleAllowlist !== false) {
    for (const allowed of ADAPTER_TO_SERVICE_ALLOWLIST) {
      if (!usedAllowlist.has(allowed)) {
        violations.push(
          `${allowed}: stale #809 adapter-to-service allowlist entry; remove it from scripts/check-layer-imports.mjs.`,
        );
      }
    }
  }

  return { violations, usedAllowlist };
}

/**
 * @param {string} path
 * @param {import("typescript/unstable/ast").SourceFile} file
 * @param {Set<string>} usedAllowlist
 * @returns {string[]}
 */
function checkSourceFile(path, file, usedAllowlist) {
  /** @type {string[]} */
  const violations = [];
  const visited = new WeakSet();
  /** @type {Set<string>} */
  const reported = new Set();

  /**
   * @param {import("typescript/unstable/ast").Node} node
   * @param {string} message
   */
  const report = (node, message) => {
    const pos = node.getStart(file);
    const key = `${pos}:${message}`;
    if (reported.has(key)) return;
    reported.add(key);
    const line = file.getLineAndCharacterOfPosition(pos).line + 1;
    violations.push(`${path}:${line}: ${message}`);
  };

  /**
   * @param {import("typescript/unstable/ast").Node | undefined} node
   * @param {string} specifier
   * @param {boolean} typeOnly
   */
  const checkImport = (node, specifier, typeOnly) => {
    if (node === undefined) return;
    const isElectron =
      specifier === "electron" || specifier.startsWith("electron/");
    if (isElectron && !path.startsWith("src/main/")) {
      report(
        node,
        `electron may only be imported in src/main/ (found "${specifier}").`,
      );
    }
    if (
      path.startsWith("src/domain/") &&
      !specifier.startsWith("./") &&
      specifier !== "valibot"
    ) {
      report(
        node,
        `src/domain/ may only import relative "./" modules and "valibot" (found "${specifier}").`,
      );
    }
    if (path.startsWith("src/renderer/")) {
      if (specifier.startsWith("node:")) {
        report(
          node,
          `src/renderer/ must not import Node builtin "${specifier}".`,
        );
      } else if (!typeOnly && RENDERER_FORBIDDEN_RUNTIME.test(specifier)) {
        report(
          node,
          `src/renderer/ must not have runtime import "${specifier}".`,
        );
      }
    }
    if (
      path.startsWith("src/mcp/") &&
      !typeOnly &&
      MCP_FORBIDDEN_RUNTIME.test(specifier)
    ) {
      report(node, `src/mcp/ must not have runtime import "${specifier}".`);
    }
    if (
      path.startsWith("src/adapters/") &&
      !typeOnly &&
      specifier.startsWith("#src/services/")
    ) {
      if (ADAPTER_TO_SERVICE_ALLOWLIST.has(path)) {
        usedAllowlist.add(path);
      } else {
        report(
          node,
          `src/adapters/ must not have runtime import "${specifier}" (only #809 allowlisted files may).`,
        );
      }
    }
  };

  /** @param {import("typescript/unstable/ast").Node} node */
  function visit(node) {
    if (visited.has(node)) return;
    visited.add(node);

    const extracted = extractModuleReference(node);
    if (extracted !== undefined) {
      checkImport(extracted.node, extracted.specifier, extracted.typeOnly);
    }

    if (ts.isArrayLiteralExpression(node) && isGitApplyArray(node, true)) {
      if (path !== LOCAL_APPLY_OWNER) {
        report(node, `git apply may only be invoked in ${LOCAL_APPLY_OWNER}.`);
      } else if (arrayContainsIndexFlag(node)) {
        report(
          node,
          `git apply must not pass "--index" in ${LOCAL_APPLY_OWNER}.`,
        );
      }
    } else if (ts.isCallExpression(node) && isGitSpawnApplyCall(node)) {
      const argArray = node.arguments[1];
      if (path !== LOCAL_APPLY_OWNER) {
        report(node, `git apply may only be invoked in ${LOCAL_APPLY_OWNER}.`);
      } else if (
        argArray !== undefined &&
        ts.isArrayLiteralExpression(argArray) &&
        arrayContainsIndexFlag(argArray)
      ) {
        report(
          node,
          `git apply must not pass "--index" in ${LOCAL_APPLY_OWNER}.`,
        );
      }
    }

    node.forEachChild(visit);
    for (const doc of node.jsDoc ?? []) visit(doc);
  }

  visit(file);
  return violations;
}

/**
 * @param {import("typescript/unstable/ast").Node} node
 * @returns {{ readonly node: import("typescript/unstable/ast").Node; readonly specifier: string; readonly typeOnly: boolean } | undefined}
 */
function extractModuleReference(node) {
  if (ts.isImportDeclaration(node)) {
    const text = stringLiteralText(node.moduleSpecifier);
    if (text === undefined) return undefined;
    return {
      node: node.moduleSpecifier,
      specifier: text,
      typeOnly: isTypeOnlyImportClause(node.importClause),
    };
  }
  if (ts.isExportDeclaration(node) && node.moduleSpecifier !== undefined) {
    const text = stringLiteralText(node.moduleSpecifier);
    if (text === undefined) return undefined;
    return {
      node: node.moduleSpecifier,
      specifier: text,
      typeOnly: isTypeOnlyExport(node),
    };
  }
  if (ts.isJSDocImportTag(node)) {
    const text = stringLiteralText(node.moduleSpecifier);
    if (text === undefined) return undefined;
    return { node: node.moduleSpecifier, specifier: text, typeOnly: true };
  }
  if (
    ts.isImportEqualsDeclaration(node) &&
    ts.isExternalModuleReference(node.moduleReference)
  ) {
    const text = stringLiteralText(node.moduleReference.expression);
    if (text === undefined) return undefined;
    return {
      node: node.moduleReference.expression,
      specifier: text,
      typeOnly: node.isTypeOnly === true,
    };
  }
  if (ts.isImportTypeNode(node) && ts.isLiteralTypeNode(node.argument)) {
    const text = stringLiteralText(node.argument.literal);
    if (text === undefined) return undefined;
    return { node: node.argument.literal, specifier: text, typeOnly: true };
  }
  if (
    ts.isCallExpression(node) &&
    node.arguments.length > 0 &&
    (node.expression.kind === ts.SyntaxKind.ImportKeyword ||
      (ts.isIdentifier(node.expression) && node.expression.text === "require"))
  ) {
    const first = node.arguments[0];
    const text = first === undefined ? undefined : stringLiteralText(first);
    if (first === undefined || text === undefined) return undefined;
    return { node: first, specifier: text, typeOnly: false };
  }
  return undefined;
}

/**
 * @param {import("typescript/unstable/ast").ImportClause | undefined} clause
 * @returns {boolean}
 */
function isTypeOnlyImportClause(clause) {
  if (clause === undefined) return false;
  if (clause.phaseModifier === ts.SyntaxKind.TypeKeyword) return true;
  if (clause.name !== undefined) return false;
  const bindings = clause.namedBindings;
  if (bindings === undefined || !ts.isNamedImports(bindings)) return false;
  return (
    bindings.elements.length > 0 &&
    bindings.elements.every((element) => element.isTypeOnly)
  );
}

/**
 * @param {import("typescript/unstable/ast").ExportDeclaration} node
 * @returns {boolean}
 */
function isTypeOnlyExport(node) {
  if (node.isTypeOnly) return true;
  if (
    node.exportClause === undefined ||
    !ts.isNamedExports(node.exportClause)
  ) {
    return false;
  }
  return (
    node.exportClause.elements.length > 0 &&
    node.exportClause.elements.every((element) => element.isTypeOnly)
  );
}

/**
 * @param {import("typescript/unstable/ast").Node} node
 * @returns {string | undefined}
 */
function stringLiteralText(node) {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
    return node.text;
  }
  return undefined;
}

/**
 * @param {import("typescript/unstable/ast").ArrayLiteralExpression} array
 * @param {boolean} includesGitBinary
 * @returns {boolean}
 */
function isGitApplyArray(array, includesGitBinary) {
  let index = 0;
  if (includesGitBinary) {
    const command = array.elements[0];
    if (command === undefined || stringLiteralText(command) !== "git") {
      return false;
    }
    index = 1;
  }
  while (index < array.elements.length) {
    const element = array.elements[index];
    if (element === undefined) return false;
    const text = stringLiteralText(element);
    if (text === undefined) return false;
    if (GIT_FLAGS_WITH_VALUE.has(text)) {
      index += 2;
      continue;
    }
    if (text.startsWith("-")) {
      index += 1;
      continue;
    }
    return text === "apply";
  }
  return false;
}

/**
 * @param {import("typescript/unstable/ast").CallExpression} call
 * @returns {boolean}
 */
function isGitSpawnApplyCall(call) {
  const callee = call.expression;
  const name = ts.isIdentifier(callee)
    ? callee.text
    : ts.isPropertyAccessExpression(callee)
      ? callee.name.text
      : undefined;
  if (name === undefined || !GIT_SPAWN_NAMES.has(name)) return false;
  const command = call.arguments[0];
  const args = call.arguments[1];
  return (
    command !== undefined &&
    stringLiteralText(command) === "git" &&
    args !== undefined &&
    ts.isArrayLiteralExpression(args) &&
    isGitApplyArray(args, false)
  );
}

/**
 * @param {import("typescript/unstable/ast").Node} node
 * @returns {boolean}
 */
function arrayContainsIndexFlag(node) {
  let found = false;
  /** @param {import("typescript/unstable/ast").Node} current */
  const walk = (current) => {
    if (found) return;
    const text = stringLiteralText(current);
    if (text === "--index" || text?.startsWith("--index=")) {
      found = true;
      return;
    }
    current.forEachChild(walk);
  };
  walk(node);
  return found;
}

function main() {
  const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
  const files = execFileSync("git", ["ls-files", "-z", "src"], { cwd: root })
    .toString()
    .split("\0")
    .filter((path) => /\.(?:ts|tsx|js|mjs)$/.test(path));
  const { violations } = findLayerViolationsInFiles(
    files.map((path) => ({
      path,
      source: readFileSync(resolve(root, path), "utf8"),
    })),
  );
  if (violations.length > 0) {
    process.stderr.write(`${violations.join("\n")}\n`);
    process.exitCode = 1;
    return;
  }
  process.stdout.write(
    `Layer import and git-apply checks passed in ${files.length} tracked files.\n`,
  );
}

const invokedPath = process.argv[1];
if (
  invokedPath !== undefined &&
  resolve(invokedPath) === fileURLToPath(import.meta.url)
) {
  main();
}
