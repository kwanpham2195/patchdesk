import { defineRule } from "@oxlint/plugins";

import type { ESTree } from "@oxlint/plugins";

const RENDERER_TSX = /(?:^|\/)src\/renderer\/src\/.+\.tsx$/;

function unwrapExpression(expression: ESTree.Expression): ESTree.Expression {
  let current = expression;
  while (
    current.type === "ParenthesizedExpression" ||
    current.type === "TSAsExpression" ||
    current.type === "TSSatisfiesExpression" ||
    current.type === "TSNonNullExpression"
  ) {
    current = current.expression;
  }
  return current;
}

/** Keep <Badge> variant selection in plain helper functions so state-to-tone mappings stay reusable and consistent. */
export const noInlineBadgeVariantRule = defineRule({
  meta: {
    type: "problem",
    docs: {
      description:
        "Disallow ConditionalExpression and LogicalExpression directly inside <Badge variant={...}> in renderer TSX.",
    },
    messages: {
      inlineBadgeVariant:
        "Derive <Badge> variant from a plain helper function instead of an inline expression at the call site.",
    },
  },
  createOnce(context) {
    return {
      before() {
        return RENDERER_TSX.test(context.filename.replaceAll("\\", "/"));
      },
      JSXOpeningElement(node) {
        if (node.name.type !== "JSXIdentifier" || node.name.name !== "Badge") {
          return;
        }
        for (const attribute of node.attributes) {
          if (
            attribute.type !== "JSXAttribute" ||
            attribute.name.type !== "JSXIdentifier" ||
            attribute.name.name !== "variant" ||
            attribute.value?.type !== "JSXExpressionContainer" ||
            attribute.value.expression.type === "JSXEmptyExpression"
          ) {
            continue;
          }
          const expression = unwrapExpression(attribute.value.expression);
          if (
            expression.type === "ConditionalExpression" ||
            expression.type === "LogicalExpression"
          ) {
            context.report({
              node: attribute.value.expression,
              messageId: "inlineBadgeVariant",
            });
          }
        }
      },
    };
  },
});
