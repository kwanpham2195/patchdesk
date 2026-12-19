import { describe, it } from "vitest";
import { RuleTester } from "oxlint/plugins-dev";

import { valibotBoundaryObjectRule } from "#tools/oxlint/patchdesk/rules/valibot-boundary-object";

RuleTester.describe = describe;
RuleTester.it = it;

new RuleTester({
  languageOptions: { sourceType: "module" },
}).run("valibot-boundary-object", valibotBoundaryObjectRule, {
  valid: [
    {
      filename: "src/adapters/github/github-wire-schemas.ts",
      code: 'import * as v from "valibot"; export const schema = v.looseObject({ id: v.string() });',
    },
    {
      filename: "src/adapters/storage/check-summary-schema.ts",
      code: 'import * as v from "valibot"; export const schema = v.strictObject({ id: v.string() });',
    },
    {
      filename: "src/domain/example.ts",
      code: 'import * as v from "valibot"; export const schema = v.object({ id: v.string() });',
    },
  ],
  invalid: [
    {
      filename: "src/adapters/github/github-wire-schemas.ts",
      code: 'import * as v from "valibot"; export const schema = v.strictObject({ id: v.string() });',
      errors: [{ messageId: "githubWireObject" }],
    },
    {
      filename: "src/adapters/github/github-wire-schemas.ts",
      code: 'import { object } from "valibot"; export const schema = object({ id: "x" });',
      errors: [{ messageId: "githubWireObject" }],
    },
    {
      filename: "src/adapters/storage/review-remote-schemas.ts",
      code: 'import * as v from "valibot"; export const schema = v.looseObject({ id: v.string() });',
      errors: [{ messageId: "storageStrictObject" }],
    },
    {
      filename: "src/adapters/storage/check-summary-schema.ts",
      code: 'import { object as obj } from "valibot"; export const schema = obj({ id: "x" });',
      errors: [{ messageId: "storageStrictObject" }],
    },
  ],
});
