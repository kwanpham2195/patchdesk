/* oxlint-disable anti-slop/no-runtime-typeof -- ESTree literal values are untyped until narrowed. */
import { defineRule } from "@oxlint/plugins";

import type { ESTree } from "@oxlint/plugins";

const RENDERER_TSX = /(?:^|\/)src\/renderer\/src\/.+\.tsx$/;
const UI_PRIMITIVES = /(?:^|\/)src\/renderer\/src\/components\/ui\//;
const FORBIDDEN_ROLES = new Set(["dialog", "alertdialog", "tablist", "switch"]);

function staticStringValue(
  value: ESTree.JSXAttribute["value"],
): string | undefined {
  if (value === null) return undefined;
  if (value.type === "Literal" && typeof value.value === "string") {
    return value.value;
  }
  if (value.type === "JSXExpressionContainer") {
    const { expression } = value;
    if (expression.type === "Literal" && typeof expression.value === "string") {
      return expression.value;
    }
    if (
      expression.type === "TemplateLiteral" &&
      expression.expressions.length === 0
    ) {
      return expression.quasis[0]?.value.cooked ?? undefined;
    }
  }
  return undefined;
}

/** Route interactive ARIA roles through the shared Base UI primitives so focus and keyboard semantics stay owned in one place. */
export const noRawUiRolesRule = defineRule({
  meta: {
    type: "problem",
    docs: {
      description:
        "Disallow raw dialog, alertdialog, tablist, and switch ARIA roles outside src/renderer/src/components/ui/.",
    },
    messages: {
      rawUiRole:
        "Use the shared Base UI primitive from src/renderer/src/components/ui/ instead of a raw ARIA role.",
    },
  },
  createOnce(context) {
    return {
      before() {
        const normalized = context.filename.replaceAll("\\", "/");
        return RENDERER_TSX.test(normalized) && !UI_PRIMITIVES.test(normalized);
      },
      JSXAttribute(node) {
        if (node.name.type !== "JSXIdentifier" || node.name.name !== "role") {
          return;
        }
        const role = staticStringValue(node.value);
        if (role !== undefined && FORBIDDEN_ROLES.has(role)) {
          context.report({ node, messageId: "rawUiRole" });
        }
      },
    };
  },
});
