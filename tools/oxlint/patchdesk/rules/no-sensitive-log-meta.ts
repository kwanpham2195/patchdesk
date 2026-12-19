/* oxlint-disable anti-slop/no-runtime-typeof -- ESTree literal values are untyped until narrowed. */
import { defineRule } from "@oxlint/plugins";

import type { ESTree } from "@oxlint/plugins";

const SRC_FILE = /(?:^|\/)src\//;
const SENSITIVE_KEY =
  /^(token|secret|password|apiKey|api_key|authorization|prompt|rawArgs|rawToolArgs|sourceBody|providerProse)$/i;
const LOGGER_OBJECTS = new Set(["appLog", "logger"]);

function receiverName(expression: ESTree.Expression): string | undefined {
  if (expression.type === "Identifier") return expression.name;
  if (
    expression.type === "MemberExpression" &&
    !expression.computed &&
    expression.property.type === "Identifier"
  ) {
    return expression.property.name;
  }
  return undefined;
}

function isLogCall(callee: ESTree.CallExpression["callee"]): boolean {
  if (callee.type !== "MemberExpression" || callee.computed) return false;
  if (callee.property.type !== "Identifier") return false;
  const receiver = receiverName(callee.object);
  if (receiver === "logs") return callee.property.name === "write";
  return receiver !== undefined && LOGGER_OBJECTS.has(receiver);
}

function propertyKeyName(property: ESTree.ObjectProperty): string | undefined {
  const { key } = property;
  if (!property.computed && key.type === "Identifier") return key.name;
  if (key.type === "Literal" && typeof key.value === "string") return key.value;
  if (key.type === "TemplateLiteral" && key.expressions.length === 0) {
    return key.quasis[0]?.value.cooked ?? undefined;
  }
  return undefined;
}

function inspectExpression(
  expression: ESTree.Expression | ESTree.SpreadElement,
  report: (property: ESTree.ObjectProperty, name: string) => void,
): void {
  switch (expression.type) {
    case "ObjectExpression":
      for (const property of expression.properties) {
        if (property.type === "SpreadElement") {
          inspectExpression(property.argument, report);
          continue;
        }
        const name = propertyKeyName(property);
        if (name !== undefined && SENSITIVE_KEY.test(name)) {
          report(property, name);
        }
        inspectExpression(property.value, report);
      }
      return;
    case "ArrayExpression":
      for (const element of expression.elements) {
        if (element !== null) inspectExpression(element, report);
      }
      return;
    case "SpreadElement":
      inspectExpression(expression.argument, report);
      return;
    case "ConditionalExpression":
      inspectExpression(expression.consequent, report);
      inspectExpression(expression.alternate, report);
      return;
    case "LogicalExpression":
      inspectExpression(expression.left, report);
      inspectExpression(expression.right, report);
      return;
    case "CallExpression":
      for (const arg of expression.arguments) inspectExpression(arg, report);
      return;
    case "TSAsExpression":
    case "TSSatisfiesExpression":
    case "ParenthesizedExpression":
      inspectExpression(expression.expression, report);
      return;
    default:
      return;
  }
}

/** Prevent credentials, prompts, raw tool arguments, and provider prose from entering structured logs. */
export const noSensitiveLogMetaRule = defineRule({
  meta: {
    type: "problem",
    docs: {
      description:
        "Disallow sensitive property keys inside logs.write, appLog.*, and logger.* calls in src/.",
    },
    messages: {
      sensitiveLogMeta:
        'Do not log sensitive field "{{name}}"; log bounded reason codes and correlation IDs instead.',
    },
  },
  createOnce(context) {
    return {
      before() {
        return SRC_FILE.test(context.filename.replaceAll("\\", "/"));
      },
      CallExpression(node) {
        if (!isLogCall(node.callee)) return;
        for (const arg of node.arguments) {
          inspectExpression(arg, (property, name) => {
            context.report({
              node: property,
              messageId: "sensitiveLogMeta",
              data: { name },
            });
          });
        }
      },
    };
  },
});
