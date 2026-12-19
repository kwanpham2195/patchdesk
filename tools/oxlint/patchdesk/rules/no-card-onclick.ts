import { defineRule } from "@oxlint/plugins";

const RENDERER_TSX = /(?:^|\/)src\/renderer\/src\/.+\.tsx$/;

/** Keep interactive click targets on native buttons instead of non-interactive Card containers. */
export const noCardOnClickRule = defineRule({
  meta: {
    type: "problem",
    docs: {
      description: "Disallow onClick directly on <Card> in renderer TSX.",
    },
    messages: {
      cardOnClick:
        "Do not attach onClick to <Card>; use a <button> element instead.",
    },
  },
  createOnce(context) {
    return {
      before() {
        return RENDERER_TSX.test(context.filename.replaceAll("\\", "/"));
      },
      JSXOpeningElement(node) {
        if (node.name.type !== "JSXIdentifier" || node.name.name !== "Card") {
          return;
        }
        for (const attribute of node.attributes) {
          if (
            attribute.type === "JSXAttribute" &&
            attribute.name.type === "JSXIdentifier" &&
            attribute.name.name === "onClick"
          ) {
            context.report({ node: attribute, messageId: "cardOnClick" });
          }
        }
      },
    };
  },
});
