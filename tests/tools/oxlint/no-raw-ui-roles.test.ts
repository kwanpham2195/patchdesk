import { describe, it } from "vitest";
import { RuleTester } from "oxlint/plugins-dev";

import { noRawUiRolesRule } from "#tools/oxlint/patchdesk/rules/no-raw-ui-roles";

RuleTester.describe = describe;
RuleTester.it = it;

new RuleTester({
  languageOptions: {
    sourceType: "module",
    parserOptions: { ecmaFeatures: { jsx: true } },
  },
}).run("no-raw-ui-roles", noRawUiRolesRule, {
  valid: [
    {
      filename: "src/renderer/src/components/ui/dialog.tsx",
      code: 'export const Dialog = () => <div role="dialog" />;',
    },
    {
      filename: "src/renderer/src/components/example.tsx",
      code: 'export const Status = () => <p role="status">Ready</p>;',
    },
  ],
  invalid: [
    {
      filename: "src/renderer/src/components/example.tsx",
      code: 'export const Modal = () => <div role="dialog" />;',
      errors: [{ messageId: "rawUiRole" }],
    },
    {
      filename: "src/renderer/src/components/example.tsx",
      code: "export const Confirm = () => <div role={'alertdialog'} />;",
      errors: [{ messageId: "rawUiRole" }],
    },
    {
      filename: "src/renderer/src/components/example.tsx",
      code: "export const Tabs = () => <div role={`tablist`} />;",
      errors: [{ messageId: "rawUiRole" }],
    },
    {
      filename: "src/renderer/src/components/example.tsx",
      code: 'export const Toggle = () => <div role="switch" />;',
      errors: [{ messageId: "rawUiRole" }],
    },
  ],
});
