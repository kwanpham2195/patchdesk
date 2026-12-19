import { describe, it } from "vitest";
import { RuleTester } from "oxlint/plugins-dev";

import { noCardOnClickRule } from "#tools/oxlint/patchdesk/rules/no-card-onclick";

RuleTester.describe = describe;
RuleTester.it = it;

new RuleTester({
  languageOptions: {
    sourceType: "module",
    parserOptions: { ecmaFeatures: { jsx: true } },
  },
}).run("no-card-onclick", noCardOnClickRule, {
  valid: [
    {
      filename: "src/renderer/src/components/example.tsx",
      code: "export const View = () => <Card><button onClick={run}>Open</button></Card>;",
    },
    {
      filename: "src/other/example.tsx",
      code: "export const View = () => <Card onClick={run} />;",
    },
  ],
  invalid: [
    {
      filename: "src/renderer/src/components/example.tsx",
      code: "export const View = () => <Card onClick={run}>Open</Card>;",
      errors: [{ messageId: "cardOnClick" }],
    },
  ],
});
