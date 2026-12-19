import { defineRule } from "@oxlint/plugins";

const RENDERER_TSX = /(?:^|\/)src\/renderer\/src\/.+\.tsx$/;

/** Patchdesk uses manual tab activation so arrow-key browsing never triggers tab side effects. */
export const noTabsActivateOnFocusRule = defineRule({
  meta: {
    type: "problem",
    docs: {
      description:
        "Disallow activateOnFocus in renderer TSX; Patchdesk uses manual tab activation.",
    },
    messages: {
      activateOnFocus:
        "Do not pass activateOnFocus; Patchdesk uses manual tab activation.",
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
          node.name.name === "activateOnFocus"
        ) {
          context.report({ node, messageId: "activateOnFocus" });
        }
      },
    };
  },
});
