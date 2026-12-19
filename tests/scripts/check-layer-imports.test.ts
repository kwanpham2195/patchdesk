import { describe, expect, it } from "vitest";

import {
  findLayerViolations,
  findLayerViolationsInFiles,
} from "#scripts/check-layer-imports.mjs";

describe("layer import and git-apply guard", () => {
  it("restricts electron imports to src/main/", () => {
    expect(
      findLayerViolations(
        "src/main/window.ts",
        'import { BrowserWindow } from "electron"; export const win = BrowserWindow;',
      ),
    ).toEqual([]);
    expect(
      findLayerViolations(
        "src/services/window.ts",
        'import type { BrowserWindow } from "electron"; export type Win = BrowserWindow;',
      ),
    ).toHaveLength(1);
  });

  it("restricts src/domain/ to relative imports and valibot", () => {
    expect(
      findLayerViolations(
        "src/domain/model.ts",
        'import * as v from "valibot"; import { ok } from "./result"; export const x = [v, ok];',
      ),
    ).toEqual([]);
    expect(
      findLayerViolations(
        "src/domain/model.ts",
        'import { join } from "node:path"; export const x = join;',
      ),
    ).toHaveLength(1);
  });

  it("allows type-only server imports in renderer and mcp but rejects runtime imports", () => {
    expect(
      findLayerViolations(
        "src/renderer/src/api.ts",
        'import type { DesktopResponse } from "#src/main/ipc-contract"; export type R = DesktopResponse;',
      ),
    ).toEqual([]);
    expect(
      findLayerViolations(
        "src/renderer/src/api.ts",
        'import { readFile } from "node:fs"; import { run } from "#src/services/run"; export const x = [readFile, run];',
      ),
    ).toHaveLength(2);
    expect(
      findLayerViolations(
        "src/mcp/setup.ts",
        'import type { Setup } from "#src/services/setup"; export type S = Setup;',
      ),
    ).toEqual([]);
    expect(
      findLayerViolations(
        "src/mcp/setup.ts",
        'import { setup } from "#src/services/setup"; export const s = setup;',
      ),
    ).toHaveLength(1);
  });

  it("enforces the #809 adapter-to-service allowlist and detects stale entries", () => {
    expect(
      findLayerViolations(
        "src/adapters/storage/other-store.ts",
        'import { helper } from "#src/services/helper"; export const h = helper;',
      ),
    ).toHaveLength(1);
    const result = findLayerViolationsInFiles([
      {
        path: "src/adapters/storage/insight-evidence-store.ts",
        source:
          'import { logInsightEvidenceFailure } from "#src/services/insight-evidence-diagnostic"; export const f = logInsightEvidenceFailure;',
      },
    ]);
    expect(result.violations).toHaveLength(2);
    expect(result.violations.join("\n")).toContain("stale #809");
  });

  it("restricts git apply to local-apply-service.ts and bans --index", () => {
    expect(
      findLayerViolations(
        "src/services/other.ts",
        'export const run = (git: { run: (a: string[]) => void }) => git.run(["git", "-C", root, "apply", patch]);',
      ),
    ).toHaveLength(1);
    expect(
      findLayerViolations(
        "src/services/local-apply-service.ts",
        'export const run = (git: { run: (a: string[]) => void }) => git.run(["git", "-C", root, "apply", "--index", patch]);',
      ),
    ).toHaveLength(1);
    expect(
      findLayerViolations(
        "src/services/local-apply-service.ts",
        'export const run = (git: { run: (a: string[]) => void }) => git.run(["git", "-C", root, "apply", "--check", patch]);',
      ),
    ).toEqual([]);
  });
});
