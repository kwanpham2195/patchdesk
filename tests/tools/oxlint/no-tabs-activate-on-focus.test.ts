import { describe, it } from "vitest";
import { RuleTester } from "oxlint/plugins-dev";

import { noTabsActivateOnFocusRule } from "#tools/oxlint/patchdesk/rules/no-tabs-activate-on-focus";

RuleTester.describe = describe;
RuleTester.it = it;

new RuleTester({
  languageOptions: {
    sourceType: "module",
    parserOptions: { ecmaFeatures: { jsx: true } },
  },
}).run("no-tabs-activate-on-focus", noTabsActivateOnFocusRule, {
  valid: [
    {
      filename: "src/renderer/src/components/settings.tsx",
      code: "export const View = () => <Tabs.List />;",
    },
    {
      filename: "src/other/file.tsx",
      code: "export const View = () => <Tabs.List activateOnFocus />;",
    },
  ],
  invalid: [
    {
      filename: "src/renderer/src/components/settings.tsx",
      code: "export const View = () => <Tabs.List activateOnFocus />;",
      errors: [{ messageId: "activateOnFocus" }],
    },
  ],
});
