import { defineRule } from "@oxlint/plugins";

const GITHUB_WIRE_SCHEMAS =
  /(?:^|\/)src\/adapters\/github\/github-wire-schemas\.ts$/;
const STORAGE_SCHEMAS =
  /(?:^|\/)src\/adapters\/storage\/[^/]*-schema[^/]*\.ts$/;

type BoundaryKind = "github" | "storage";

const FORBIDDEN_BY_BOUNDARY = {
  github: new Set(["strictObject", "object"]),
  storage: new Set(["looseObject", "object"]),
} satisfies Record<BoundaryKind, ReadonlySet<string>>;

const MESSAGE_ID_BY_BOUNDARY = {
  github: "githubWireObject",
  storage: "storageStrictObject",
} as const satisfies Record<
  BoundaryKind,
  "githubWireObject" | "storageStrictObject"
>;

function boundaryFor(filename: string): BoundaryKind | undefined {
  const normalized = filename.replaceAll("\\", "/");
  if (GITHUB_WIRE_SCHEMAS.test(normalized)) return "github";
  if (STORAGE_SCHEMAS.test(normalized)) return "storage";
  return undefined;
}

/** Enforce ADR 0022 Valibot object strictness at GitHub wire and durable storage boundaries. */
export const valibotBoundaryObjectRule = defineRule({
  meta: {
    type: "problem",
    docs: {
      description:
        "Require v.looseObject in GitHub wire schemas and v.strictObject in durable storage schema files (ADR 0022).",
    },
    messages: {
      githubWireObject:
        "External GitHub wire schemas must use v.looseObject (ADR 0022).",
      storageStrictObject:
        "Durable storage schemas must use v.strictObject (ADR 0022).",
    },
  },
  createOnce(context) {
    let boundary: BoundaryKind | undefined;
    let bannedBindings = new Set<string>();
    let valibotNamespaces = new Set<string>();

    return {
      before() {
        boundary = boundaryFor(context.filename);
        bannedBindings = new Set();
        valibotNamespaces = new Set();
        return boundary !== undefined;
      },
      ImportDeclaration(node) {
        if (
          boundary === undefined ||
          node.source.value !== "valibot" ||
          node.importKind === "type"
        ) {
          return;
        }
        const forbidden = FORBIDDEN_BY_BOUNDARY[boundary];
        for (const specifier of node.specifiers) {
          if (specifier.type === "ImportSpecifier") {
            if (specifier.importKind === "type") continue;
            const imported =
              specifier.imported.type === "Identifier"
                ? specifier.imported.name
                : specifier.imported.value;
            if (forbidden.has(imported)) {
              bannedBindings.add(specifier.local.name);
            }
          } else {
            valibotNamespaces.add(specifier.local.name);
          }
        }
      },
      CallExpression(node) {
        if (boundary === undefined) return;
        const { callee } = node;
        if (callee.type === "Identifier" && bannedBindings.has(callee.name)) {
          context.report({
            node,
            messageId: MESSAGE_ID_BY_BOUNDARY[boundary],
          });
          return;
        }
        if (
          callee.type === "MemberExpression" &&
          !callee.computed &&
          callee.object.type === "Identifier" &&
          valibotNamespaces.has(callee.object.name) &&
          callee.property.type === "Identifier" &&
          FORBIDDEN_BY_BOUNDARY[boundary].has(callee.property.name)
        ) {
          context.report({
            node,
            messageId: MESSAGE_ID_BY_BOUNDARY[boundary],
          });
        }
      },
    };
  },
});
