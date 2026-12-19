import { defineRule } from "@oxlint/plugins";

import type { ESTree } from "@oxlint/plugins";

const STORAGE_DIR = /(?:^|\/)src\/adapters\/storage\//;
const JSON_FILE_OWNER = /(?:^|\/)src\/adapters\/storage\/json-file\.ts$/;
const FS_MODULES = new Set([
  "node:fs",
  "node:fs/promises",
  "fs",
  "fs/promises",
]);
const WRITE_METHODS = new Set(["writeFile", "writeFileSync"]);

function memberPropertyName(node: ESTree.MemberExpression): string | undefined {
  if (!node.computed && node.property.type === "Identifier") {
    return node.property.name;
  }
  return undefined;
}

/** Route durable storage writes through atomic temp-and-rename helpers rather than direct fs writeFile calls. */
export const noRawStorageWriteRule = defineRule({
  meta: {
    type: "problem",
    docs: {
      description:
        "Disallow direct writeFile/writeFileSync calls imported from node:fs or node:fs/promises inside src/adapters/storage/ outside json-file.ts.",
    },
    messages: {
      rawStorageWrite:
        "Route durable writes in src/adapters/storage/ through writeAtomicJson or writeAtomicFile in json-file.ts instead of direct {{name}}.",
    },
  },
  createOnce(context) {
    let writeBindings = new Map<string, string>();
    let fsNamespaces = new Set<string>();

    return {
      before() {
        const normalized = context.filename.replaceAll("\\", "/");
        writeBindings = new Map();
        fsNamespaces = new Set();
        return (
          STORAGE_DIR.test(normalized) && !JSON_FILE_OWNER.test(normalized)
        );
      },
      ImportDeclaration(node) {
        if (!FS_MODULES.has(node.source.value) || node.importKind === "type") {
          return;
        }
        for (const specifier of node.specifiers) {
          if (specifier.type === "ImportSpecifier") {
            if (specifier.importKind === "type") continue;
            const imported =
              specifier.imported.type === "Identifier"
                ? specifier.imported.name
                : specifier.imported.value;
            if (WRITE_METHODS.has(imported)) {
              writeBindings.set(specifier.local.name, imported);
            }
          } else {
            fsNamespaces.add(specifier.local.name);
          }
        }
      },
      CallExpression(node) {
        const { callee } = node;
        if (callee.type === "Identifier") {
          const method = writeBindings.get(callee.name);
          if (method !== undefined) {
            context.report({
              node,
              messageId: "rawStorageWrite",
              data: { name: method },
            });
          }
          return;
        }
        if (callee.type !== "MemberExpression") return;
        const method = memberPropertyName(callee);
        if (method === undefined || !WRITE_METHODS.has(method)) return;
        const { object } = callee;
        const isFsCall =
          (object.type === "Identifier" && fsNamespaces.has(object.name)) ||
          (object.type === "MemberExpression" &&
            memberPropertyName(object) === "promises" &&
            object.object.type === "Identifier" &&
            fsNamespaces.has(object.object.name));
        if (isFsCall) {
          context.report({
            node,
            messageId: "rawStorageWrite",
            data: { name: method },
          });
        }
      },
    };
  },
});
