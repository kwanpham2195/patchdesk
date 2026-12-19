import { describe, it } from "vitest";
import { RuleTester } from "oxlint/plugins-dev";

import { noAsChildRule } from "#tools/oxlint/patchdesk/rules/no-as-child";

RuleTester.describe = describe;
RuleTester.it = it;

new RuleTester({
  languageOptions: {
    sourceType: "module",
    parserOptions: { ecmaFeatures: { jsx: true } },
  },
}).run("no-as-child", noAsChildRule, {
  valid: [
    {
      filename: "src/renderer/src/components/example.tsx",
      code: "export const View = () => <Trigger render={<button />} />;",
    },
    {
      filename: "src/other/example.tsx",
      code: "export const View = () => <Trigger asChild />;",
    },
  ],
  invalid: [
    {
      filename: "src/renderer/src/components/example.tsx",
      code: "export const View = () => <Trigger asChild><button /></Trigger>;",
      errors: [{ messageId: "asChild" }],
    },
  ],
});
