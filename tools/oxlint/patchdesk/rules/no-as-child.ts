import { defineRule } from "@oxlint/plugins";

const RENDERER_TSX = /(?:^|\/)src\/renderer\/src\/.+\.tsx$/;

/** Patchdesk uses Base UI primitives, which compose via the render prop rather than Radix's asChild. */
export const noAsChildRule = defineRule({
  meta: {
    type: "problem",
    docs: {
      description: "Disallow the Radix asChild prop in renderer TSX.",
    },
    messages: {
      asChild:
        "Patchdesk uses Base UI, not Radix; replace asChild with the render prop.",
    },
  },
  createOnce(context) {
    return {
      before() {
        return RENDERER_TSX.test(context.filename.replaceAll("\\", "/"));
      },
      JSXAttribute(node) {
        if (
          node.name.type === "JSXIdentifier" &&
          node.name.name === "asChild"
        ) {
          context.report({ node, messageId: "asChild" });
        }
      },
    };
  },
});
