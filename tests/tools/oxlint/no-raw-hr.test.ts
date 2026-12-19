import { describe, it } from "vitest";
import { RuleTester } from "oxlint/plugins-dev";

import { noRawHrRule } from "#tools/oxlint/patchdesk/rules/no-raw-hr";

RuleTester.describe = describe;
RuleTester.it = it;

new RuleTester({
  languageOptions: {
    sourceType: "module",
    parserOptions: { ecmaFeatures: { jsx: true } },
  },
}).run("no-raw-hr", noRawHrRule, {
  valid: [
    {
      filename: "src/renderer/src/components/ui/separator.tsx",
      code: "export const Separator = () => <hr />;",
    },
    {
      filename: "src/renderer/src/components/example.tsx",
      code: "export const View = () => <Separator />;",
    },
  ],
  invalid: [
    {
      filename: "src/renderer/src/components/example.tsx",
      code: "export const View = () => <hr />;",
      errors: [{ messageId: "rawHr" }],
    },
  ],
});
