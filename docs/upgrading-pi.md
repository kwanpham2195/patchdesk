# Updating native Pi support

Patchdesk runs model discovery and Insight generation through the installed Pi CLI ([ADR 0056](adr/0056-run-insights-through-native-cli-accounts.md)).

## Verification checklist

Model discovery is nonpersistent and does not prove generation. Inspect the installed CLI version and protocol before changing the adapter; generate only in fresh session directories.

With explicit model/reasoning and paid-run approval (`AGENTS.md`), verify Brief, Analysis, Guide, and Walkthrough across their real consumers:

- Publication and reopened readers.
- Exact attempt bindings and observed model/reasoning.
- History capture (retained history has unknown completeness).
- Abort acknowledgment and cleanup. Pi's Bash bridge does not prove detached descendants stopped.

Record user-visible changes in `CHANGELOG.md` (`Unreleased`). CLI upgrades do not authorize automatic provider runs.
