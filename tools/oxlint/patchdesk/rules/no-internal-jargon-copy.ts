/* oxlint-disable anti-slop/no-runtime-typeof -- ESTree literal values are untyped until narrowed. */
import { defineRule } from "@oxlint/plugins";

import type { ESTree } from "@oxlint/plugins";

const RENDERER_COPY_FILE =
  /(?:^|\/)src\/renderer\/src\/(?:.+\.tsx|.*-copy\.ts)$/;
const INTERNAL_JARGON = /\b(Electron process|alias manifest)\b/i;

function isModuleSpecifier(node: ESTree.StringLiteral): boolean {
  const { parent } = node;
  return (
    (parent.type === "ImportDeclaration" ||
      parent.type === "ExportNamedDeclaration" ||
      parent.type === "ExportAllDeclaration" ||
      parent.type === "ImportExpression") &&
    parent.source === node
  );
}

/** Prevent internal runtime jargon from leaking into user-facing renderer copy. */
export const noInternalJargonCopyRule = defineRule({
  meta: {
    type: "problem",
    docs: {
      description:
        "Disallow internal architecture jargon terms in renderer TSX and *-copy.ts files.",
    },
    messages: {
      internalJargonCopy:
        'Do not use internal architecture jargon ("{{term}}") in user-facing renderer copy.',
    },
  },
  createOnce(context) {
    function checkText(node: ESTree.Node, text: string) {
      const match = INTERNAL_JARGON.exec(text);
      if (match?.[1] !== undefined) {
        context.report({
          node,
          messageId: "internalJargonCopy",
          data: { term: match[1] },
        });
      }
    }

    return {
      before() {
        return RENDERER_COPY_FILE.test(context.filename.replaceAll("\\", "/"));
      },
      JSXText(node) {
        checkText(node, node.value);
      },
      Literal(node) {
        if (typeof node.value !== "string" || isModuleSpecifier(node)) return;
        checkText(node, node.value);
      },
      TemplateElement(node) {
        checkText(node, node.value.cooked ?? node.value.raw);
      },
    };
  },
});
