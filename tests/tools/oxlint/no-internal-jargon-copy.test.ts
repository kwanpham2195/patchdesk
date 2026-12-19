import { describe, it } from "vitest";
import { RuleTester } from "oxlint/plugins-dev";

import { noInternalJargonCopyRule } from "#tools/oxlint/patchdesk/rules/no-internal-jargon-copy";

RuleTester.describe = describe;
RuleTester.it = it;

new RuleTester({
  languageOptions: {
    sourceType: "module",
    parserOptions: { ecmaFeatures: { jsx: true } },
  },
}).run("no-internal-jargon-copy", noInternalJargonCopyRule, {
  valid: [
    {
      filename: "src/renderer/src/components/example.tsx",
      code: "export const View = () => <p>Desktop app restarted cleanly.</p>;",
    },
    {
      filename: "src/renderer/src/review-copy.ts",
      code: 'export const COPY = "Failed to load saved diff.";',
    },
    {
      filename: "src/renderer/src/components/example.tsx",
      code: 'import { foo } from "./electron process"; export { foo } from "./alias manifest"; export const x = foo;',
    },
    {
      filename: "src/renderer/src/helpers.ts",
      code: 'export const NOTE = "Electron process restarted";',
    },
    {
      filename: "src/main/example.ts",
      code: 'export const NOTE = "alias manifest missing";',
    },
  ],
  invalid: [
    {
      filename: "src/renderer/src/components/example.tsx",
      code: "export const View = () => <p>Restart the Electron process.</p>;",
      errors: [
        { messageId: "internalJargonCopy", data: { term: "Electron process" } },
      ],
    },
    {
      filename: "src/renderer/src/review-copy.ts",
      code: 'export const COPY = "The alias manifest is stale.";',
      errors: [
        { messageId: "internalJargonCopy", data: { term: "alias manifest" } },
      ],
    },
    {
      filename: "src/renderer/src/components/example.tsx",
      code: "export const msg = (n: number) => `Electron Process exited (${n})`;",
      errors: [
        { messageId: "internalJargonCopy", data: { term: "Electron Process" } },
      ],
    },
    {
      filename: "src/renderer/src/review-copy.ts",
      code: "export const msg = `Missing Alias Manifest file`;",
      errors: [
        { messageId: "internalJargonCopy", data: { term: "Alias Manifest" } },
      ],
    },
  ],
});
