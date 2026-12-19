---
name: release
description: Cut a Patchdesk release, publish a drafted one, or bump the Homebrew cask and install the latest version. Use when the maintainer asks to release, ship a version, publish, or install the latest Patchdesk.
---

# Release Patchdesk

`CONTRIBUTING.md` (`## Release`) owns the commands and what each script refuses. This skill adds the order the maintainer expects, where to stop, and operational gotchas. Read that section first.

Run every outward write here (tag push, `gh release edit`, tap push) from the main session. Subagents get denied on `gh release` and `git push`; delegate only read-only checks.

## Inputs

- Version: the one the maintainer names. Otherwise bump the patch number of the last tag (`git tag --sort=-creatordate | head -1`) and state the choice in the first update.
- "just do it" (or "publish and bump") in the request: skip the stop in step 6.
- "install the latest version" alone: run steps 8 and 9 for the latest published release.

## Steps

1. Sync and gate. Branch `chore/release-<version>` from `origin/main` after `git fetch origin`, with a clean tree. If the main checkout is dirty or on another branch, do not switch, stash, or clean it: create a temporary worktree (`git worktree add -b chore/release-<version> /tmp/patchdesk-release-<version> origin/main`) and run `pnpm install` there. Run `pnpm check > /tmp/check.txt 2>&1; echo "EXIT=$?"` (PR CI is paused). Trash any leftover untracked `release-notes.md` so `release:prepare` does not refuse.

2. Check issues against the changelog.
   - Open bugs: `gh issue list --label bug --state open --json number,title`. List them in the step 6 report; they do not block.
   - Fixed but open: collect every `#n` in `CHANGELOG.md` `## Unreleased` and `git log v<last>..HEAD`, inspect each with `gh issue view <n> --json state,title` (skip PRs), and close open issues whose fix landed (`gh issue close <n> --comment "Fixed in <sha>; ships in <version>."`). Leave standing or partly done issues open and list them.

3. Tighten the changelog using the `update-changelog` skill. Keep each `Unreleased` entry to one or two sentences (user-visible change, then issue numbers). Commit separately (`docs(changelog): tighten <version> entries`) because `release:prepare` refuses a dirty tree.

4. Prepare, commit, land, and tag per `CONTRIBUTING.md` (`## Release` steps 2–3). In a release worktree, after rebase merge use `git fetch origin && git switch --detach origin/main` so HEAD is the rewritten merged `chore: release <version>` commit before tagging and pushing the tag only.

5. Wait for the `Release` workflow (`gh run list --workflow Release --limit 1`, then `gh run watch <id> --exit-status`, ~10 min). If it fails, stop and report the failing step with `gh run view <id> --log-failed`. Fall back to the local release chain in `CONTRIBUTING.md` only when the workflow cannot run.

6. Stop for "publish". Show: version and tag commit, `gh release view v<version>` notes, attached assets (`.dmg` and `.zip`), issues closed in step 2, open bugs, and issues left open. End the turn and wait for "publish" unless the request said "just do it".

7. Publish: `gh release edit v<version> --draft=false --latest`. Confirm with `gh api repos/kwanpham2195/patchdesk/releases/latest --jq .tag_name` (`gh release view --json isLatest` has no such field).

8. Bump the cask per `CONTRIBUTING.md` (`## Release` step 6). Pull the tap (`git -C /opt/homebrew/Homebrew/Library/Taps/kwanpham2195/homebrew-patchdesk pull --ff-only`) first. Because CI does not leave the `.dmg` locally, run `gh release download v<version> --pattern 'Patchdesk-<version>-arm64.dmg' --dir release --clobber` before `pnpm release:cask <version>`, then commit and push the tap diff.

9. Install locally: `brew update && brew audit --cask kwanpham2195/patchdesk/patchdesk && brew upgrade --cask patchdesk`, then `xattr -dr com.apple.quarantine /Applications/Patchdesk.app` (Homebrew quarantines ad-hoc signed upgrades; macOS otherwise refuses to open the app). Verify with `defaults read /Applications/Patchdesk.app/Contents/Info CFBundleShortVersionString`.

## Homebrew gotchas

- `brew audit --cask` rejects `url ..., verified:` and `depends_on macos: ">= :monterey"`. Keep the bare `url` and `depends_on macos: :monterey`.
- `release:cask` edits only `version` and `sha256`; keep the ADR 0052 `binary` line intact.
- `--no-quarantine` no longer exists; always run `xattr -dr com.apple.quarantine` after upgrade.
- Homebrew 7 trusts a fully qualified cask on install; skip `brew trust --tap`.

## Report

Lead with one line: `Released <version>: published, cask bumped, installed <installed version>` (or where it stopped). Then the tag SHA, the Release run URL, closed issues, issues left open, and any skipped step with its reason.
