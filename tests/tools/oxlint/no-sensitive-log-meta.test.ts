import { describe, it } from "vitest";
import { RuleTester } from "oxlint/plugins-dev";

import { noSensitiveLogMetaRule } from "#tools/oxlint/patchdesk/rules/no-sensitive-log-meta";

RuleTester.describe = describe;
RuleTester.it = it;

new RuleTester({
  languageOptions: { sourceType: "module" },
}).run("no-sensitive-log-meta", noSensitiveLogMetaRule, {
  valid: [
    {
      filename: "src/services/example.ts",
      code: 'logs.write({ level: "info", topic: "sync", message: "done", meta: { reasonCode: "ok", correlationId: "c1" } });',
    },
    {
      filename: "src/renderer/src/example.ts",
      code: 'appLog.warn("sync", "failed", { status: 500 });',
    },
    {
      filename: "tests/services/example.test.ts",
      code: 'logs.write({ meta: { token: "fixture" } });',
    },
  ],
  invalid: [
    {
      filename: "src/services/example.ts",
      code: 'this.dependencies.logs.write({ meta: { token: "abc" } });',
      errors: [{ messageId: "sensitiveLogMeta", data: { name: "token" } }],
    },
    {
      filename: "src/renderer/src/example.ts",
      code: 'appLog.error("auth", "failed", { api_key: "k" });',
      errors: [{ messageId: "sensitiveLogMeta", data: { name: "api_key" } }],
    },
    {
      filename: "src/main/example.ts",
      code: 'logger.info({ providerProse: text, "Authorization": header });',
      errors: [
        { messageId: "sensitiveLogMeta", data: { name: "providerProse" } },
        { messageId: "sensitiveLogMeta", data: { name: "Authorization" } },
      ],
    },
  ],
});
