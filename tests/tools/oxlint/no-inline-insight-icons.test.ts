import { describe, it } from "vitest";
import { RuleTester } from "oxlint/plugins-dev";

import { noInlineInsightIconsRule } from "#tools/oxlint/patchdesk/rules/no-inline-insight-icons";

RuleTester.describe = describe;
RuleTester.it = it;

new RuleTester({
  languageOptions: { sourceType: "module" },
}).run("no-inline-insight-icons", noInlineInsightIconsRule, {
  valid: [
    {
      filename: "src/renderer/src/insight-icons.ts",
      code: 'import { BookOpen, FileText, Sparkles } from "lucide-react"; export const icons = [BookOpen, FileText, Sparkles];',
    },
    {
      filename: "src/renderer/src/components/example.tsx",
      code: 'import { Check } from "lucide-react"; export const icon = Check;',
    },
    {
      filename: "src/renderer/src/components/example.tsx",
      code: 'import { FileText } from "other-icons"; export const icon = FileText;',
    },
  ],
  invalid: [
    {
      filename: "src/renderer/src/components/example.tsx",
      code: 'import { FileText } from "lucide-react"; export const icon = FileText;',
      errors: [{ messageId: "inlineInsightIcon", data: { name: "FileText" } }],
    },
    {
      filename: "src/renderer/src/components/example.tsx",
      code: 'import { Sparkles as Magic, BookOpen } from "lucide-react"; export const icons = [Magic, BookOpen];',
      errors: [
        { messageId: "inlineInsightIcon", data: { name: "Sparkles" } },
        { messageId: "inlineInsightIcon", data: { name: "BookOpen" } },
      ],
    },
  ],
});
