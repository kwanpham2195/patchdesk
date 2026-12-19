import { defineRule } from "@oxlint/plugins";

const RENDERER_TSX = /(?:^|\/)src\/renderer\/src\/.+\.tsx$/;
const SEPARATOR_OWNER =
  /(?:^|\/)src\/renderer\/src\/components\/ui\/separator\.tsx$/;

/** Route dividers through the shared Separator primitive so styling and accessibility stay consistent. */
export const noRawHrRule = defineRule({
  meta: {
    type: "problem",
    docs: {
      description:
        "Disallow raw <hr> elements in renderer TSX outside separator.tsx.",
    },
    messages: {
      rawHr:
        "Use <Separator /> from src/renderer/src/components/ui/separator.tsx instead of a raw <hr>.",
    },
  },
  createOnce(context) {
    return {
      before() {
        const normalized = context.filename.replaceAll("\\", "/");
        return (
          RENDERER_TSX.test(normalized) && !SEPARATOR_OWNER.test(normalized)
        );
      },
      JSXOpeningElement(node) {
        if (node.name.type === "JSXIdentifier" && node.name.name === "hr") {
          context.report({ node, messageId: "rawHr" });
        }
      },
    };
  },
});
