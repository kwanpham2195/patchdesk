import { describe, it } from "vitest";
import { RuleTester } from "oxlint/plugins-dev";

import { noInlineBadgeVariantRule } from "#tools/oxlint/patchdesk/rules/no-inline-badge-variant";

RuleTester.describe = describe;
RuleTester.it = it;

new RuleTester({
  languageOptions: {
    sourceType: "module",
    parserOptions: { ecmaFeatures: { jsx: true } },
  },
}).run("no-inline-badge-variant", noInlineBadgeVariantRule, {
  valid: [
    {
      filename: "src/renderer/src/components/example.tsx",
      code: "export const View = ({ state }: { state: string }) => <Badge variant={badgeVariant(state)}>Ready</Badge>;",
    },
    {
      filename: "src/renderer/src/components/example.tsx",
      code: 'export const View = () => <Badge variant="secondary">Ready</Badge>;',
    },
    {
      filename: "src/renderer/src/components/example.tsx",
      code: "export const View = ({ ok }: { ok: boolean }) => <Other variant={ok ? 'default' : 'destructive'} />;",
    },
    {
      filename: "src/other/example.tsx",
      code: "export const View = ({ ok }: { ok: boolean }) => <Badge variant={ok ? 'default' : 'secondary'} />;",
    },
  ],
  invalid: [
    {
      filename: "src/renderer/src/components/example.tsx",
      code: "export const View = ({ ok }: { ok: boolean }) => <Badge variant={ok ? 'default' : 'destructive'}>Ready</Badge>;",
      errors: [{ messageId: "inlineBadgeVariant" }],
    },
    {
      filename: "src/renderer/src/components/example.tsx",
      code: "export const View = ({ variant }: { variant?: string }) => <Badge variant={variant ?? 'secondary'}>Ready</Badge>;",
      errors: [{ messageId: "inlineBadgeVariant" }],
    },
    {
      filename: "src/renderer/src/components/example.tsx",
      code: "export const View = ({ ok }: { ok: boolean }) => <Badge variant={(ok ? 'default' : 'outline') as 'default'}>Ready</Badge>;",
      errors: [{ messageId: "inlineBadgeVariant" }],
    },
  ],
});
