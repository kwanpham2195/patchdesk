import { describe, expect, it } from "vitest";

import { checkDocContent } from "#scripts/check-doc-refs.mjs";

const context = {
  pathExists: (relPath: string) =>
    relPath === "src/real.ts" || relPath === "docs/adr",
  scripts: new Set(["lint", "check:package"]),
};

describe("checkDocContent", () => {
  it("accepts existing paths, templates, build outputs, prose mentions, and valid pnpm scripts", () => {
    const content = [
      "See `src/real.ts:12`, `docs/adr/`, `src/*.ts`, `out/main/index.js`, and `pnpm lint`.",
      "pnpm prints its banner on pnpm 8.8.0.",
      "```bash",
      "pnpm check:package root",
      "```",
    ].join("\n");
    expect(checkDocContent("AGENTS.md", content, context)).toEqual([]);
  });

  it("flags missing paths, unknown pnpm scripts, and unsupported check:package targets", () => {
    const content = [
      "Read `src/missing.ts`.",
      "Run `pnpm nonexistent`.",
      "Run `pnpm check:package insight`.",
    ].join("\n");
    const violations = checkDocContent("AGENTS.md", content, context);
    expect(violations).toHaveLength(3);
    expect(violations.map((v) => v.ref)).toEqual([
      "src/missing.ts",
      "pnpm nonexistent",
      "pnpm check:package insight",
    ]);
  });
});
