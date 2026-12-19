import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";

import { checkRepoLayout } from "#scripts/check-repo-layout.mjs";

const fixtures: string[] = [];
afterEach(async () => {
  for (const dir of fixtures.splice(0)) {
    await rm(dir, { recursive: true, force: true });
  }
});

type OxlintFixtureConfig = {
  readonly overrides: ReadonlyArray<{
    readonly files: ReadonlyArray<string>;
    readonly rules: Readonly<Record<string, string>>;
  }>;
};

type PackageFixture = {
  readonly dependencies?: Readonly<Record<string, string>>;
  readonly devDependencies?: Readonly<Record<string, string>>;
};

async function makeRepo(
  oxlint: OxlintFixtureConfig = {
    overrides: [
      {
        files: ["tests/**"],
        rules: {
          "anti-slop/require-safety-comment-for-type-assertion": "off",
        },
      },
    ],
  },
  pkg: PackageFixture = {
    dependencies: { valibot: "^1.0.0" },
    devDependencies: {},
  },
) {
  const root = await mkdtemp(join(tmpdir(), "patchdesk-layout-"));
  fixtures.push(root);
  await writeFile(join(root, ".oxlintrc.json"), JSON.stringify(oxlint));
  await writeFile(join(root, "package.json"), JSON.stringify(pkg));
  return root;
}

describe("checkRepoLayout", () => {
  it("passes on a compliant layout and allows the tests/** safety-comment override", async () => {
    const root = await makeRepo();
    expect(checkRepoLayout(root)).toEqual([]);
  });

  it("rejects CONTEXT.md and retired .agents folders", async () => {
    const root = await makeRepo();
    await writeFile(join(root, "CONTEXT.md"), "# Context\n");
    await mkdir(join(root, ".agents/PLANS"), { recursive: true });
    const violations = checkRepoLayout(root);
    expect(violations.join("\n")).toContain("CONTEXT.md");
    expect(violations.join("\n")).toContain(".agents/PLANS");
  });

  it("rejects glob overrides that weaken anti-slop rules outside the allowlist", async () => {
    const root = await makeRepo({
      overrides: [
        {
          files: ["src/**"],
          rules: { "anti-slop/no-runtime-typeof": "off" },
        },
      ],
    });
    expect(checkRepoLayout(root).join("\n")).toContain(
      "anti-slop/no-runtime-typeof",
    );
  });

  it("rejects forbidden animation and axe dependencies", async () => {
    const root = await makeRepo(undefined, {
      dependencies: { motion: "^12.0.0" },
      devDependencies: { "@axe-core/playwright": "^4.0.0" },
    });
    const text = checkRepoLayout(root).join("\n");
    expect(text).toContain("motion");
    expect(text).toContain("@axe-core/playwright");
  });
});
