import { defineRule } from "@oxlint/plugins";

const RENDERER_SRC = /(?:^|\/)src\/renderer\/src\//;
const INSIGHT_ICONS_OWNER = /(?:^|\/)src\/renderer\/src\/insight-icons\.ts$/;
const INSIGHT_GLYPHS = new Set(["FileText", "Sparkles", "BookOpen"]);

/** Keep Insight glyph mappings centralized so every surface displays the same icon per Insight type. */
export const noInlineInsightIconsRule = defineRule({
  meta: {
    type: "problem",
    docs: {
      description:
        "Disallow importing Insight glyphs directly from lucide-react outside src/renderer/src/insight-icons.ts.",
    },
    messages: {
      inlineInsightIcon:
        "Import Insight glyphs from INSIGHT_ICONS in src/renderer/src/insight-icons.ts instead of importing {{name}} directly from lucide-react.",
    },
  },
  createOnce(context) {
    return {
      before() {
        const normalized = context.filename.replaceAll("\\", "/");
        return (
          RENDERER_SRC.test(normalized) && !INSIGHT_ICONS_OWNER.test(normalized)
        );
      },
      ImportDeclaration(node) {
        if (node.source.value !== "lucide-react" || node.importKind === "type")
          return;
        for (const specifier of node.specifiers) {
          if (
            specifier.type !== "ImportSpecifier" ||
            specifier.importKind === "type"
          ) {
            continue;
          }
          const imported =
            specifier.imported.type === "Identifier"
              ? specifier.imported.name
              : specifier.imported.value;
          if (INSIGHT_GLYPHS.has(imported)) {
            context.report({
              node: specifier,
              messageId: "inlineInsightIcon",
              data: { name: imported },
            });
          }
        }
      },
    };
  },
});
