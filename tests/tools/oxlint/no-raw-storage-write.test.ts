import { describe, it } from "vitest";
import { RuleTester } from "oxlint/plugins-dev";

import { noRawStorageWriteRule } from "#tools/oxlint/patchdesk/rules/no-raw-storage-write";

RuleTester.describe = describe;
RuleTester.it = it;

new RuleTester({
  languageOptions: { sourceType: "module" },
}).run("no-raw-storage-write", noRawStorageWriteRule, {
  valid: [
    {
      filename: "src/adapters/storage/json-file.ts",
      code: 'import { writeFile } from "node:fs/promises"; export const save = (p, b) => writeFile(p, b);',
    },
    {
      filename: "src/adapters/storage/guide-preparation-store.ts",
      code: 'import { open } from "node:fs/promises"; export const save = async (p, b) => { const file = await open(p, "wx"); await file.writeFile(b); };',
    },
    {
      filename: "src/services/other.ts",
      code: 'import { writeFileSync } from "node:fs"; export const save = (p, b) => writeFileSync(p, b);',
    },
  ],
  invalid: [
    {
      filename: "src/adapters/storage/example-store.ts",
      code: 'import { writeFile } from "node:fs/promises"; export const save = (p, b) => writeFile(p, b);',
      errors: [{ messageId: "rawStorageWrite", data: { name: "writeFile" } }],
    },
    {
      filename: "src/adapters/storage/example-store.ts",
      code: 'import { writeFileSync as saveSync } from "node:fs"; export const save = (p, b) => saveSync(p, b);',
      errors: [
        { messageId: "rawStorageWrite", data: { name: "writeFileSync" } },
      ],
    },
    {
      filename: "src/adapters/storage/example-store.ts",
      code: 'import * as fs from "node:fs"; export const save = (p, b) => fs.writeFileSync(p, b);',
      errors: [
        { messageId: "rawStorageWrite", data: { name: "writeFileSync" } },
      ],
    },
  ],
});
