import { eslintCompatPlugin } from "@oxlint/plugins";

import { noAsChildRule } from "./rules/no-as-child.ts";
import { noCardOnClickRule } from "./rules/no-card-onclick.ts";
import { noInlineBadgeVariantRule } from "./rules/no-inline-badge-variant.ts";
import { noInlineInsightIconsRule } from "./rules/no-inline-insight-icons.ts";
import { noInternalJargonCopyRule } from "./rules/no-internal-jargon-copy.ts";
import { noIpcChannelLiteralRule } from "./rules/no-ipc-channel-literal.ts";
import { noMethodSpyingRule } from "./rules/no-method-spying.ts";
import { noRawHrRule } from "./rules/no-raw-hr.ts";
import { noRawStorageWriteRule } from "./rules/no-raw-storage-write.ts";
import { noRawUiRolesRule } from "./rules/no-raw-ui-roles.ts";
import { noSensitiveLogMetaRule } from "./rules/no-sensitive-log-meta.ts";
import { noStringPathContainmentRule } from "./rules/no-string-path-containment.ts";
import { noTabsActivateOnFocusRule } from "./rules/no-tabs-activate-on-focus.ts";
import { noUnownedProcessEnvRule } from "./rules/no-unowned-process-env.ts";
import { valibotBoundaryObjectRule } from "./rules/valibot-boundary-object.ts";

/** Patchdesk-owned Oxlint rules, kept outside the vendored anti-slop copy so a reinstall does not drop them. */
const patchdeskPlugin = eslintCompatPlugin({
  meta: { name: "patchdesk" },
  rules: {
    "no-as-child": noAsChildRule,
    "no-card-onclick": noCardOnClickRule,
    "no-inline-badge-variant": noInlineBadgeVariantRule,
    "no-inline-insight-icons": noInlineInsightIconsRule,
    "no-internal-jargon-copy": noInternalJargonCopyRule,
    "no-ipc-channel-literal": noIpcChannelLiteralRule,
    "no-method-spying": noMethodSpyingRule,
    "no-raw-hr": noRawHrRule,
    "no-raw-storage-write": noRawStorageWriteRule,
    "no-raw-ui-roles": noRawUiRolesRule,
    "no-sensitive-log-meta": noSensitiveLogMetaRule,
    "no-string-path-containment": noStringPathContainmentRule,
    "no-tabs-activate-on-focus": noTabsActivateOnFocusRule,
    "no-unowned-process-env": noUnownedProcessEnvRule,
    "valibot-boundary-object": valibotBoundaryObjectRule,
  },
});

export default patchdeskPlugin;
