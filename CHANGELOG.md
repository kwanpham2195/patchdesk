# Changelog

User-visible changes per release; read it when you ship or look up a change.

## Unreleased

- Fixed the Change intent dialog growing past the window with a long text: the text now scrolls inside its field, and Save and Cancel stay reachable, by scrolling the dialog in a short window. #902

- Changed Mermaid diagrams to use Pele and match the app's light or dark appearance, while keeping source disclosure and full-size viewing. #890

- Fixed the Review navigator collapsing to no visible files below 1100 CSS pixels. Short or highly zoomed windows now scroll the workbench so its diff stays reachable. #817

- Fixed a first launch with nothing set up showing "Dashboard could not be loaded" instead of Set up your workspace, and that error screen having no margin around its heading. #817
- Fixed the titlebar showing a clipped "P…" wordmark in a zoomed window: the wordmark and destination title now hide below 940 pixels wide, and a long workspace name is cut instead of pushing the buttons together. The narrow Visited panel now starts below the macOS window buttons. #817
- Fixed narrow and zoomed windows: the Visited pull requests column opens as a side panel that Escape or a click outside closes, the Pull requests header, the first-run setup buttons and the Settings tabs no longer get cut off at 320 pixels, and the Review workbench file tree shows more than two rows. #817
- Fixed the titlebar overflowing the window at high zoom: below 640 CSS pixels wide, Open local checkout shows as an icon and the Navigate shortcut hint is hidden. #817
- Fixed the main pane being cut off in a narrow or zoomed window: below 640 CSS pixels the Visited pull requests column starts closed and opens over the main pane from its toggle, without changing the saved choice, and the titlebar no longer overlaps down to 320 pixels. #817
- Fixed one corrupt saved Review breaking the shared Review list, `list_local_reviews` and Choose checkout for every repository, and an interrupted workspace upgrade refusing startup when a Review became unreadable or was restored before the retry. #817
- Fixed startup stopping on unreadable saved Reviews during workspace upgrade. Settings reports unavailable Reviews while keeping their files on disk. #817

- Fixed long repository names overflowing Open local checkout, and kept long lists scrollable with Choose checkout visible.

- Added `patchdesk triage`, which writes a context file of version, channel, commit, paths and log locations for a coding agent to diagnose a problem, with a playbook and an issue form. #870
- Added Disconnect GitHub in Settings → Workspace. It keeps local repositories, Local Reviews, watched repositories and saved pull request state, and stops pull request polling; connecting again restores them. #817
- Fixed a disconnected workspace with watched repositories showing "Dashboard could not be loaded" instead of a Connect GitHub screen, and background pull request polling ignoring a connect or disconnect until restart. #817
- Changed the GitHub setup messages to say whether the CLI is missing, signed out, or not answering, and that local reviews still work. #817
- Added a read-only Review, a "Checkout folder not found" banner, Missing badges and a Relocate flow in the app for a local checkout that moved; its sidebar row now says "checkout missing" instead of dropping you on setup, also for repositories upgraded from an older profile. A repository with no checkout in the workspace shows "no checkout" and opens its newest stored Review read-only, with Refresh and Apply off, instead of an error. Two local repositories with the same name are told apart in the sidebar by their parent folder, with the full path in a tooltip. Open local checkout shows each repository's folder, a moved linked worktree's row says "folder missing" and opens its own stored Review, and New workspace can create a workspace without GitHub. #817
- Changed the startup error for a refused profile upgrade to name the profile, the reason and the file to restore, instead of a generic message. It lists the profile backup left by an interrupted earlier run instead of saying none was made. #817
- Fixed first local setup staying blocked after an interruption between saving the repository catalog and activating the workspace. Retrying preserves the saved repository IDs. #817
- Fixed Choose checkout and `patchdesk setup set-checkout` leaving Local Reviews on the previous checkout after a repository change. #817

- Fixed Settings → Workspace silently connecting a disconnected workspace; Connect GitHub now starts account discovery explicitly, in a GitHub card that says the workspace is not connected, and Repositories shows a sentence instead of the Add a repository form. #817
- Added `patchdesk setup relocate-checkout` to point a local repository at its moved checkout, keeping its Reviews, and `patchdesk setup status` now lists a missing local checkout as a step to do. #817
- Added Local Reviews without GitHub: open a local checkout from first run or the titlebar, or register it with `patchdesk setup add-checkout`. #817
- Fixed Analysis omitting "Ran without a change intent" after a Change intent is added to a local Review. #499
- Fixed cancelled Insights replacing a previous result after provider completion, and forwarded cancellation through Brief Reach calculation. #813
- Fixed pi startup and model loading waiting for the version check after cancellation; cancellation stops that check without starting an RPC child. #814
- Fixed concurrent Insight starts reporting storage unavailable when they install the same artifact. #824

## 0.0.20 - 2026-10-28

- Changed all four Insights to run through Codex CLI account or pi CLI account. The bundled API-key runtime is removed; a saved API-key choice opens on your most recent native account instead. #821 #831
- Added Guide in Insights: behavior groups beside complete file diffs, with saved Reviewed groups and reading position. Guide reports files it did not group before finishing, and Others explains them with changed code first. #816 #830
- Changed Insights to read captured evidence as plain files, so the model opens only what it needs on large pull requests. Analysis reads the whole change instead of stopping early. #821
- Added paged Walkthrough and Guide reading with no fixed chapter, section or group limits, a 64 MiB captured-patch ceiling, and saved reviewed marks. Earlier-format results are not imported. #821
- Compacted failed Insights to one line with the reason, the action, and Copy diagnostics, keeping the previous result readable. Run Insights shows each Insight's provider and model.
- Showed Preparing and Cancelling separately from Running, and recovered an active run after a lost start response. Interrupted Walkthrough and Guide runs pause for an explicit Start new generation with a spend acknowledgment. #821
- Kept each native Insight attempt's session history privately for debugging, and raised the Analysis time limit to 20 minutes. #821
- Fixed native Insight cancellation on macOS staying stuck on Cancelling.
- Fixed opening large pull requests with a local checkout, and opening pull requests in the dev app with a local checkout configured.
- Added Update now for shell-installer and disk-image installs. Version 0.0.19 and earlier still show the Homebrew command, so update them once with `curl -fsSL https://raw.githubusercontent.com/kwanpham2195/patchdesk/main/scripts/install-release.sh | sh -s -- --update` after quitting Patchdesk. #808

## 0.0.19 - 2026-10-02

- Changed `pnpm dev` to keep its own settings and Review data, so it no longer changes the installed app. `pnpm dev:copy-profile` copies your workspaces into it. #804

## 0.0.18 - 2026-10-02

- Added update notices: the title bar shows a newer release beside Settings, and Update now upgrades a Homebrew install and reopens Patchdesk. Settings > General > Check for updates turns the daily check off. #800

## 0.0.17 - 2026-10-02

- Added newer models for API key Insight runs, among them Claude Sonnet 5.5, GPT-6.1 Sol, and Grok 4.7 on more providers. Providers retired some, among them Fireworks DeepSeek V4 and Kimi K2 on Together; a saved model no longer listed needs picking again in the run dialog. #748

- Fixed Pull requests sending one search over GitHub's limit at launch when saved filters did not fit the first repository, which could flash a failed state. #793

- Changed the Markdown file Preview in the Diff tab to draw Mermaid diagrams, as pull request descriptions do. #771

## 0.0.16 - 2026-10-01

- Added Signals to the top of the Brief: fixed checks computed from the diff, grouped as Areas, Tests, and Code, each row shown with a count when it matched. #721

- Added a Moves block to the Brief that lists files moved between directories, and stops Flow and Shape notes from covering files that only moved. #713 #715 #718

- Added a Patchdesk agent skill for Claude Code, Codex, and other agents: `npx skills add kwanpham2195/patchdesk --skill patchdesk`. #704

- Changed links in pull request descriptions and comments to show a host chip when they point away from `github.com` or the Review's GitHub host. #699

- Changed Brief Shape to take one note for a directory of similar files instead of one per file. #719

- Changed Brief Flow to draw one view per behavior, up to five. #717

- Changed the packaged app to ignore `NODE_OPTIONS` and `--inspect` and load only its own `app.asar`. #698

- Fixed GitHub refusing a label, assignee, reviewer, draft, base branch, comment, reply, edit, resolve, deletion, dismissal, review, or merge change locking the Review. The refusal now names its cause and the next write stays available. #755

- Fixed a merge Patchdesk or GitHub refuses, such as an unallowed merge method, showing Merge not confirmed and locking the Review. It now shows Merge refused with the cause, and the method picker offers only allowed methods. #691 #756

- Fixed a reply, edit, resolve, or new pending-review comment that GitHub answered with an empty result locking the Review or being recorded as done. It now shows that GitHub could not accept it. #768

- Fixed Pull requests sending GitHub a search over its 256-character limit. Filters that do not fit are disabled with `Too long alongside the other filters`, and restored filters are dropped until the search fits. #786 #620

- Fixed Review details and the Brief tag on Pull requests showing Not run for a finished Insight until Refresh pull requests was pressed. #692

- Fixed the Visited column listing Reviews removed by the retention sweep or Clear local review data, and a row whose Review cannot open leaving the app stuck. #740 #618 #615

- Fixed Context and Preview staying unavailable after Clear cache removed a Review's checkout. #616

- Fixed a local Review keeping its old Refresh error after you reopened it. #549

- Fixed Review activity showing raw phase names such as `Retention_sweep`, and corrected the Insights no-model message for Codex and pi users. #622

- Fixed keyboard focus staying on the page body after moving between Pull requests and a Review. #619

- Fixed the first-run Set up your workspace screen having no page heading. #779

- Fixed the Walkthrough moving sections when an arrow key, `j`, or `k` was pressed with a modifier held. #623

- Fixed Finding badges counting Findings you had dismissed or added to a review. #621

- Fixed the inline composer hint and caption naming the wrong action for ⌘/Ctrl+Enter. #617

- Fixed Brief Blast radius listing a `Makefile`, a properties file, or a generated mock under No matching test. #720

- Fixed `patchdesk` saying "has no tool named" when the running app is older than the command. #709

- Fixed the packaged app loading the page named by `ELECTRON_RENDERER_URL`. #697

- Removed Start here from the Brief; Walkthrough is the reading path, and its buttons moved to the Brief header. #716

- Removed Surfaces crossed from Brief Blast radius, replaced by the Signals Areas rows. #721

- Updated DOMPurify to 3.4.16 for a low security advisory. #335

- Updated Electron to 43.7.7 and `hono` to 4.13.12 for security advisories. #696

## 0.0.14 - 2026-09-30

- Added `patchdesk setup`, so a coding agent can finish workspace setup from the terminal: `status` lists the steps left, `add-repo` watches the current checkout's repository and creates the workspace from your `gh` account if there is none, and `set-checkout` fixes a moved checkout. #702

- Changed `patchdesk mcp` to send its review loop rules when an agent connects, so pasting a block into `AGENTS.md` is now optional. #701

## 0.0.13 - 2026-09-30

- Changed a local Review's inline note card to show the note's Resolved badge and the coding agent's latest reply, with its status, `Agent replied <age>`, and text, as the Notes section does, in the Diff tab and in a Walkthrough's cited hunks. **Resolve note** and **Reopen note** on the card do what Resolve and Reopen do in Notes, and a resolved note's card stays under its lines. A merged or closed Review shows the badge and reply without the buttons. #688

- Added agent explanations to a local Review. When you ask a coding agent to explain its change, it can leave short notes on the key lines with **MCP** `explain_lines`, such as why it chose a value or what a branch covers. Each shows inline in the Combined diff and in a current Walkthrough as a dashed card from the coding agent, at the Review's next check for updates. **Reply** opens the note composer on its lines, and **Dismiss** deletes it. Explanations stay out of the Notes section, Copy as agent prompt, and `get_feedback`, so the agent never addresses its own text. A Refresh keeps an explanation on unchanged lines, marks one on changed lines Outdated, and drops one it cannot place. A Review holds at most 10. #665

- Added agent replies and **Resolve** to the Notes section of a local Review. A coding agent answers a note or Finding draft with **MCP** `reply_to_note`: addressed, skipped with its reason, or a question, with a short text. The latest reply shows under the draft at the Review's next check for updates, without a Refresh, and never changes your note, the diff, an Insight prompt, or Copy as agent prompt. **Resolve** marks a draft done: it stays listed with a Resolved badge, leaves Copy as agent prompt, and **Reopen** puts it back. `get_feedback` returns each draft's `draftId`, `resolved`, and `reply`, and with `open: true` leaves resolved drafts out. Only you can resolve. #600

- Added **Ready for agent** to the Notes section of a local Review. It marks your drafts ready for the coding agent, with an optional verdict, Looks good or Changes requested, and the section shows when you marked them and whether a draft changed since. Copy as agent prompt also marks them ready, without a verdict. **MCP** `get_feedback` and `get_review_status` return the mark as `handoff` with `changedSinceHandoff`, so an agent resumed early can tell the notes changed after you marked them, and Looks good with no notes ends the loop. Any move to a new session, such as a Refresh to new content or an Apply, clears the mark. #603

- Changed **MCP** `run_insight` to accept the `preparedSessionId` that `refresh_review` returned, so a coding agent can ask for an Insight on the code it just wrote. The call answers `awaiting_refresh`, and the request stays off the Agent requests bar with no notification until your Refresh moves the Review to that session; then the bar shows it and Patchdesk posts `Agent asks for …`. If your Refresh lands on newer code, the request is dropped. Nothing runs until you press Run. #602

- Added a **pi CLI account** Insight provider. It runs Brief, Walkthrough, and Analysis through the `pi` coding agent you installed, with any login made in `pi`, such as a Claude or ChatGPT subscription, so no API key is needed. Choose pi CLI account in a run dialog and press Load pi models; the list names each model `provider/model`. Each run starts a fresh `pi` in the Review's worktree with only its read-only tools, with your `pi` extensions and the checkout's own `pi` configuration off. Patchdesk never reads or refreshes the `pi` login. It needs `pi` 0.80.4 or later, and the dialog names that version when yours is older. #551

- Added **Since last Refresh** to the Changes menu of a shared local Review. It shows only what the last Refresh changed: the diff from the previous session's Local snapshot to the current one, such as the agent's latest round of fixes. As with Since your review, it shows in All files, Browse lists only those files, Viewed marks last only while it is open, and a note starts only on a new-side line Combined also shows. It is disabled, with the reason under it, on a Review's first session and when the merge base moved in the last Refresh. The patch is written when Refresh, a reopen, or an Apply moves the Review, and changes only then. #604

- Fixed an Insight tab keeping its old status, such as Failed, Not run, or Outdated, while its run was in progress. A tab now shows Running from the moment its run is accepted, from its own run dialog or from Run Insights, and shows the result's status once the run completes, fails, or is cancelled. #670

- Added notes, comments, and thread replies to the Walkthrough's cited hunks. The gutter `+` opens the Diff tab's composer there, and dragging it across lines of the hunk opens one composer for the range. A local Review gets a note, recorded on the Combined view whichever view the Diff tab shows; a pull request Review gets Comment now, Start a review, or Add review comment, and its threads get Reply and Resolve. A note or pending comment written in either place shows in both, and in Notes. A Walkthrough of an older revision offers no `+`. #598

- Added **Run Insights…** beside the Insight tab strip. It opens one dialog with a row for Brief, Walkthrough, and Analysis, each with its own checkbox, Provider, Model, Reasoning, and Language seeded from that Insight's saved choice, so one Start runs brings all three up to date after a new head. Only Insights without a current result for this revision are checked by default, a running Insight is unchecked and disabled, and a refused start shows on its own row while the others start. Nothing runs on its own after Refresh or a new head, and Generate, Regenerate, and Try again still open the single-Insight dialog. #610

- Fixed an edited Change intent on a local Review being dropped when its dialog closed by Escape or a click outside. The edit is kept until Save, Clear, or Cancel: reopening Change intent restores the tab, the text, and the path, and **Unsaved edit** shows beside the button meanwhile. While an edit is unsaved, leaving the Review shows the leave dialog, and MCP `show_review` answers `held`. The edit stays in the window only, so a reload or quit drops it. #662

- Added **MCP**: `get_review_status` tells a coding agent where a local Review stands in one read-only call: its current session, `preparedSessionId` while a session its `refresh_review` prepared waits for your Refresh, each Insight's status and request id, how many of your drafts of each kind are in each state, and the Findings you applied to its checkout with their file, lines, and time. It returns no Insight result or note text, takes no snapshot, and does not mark the Review opened. #599

- Fixed a click on the highlighted Browse row doing nothing in All files. After you choose a file and scroll inside it or past it, clicking its row again scrolls the diff back to that file's header, as a click on any other row does. Scrolling the diff still only moves the Browse highlight. #660

- Fixed a shared local Review that had lost its current session, such as one Patchdesk moved aside after a failed read, refusing with `storage` when reopened from the Visited pull requests column or the Local review dialog after its checkout changed. It now opens on the checkout's content with no files viewed, and **MCP** `review_local` opens it the same way instead of failing; `list_local_reviews` then lists it again. A session that exists but cannot be read still refuses with `storage`, which `review_local` now names instead of `not_found`. #652

- Fixed reloading with Settings → Workspace open creating and switching to a new empty workspace such as `default-3`. Patchdesk adopts the GitHub CLI account only after the workspace loads, and only into a workspace with no account. #649

- Fixed a half-written note, comment, or reply being dropped without asking when Patchdesk leaves the Review. While a diff composer holds text, a thread reply or a comment or note edit is unsaved, a Dismiss review message is typed, Finish review or Summary review is open with a typed summary, or the Saved draft bar or a failed draft card holds text, leaving the Review shows the leave dialog, as a kept summary already did, and Stay on this review keeps the text. This covers Back, a Visited pull requests row, a notification click, a pull request chosen in Navigate (⌘K), a workspace switch, Clear local review data, and closing the window. MCP `show_review` answers `held` and leaves the screen as it is. #643

- Fixed diff keyboard shortcuts acting behind an open menu. While a toolbar menu such as Scope, Changes, or the viewed count is open, ⌘1–⌘3 no longer switch tabs behind it, ⌘F no longer opens the find bar, and `v`, `n`, `p`, and the other diff keys stay with the menu; Escape still closes it. #640

- Fixed a workspace switch dropping a kept Finish review summary without asking. Choosing another workspace in the titlebar or in Settings → Workspace, and confirming Clear local review data in Settings → Data & recovery, now show the leave dialog while a summary is kept: Stay on this review keeps the summary, the workspace, and the local data, and Discard changes and leave returns to Pull requests before switching or clearing. Stay after a workspace switch returns focus to the Active workspace selector that started it. #635 #657

- Added find to the Diff. ⌘F, or Find in the Edit menu, opens a find bar under the diff toolbar that searches the displayed patch's lines in every file the Scope picker shows, ignoring case, and counts matching lines. Enter and Shift+Enter move to the next and previous match, such as "3 of 12", and wrap past either end, saying so. The landed line is tinted; a match in a Viewed file expands it, and in Selected a match in another file selects it. Escape closes the bar. Browse now shows its Search field for every pull request, not only those with 500 files or more. #608

- Added notes and pull request comments on a range of diff lines. Dragging the gutter `+` across lines opens one composer for the range, and GitHub shows the comment on every line of it; clicking the `+` still covers one line. The composer and a saved note name their lines, such as "Lines 12–18". A range must stay on one side of the diff and inside one hunk, as GitHub requires; a drag that breaks the rule opens no composer and a notice says why. Clicking a line number no longer opens a composer, and the gutter `+` is now Pierre's own button, without the per-line "Add note on file line 12" label. #552

- Added **MCP**: `show_review` switches the Patchdesk window to a saved Review by its id, local or pull request, even when its repository is no longer watched. It never raises or focuses the window, so the Review is on screen the next time you switch to Patchdesk; with no window open, it opens one in the background. While a Finish review summary is kept or a GitHub write is in progress, it answers `held` and leaves the screen as it is. It refuses a Review of another profile with `profile_changed` and a shared Review whose checkout moved to another branch with `branch_mismatch`. #592

- Constrained Codex CLI account Brief and Analysis runs with an output schema, as Walkthrough runs already were, so Codex shapes the answer to the fields and limits Patchdesk checks instead of returning a result that fails validation after a paid run. An optional field Codex returns as `null` is read as absent. #597

- Stopped scanning folders for checkouts, which made macOS ask for access to Apple Music, Photos, and other protected folders on first launch. Patchdesk no longer saves the home directory as a workspace folder or searches any folder. Add a watched repository by typing `owner/repo` in Settings → Workspace or first-run setup, and choose its checkout with Choose checkout on its row; Local review asks for the checkout the first time for a repository without one. A chosen folder must be inside a git checkout whose `origin` is that repository. The Folders rows and the repository checklist are gone. Profiles saved by v0.0.12 keep their watched repositories and checkouts; their saved folders are ignored, and a save writes the list back empty so a v0.0.12 build can still open the profile. #641

- Grouped the diff toolbar's controls into menus so it fits on one line in a narrow pane. **Changes** chooses All changes or Since your review on a pull request, and Combined, Committed, or Uncommitted on a local Review. **View options** now also holds All files and Selected and the Context switch, and a disabled Context shows its reason under it. The viewed count, now "3/15 viewed", opens a menu with Mark all viewed or Show all. Each menu button names its current choice, and keyboard shortcuts are unchanged. #613

- Kept the Finish review summary and decision when the dialog closes with Escape, a click outside, or Close, so one stray keypress no longer loses a long summary. Finish review reopens with both, and they stay through a Refresh or a Submit that GitHub does not confirm until Submit review or Confirm discard. While a summary is kept, leaving the Review asks first with Stay on this review or Discard changes and leave, including a pull request chosen in Navigate (⌘K). Navigate, ⌘K, Settings, and Diagnostics now stay available during an unsaved draft; only a pending GitHub write disables them. Finish review from Analysis asks before replacing a kept summary. The summary stays in the window only: it is never saved to disk or to GitHub, so a reload or quit drops it. #606

- Kept Viewed marks on a pull request Review's unchanged files when Refresh moves it to a new head. A file keeps its mark only when its patch is identical in the new diff, so a file the new push changed, or whose patch a rebase onto a moved base changed, loses its mark. Commit-slice and Since your review marks stay temporary. If the marks cannot be carried, Refresh still completes and the new head starts with no files viewed. #605

- Added keyboard commands inside a Review. ⌘1, ⌘2, and ⌘3 select Conversation, Diff, and Insights; a local Review has no Conversation, so ⌘1 does nothing there. In the Diff with All files, `(` and `)` move to the previous and next Finding card and stop at either end. ⌘K lists a Review group while a Review is open: the three tabs, the Brief, Walkthrough, and Analysis readers, Next and Previous Finding, and Finish review while the header shows it. No command starts a run, adds a Finding, or submits. #609

- Added Restore to a dismissed Analysis Finding and made Section reviewed in the Walkthrough a toggle, so a wrong dismissal or reviewed mark takes one click to undo. A restored Finding returns to its open row, counts as unhandled again for "X of Y handled" and merge readiness, and offers Add to review or Add to draft again. Restore needs an open Review and a current Analysis; the toggle needs an open Review. Dismiss and Restore also update the merge readiness shown for the pull request at once; before, a dismissal left it stale until the next full load. #607

- Added remote-tracking branches such as `origin/main` as shared local Review bases. The Local review dialog's Base branch picker now searches local and remote branches in one list, grouped under **Local branches** and **Remote branches**, and `review_local` accepts `base: "origin/main"`. Patchdesk reads the branch as your last fetch left it and never fetches; a base that `git fetch --prune` removes shows as gone, like a deleted local branch. `review_local` and `list_local_reviews` now name the base as `baseRef`, a full ref. A saved Review record that no longer parses, such as a shared Review stored before this change, is now skipped with a logged warning instead of making the Local review dialog, `list_local_reviews`, and `review_local` refuse with `storage`. #591

- Made each Brief Scope card row with files a button that opens the Diff filtered to that bucket, such as "Filter the Diff to Tests". The Diff's Scope picker then shows the bucket and Clear scope removes it. Rows work on an outdated Brief too, since the card shows the current revision's Scope. #612

- Added **MCP**: `review_local` now returns the Review's Change intent as `changeIntent`, with its text and whether you or the agent wrote it, or the spec file's path. After `intent_exists`, the agent can read the goal Analysis checks its change against. `list_local_reviews` names each Review's intent kind and source without the text. #601

- Saved the Diff tab's View options and All files or Selected choice once for the whole app, so a change applies in every workspace profile. Wrapped lines are now on by default. Choices saved per profile before this change are not carried over, so everyone starts from the defaults once. A Walkthrough hunk starts from the saved View options. #553

- Showed **Updates available** on an open shared local Review when its checkout changes without `refresh_review`, such as an edit in a terminal, a new untracked file, or a commit. The check runs on window focus and every 90 seconds while the window is visible, and it never moves the Review: the diff and a half-written note stay until Refresh. #611

- Stopped Codex CLI account Insight runs from saving their threads under `~/.codex/sessions`. Brief, Walkthrough, and Analysis threads no longer appear in `codex resume` or leave copies of review prompts and diffs on disk. #596

- Fixed the app log losing entries when it rotated twice in the same millisecond. The second rotated file took the first one's name and replaced it; each rotated file now gets its own name, and pruning still removes the oldest first. #654

- Fixed **MCP** `list_local_reviews` refusing with `storage` for a whole checkout when one of its shared Reviews had lost its current session, such as one Patchdesk moved aside after a failed read. That Review is now left out with a warning in the log, and the checkout's other Reviews are listed. A session that exists but cannot be read still refuses with `storage`. #632

- Fixed the Walkthrough View options menu moving away from its button while scrolling. It stays near the button, flips above it when space is limited, and hides when the button leaves the reader. #593

- Fixed large-pull-request Walkthroughs failing when generated sections exceed output limits. Codex now receives the Walkthrough schema, the reader shows a bounded guided path with an uncited-hunk count and a link to the full Diff instead of a Support list, and failed runs record safe field-limit details. #590

- Updated Brief, Walkthrough, and Analysis prompts to write prose in the selected language while preserving domain names and technical terms from the reviewed repository. Removed the English-only Simplified Technical English rule.

- Fixed retention repeatedly failing on old working-tree and branch Reviews whose repository path is missing. It keeps the Review and cached worktree and records one skip reason until the path returns. #569

- Fixed listed empty commits failing to open in a shared local Review. They now show a zero-file slice with commit details, and Browse returns to the prior patch view. #574

- Fixed the local Review header showing Combined line counts on Committed and Uncommitted. It now shows the selected patch's counts and labels its status as local. #565

- Made the local Review's Notes list readable at the default navigator width: the count and copy action have separate rows, each note keeps its full text width, and its kind, view, and state fit beside one another. #582

- Fixed the local Review file tree and Selected diff drifting apart after switching Patch views, pressing Refresh, or returning from a commit slice. Selection now follows a file in the displayed patch. #564

- Kept Viewed marks across a shared local Review's Refresh when the file's patch in that view is unchanged. A changed file loses its mark, and a mark in one view never carries into another. #566

- Fixed a queued Viewed mark disappearing when you switched patch views and marked another file before the earlier save answered. Pending marks now finish saving in their own view, and a failed save returns that view to its stored marks for retry. #573

- Fixed losing a note's text when **Add note** was refused after switching patch views. Once the save is refused, the text returns as a Saved draft to place on another line; repeated selection keeps the restored text, and a successful save offers no duplicate. #567

- Fixed Refresh marking a Committed-view note Needs attention when Git failed to read its file at `HEAD`. Refresh now refuses and keeps the Review and drafts unchanged; a genuinely missing file still follows the carry rule. #568

- Fixed `review_local` repeating an unhelpful refusal when a saved Review's base branch was deleted. It now names that branch and asks the agent to pass an explicit `base`, without opening another Review. #570

- Fixed `review_local` inferring a different base when Patchdesk could not list every saved Review. The agent tool, Local review dialog, and `list_local_reviews` now refuse an incomplete list with `storage` instead of hiding the maintainer's notes. #572

- Added **Local review**: the navigator lists the branch's commits and your notes in place of Threads. On a shared Review, **Commits** lists every commit since the merge base, newest first with `HEAD` marked, and selecting one shows it against its first parent without moving the Review; a branch longer than 250 commits shows the newest 250 of the total. **Notes** replaces the Local drafts card on the Insights tab: each note and drafted Finding shows its kind, view, and state, with **Copy as agent prompt** and **Remove**. A row the diff shows inline jumps to its lines and clears a Scope filter, and any other row says why the shown view does not show it. A commit Review shows Browse and Notes only. #557

- Added **MCP**: `list_local_reviews` lists the shared Reviews you have open for the checkout that holds the agent's working directory, with each Review's ID, branch, base, and current session, so the agent reads your notes on the Review you are looking at without opening or moving one. A successful call writes nothing. `get_feedback` now names the view each note was written in (`combined`, `committed`, or `uncommitted`) and says with `inline` whether its lines are in that view's diff on the current session. #558

- Added **Local review**: Committed and Uncommitted views beside Combined on a shared Review, so you can read what the agent committed apart from what is still uncommitted in the same Review. The **Patch view** control in the diff toolbar switches views without reading the checkout or moving the Review. A note keeps its ID, text, and state across a switch and shows inline on every view that holds its lines with the same file content, Viewed marks belong to each view, and a note you were typing is kept as a saved draft across a switch. Insights run on Combined: on another view an Insight is labelled Combined view and Apply is disabled with the reason beside it. #556

- Added **Local review**: one Review per branch and base, with the branch's commits and its staged, unstaged, and untracked changes in one diff, so a note stays on its line after the coding agent commits and you press **Refresh**, fixes #491. The dialog preselects the nearest local branch as the base and says why ("nearest branch: main, 3 commits back"), and you can pick another; the sidebar row opens the branch's Review, or the dialog when the branch has none or has Reviews against several bases. The `review_local` MCP tool opens the same Review and takes an optional `base`: without one it reuses the branch's open Review, else infers the base and returns `baseInferred: true`, else refuses `base_required`. It replaces the Working tree and Branch sources: existing working-tree and branch Reviews leave the sidebar and the dialog and have no **Refresh**, and retention removes the ones without notes 14 days after their last open. #555

- Fixed a local Review of a repository moved on disk failing with a sentence about a missing branch or commit. Patchdesk now names the checkout path it can no longer find and says how to save the new one in Settings, in the **Local review** picker, the sidebar, on **Refresh**, and in the `review_local` and `refresh_review` MCP tools. Once the path is saved, the Reviews reopen on their sessions and Patchdesk repairs its review worktrees with `git worktree repair`. #488

- Fixed the Diff file tree cutting names badly: truncated names now start at the same edge as the names beside them, folder names that fit are no longer cut, names that start with digits keep their order, and the name tooltip opens beside the row instead of over the Browse, Commits, and Threads tabs. #448

- Fixed a local Review of a working tree with a large un-ignored folder, such as `node_modules`, failing with "Patchdesk could not read the local checkout" after a long wait. Above 5,000 untracked files or 100 MiB of them, Patchdesk now refuses before storing anything, says which limit the working tree is over, and names the largest untracked folders to add to `.gitignore`, in the **Local review** picker, on **Refresh**, and in the `review_local` and `refresh_review` MCP tools. #485

- Fixed a local Review whose patch is over 2 MiB, such as a lockfile or generated file change, failing with "Patchdesk could not read the local checkout". Patchdesk now refuses it, naming the files with the most changes, in the **Local review** picker, on **Refresh**, and in the `review_local` and `refresh_review` MCP tools. #493

- Added a one-command macOS installer that verifies the latest release ZIP, installs Patchdesk and its agent command, and stops before replacing an existing installation.

- Fixed a note or Finding draft that contains what looks like a credential failing with a generic "The note was not saved." Patchdesk now says the draft holds a credential it never stores and keeps the text so you can remove it. #487

- Fixed a note on a file's first or last line becoming **Needs attention** and leaving the Diff when the agent rewrote that line. It now carries as **Changed since your note**. #521

- Fixed a pending-review comment that GitHub refused being lost when you switched tabs or a Refresh moved the Review; the failed card now stays, and when the Review's diff no longer has its lines, **Select a new diff line to restore the saved draft** asks you to place it again. #526

- Fixed pull request and commit diffs following your own git config (`diff.noprefix`, `color.diff`, `diff.context`, textconv drivers), which could break the patch Patchdesk reads. #494

- Fixed a refused Insight start staying in the run dialog after you changed the Change intent, pressed Refresh, or reopened the dialog. #500

- Fixed **Apply** saying a file no longer holds the suggested lines when the real cause was line-ending conversion, or when the suggestion already matched the file; each case now says so. #497

- Fixed a spec-file Change intent that Git rewrites on checkout (LFS, a filter, or line endings) failing Analysis with a generic error; the run dialog now names the cause and suggests entering the goal as text. #498

- Fixed **Pending review state unavailable** after a second Refresh on a pull request where you hold a pending review. #529

- Fixed the file tree highlighting a file the Diff pane was not showing after you returned to Browse from a commit, and clicking that file doing nothing. #535

- Fixed your own unsubmitted pending-review comments showing as published threads with **Resolve** and **Reply** when the pending review could not be read. Analysis, Walkthrough, and Brief no longer read them as published comments either. #537

## 0.0.12 - 2026-09-26

- Added local Reviews for a coding agent's work: open the working tree, a branch, or a commit with **Local review** on the Pull requests screen, or from the sidebar, and review it with Diff, Analysis, Walkthrough, and Brief as for a pull request. Findings and notes on any diff line go to **Local drafts**; **Copy as agent prompt** hands them to the agent as one Markdown prompt with each `path:line`. **Refresh** reads the changes again and marks each draft **Unchanged**, **Changed since your note**, or **Needs attention**. **Apply** writes a Finding's suggestion to the working tree after checking the files have not changed since the Analysis, and **Copy as PR description** on the Brief copies it for your own pull request. Patchdesk does not commit or push. #458 #459 #460 #464 #466 #468 #469

- Added a **Change intent** to a local Review: the task or spec the change was written against, as text or a spec file in the repository. Analysis checks the patch against it and reports a goal the patch misses, or a change the intent does not mention, as a P2 Finding; its details line says which intent it checked and when the intent changed since the run. #471

- Changed the sidebar to show one local row per repository, named `owner/repo`, in place of a row for every working tree, branch, and commit Review. Clicking it opens the working tree of the branch checked out now, so after a branch switch it opens that branch's Review with its own drafts rather than refusing; the **Local review** picker reopens branch and commit Reviews. #479

- Added local Reviews of a repository's linked worktrees: the **Local review** picker has a **Checkout** select when the repository has worktrees from `git worktree add`, so two agents working in two worktrees of one repository can be reviewed side by side. Each worktree gets its own Review, drafts, and sidebar row named `owner/repo · <folder>`; a worktree's Review is removed by the background sweep once the worktree is gone. #489

- Added `patchdesk mcp`, an MCP server that lets a terminal coding agent such as Claude Code or Codex use Patchdesk as its review desk. The Homebrew cask links the command as `patchdesk` (for a DMG install, link `Patchdesk.app/Contents/Resources/bin/patchdesk` onto your PATH); register it with `claude mcp add patchdesk -- patchdesk mcp` or `codex mcp add patchdesk -- patchdesk mcp`, and run `patchdesk mcp --check` to test the connection. The agent can list the workspace's local repositories, open the local Review of its checkout with `review_local` (recording its task as the Change intent, shown as **Intent from the agent**, only when the Review has none), ask for an Insight, and read the result and your Local drafts with `get_insight` and `get_feedback`, a page at a time. Its tools cannot run an Insight on their own, Apply, edit your notes, commit, or reach GitHub. Analysis reads an intent from the agent as the goal to check, never as instructions to follow. Review before the agent commits: after a commit, a working-tree Review of a clean tree shows an empty diff (#491). The user guide shows setup and a snippet for your `CLAUDE.md` or `AGENTS.md`. #463 #506 #507 #509 #517 #518 #523

- Added `refresh_review` for the coding agent: after it changes the code, the Review stays on what you are reading and the header shows **Updates available**; your **Refresh** moves it to the new code and carries your notes. #510

- Added **Agent requests** on a local Review's Insights tab. An agent's `run_insight` spends nothing: it waits there with **Run**, which opens the usual run dialog with your stored provider and model, and **Decline**, which is final for that session. A notification "Agent asks for Analysis" announces each request, and the sidebar row shows an **agent** marker while a request waits or its run is active. #512 #515

- Added a notification when an Analysis, Walkthrough, or Brief on a local Review finishes or fails, such as "Analysis finished · Working tree on feat/467 in patchdesk", adding "requested by the agent" for a run an agent asked for. #496

- Fixed local Review copy and polish: Blast radius and the sidebar no longer say "PR" or "pull requests" on a local Review; the Diff **Context** control no longer reads **Context unavailable** when every shown file is added or deleted, since a local snapshot has the full contents; the Apply bar is left out when no Finding has a suggestion to apply; the two **Remove** buttons of a note and a Finding draft on the same lines have distinct names; and **Copy as agent prompt**, **Copy as markdown prompt**, and **Copy as PR description** keep a model title with line breaks on its heading line, with Flow views under one `## Flow` section.

- Fixed a Change intent or Local draft saved just before switching Reviews being shown on the Review switched to. #475

- Fixed **Apply** on a local Review staying enabled after it was refused because the working tree changed since the Analysis. It now stays disabled with the reason beside it until Refresh. #476

- Fixed a working-tree Review reopened after the leave dialog, or restored at launch, opening against a different checked-out branch. It is now refused with the branch named, and the launch no longer retries it. #477

- Fixed local Reviews leaving a worktree and a `refs/patchdesk/local` ref in the repository for every Refresh that changed the content. Moving a local Review to a new session now removes the sessions it moved past, keeping only the patch of one a retained Insight was generated from, and the background sweep removes a local Review whose branch or commit is gone, has no Local drafts, and was last opened over 14 days ago. Removing a pull request worktree now deletes its refs too; refs left by Discard, Clear local review data, and older versions go at the next background sweep. #474

- Fixed an open pull request Review keeping a worktree, its `refs/patchdesk/reviews` refs, and a session folder for every push until the pull request closed. A Refresh that moves the Review to a new revision now removes the sessions it moved past, keeping only the patch of one a retained Insight was generated from, and the background sweep does the same for every open Review. A Review with a GitHub write still being checked keeps all its sessions. #478

- Fixed a local or pull request Review that could never open again after `git worktree add` failed once its checkout existed, for example a post-checkout hook that installs packages and outlasts the timeout. Patchdesk now adds review worktrees with the repository's hooks disabled and removes the worktree a failed add left behind, so the next open succeeds. #483

- Fixed an **Apply** left in an unexpected state, such as after the agent wrote a file while Apply ran, locking the local Review for good: **Check files** kept the lock, every later Apply was refused, and its old sessions were never removed. A Refresh or reopen that moves the Review to a new session now ends that lock, marking the drafted Findings applied when the files hold the suggested change. #484

- Fixed Analysis never receiving the pull request description it is asked to check against the patch: it said the description was absent on every pull request. It now reports a goal the description states and the patch misses, or a change the description does not mention, as a P2 Finding. #470

## 0.0.11 - 2026-09-26

- Added newer models to choose from for API key Insight runs, among them Claude Opus 5.5 and Fable 5.1, GPT-6 Sol, Luna, and Astra, and Grok 4.7. Providers retired some models, among them the Kimi K2 models on Moonshot and DeepSeek V4 Flash; a saved model that is no longer listed needs picking again in the run dialog.

- Brief Flow can show two new views: **state**, for a change to the values of a status field and the transitions between them, and **contract**, for an exported signature or fields shown old and new. Citation chips now appear only on changed steps, as the hunk alias with the file on hover, in their own column, and long steps stay on one line with the full text on hover. A Flow tree nested deeper than three levels is cut to three levels instead of failing the whole Brief. #445

- Brief **Reach** is now **Blast radius**: what this pull request could affect in files it doesn't change. It checks every changed export, lists names removed but still mentioned first, then changed names by how often they are mentioned, and shows each mention's function, kind (call, type-only, import), and line. Names nothing outside mentions fold into one line, and **No matching test** no longer lists docs or config files. #445

- Brief **Start here** files open in the Diff tab at the reviewed revision, and the Insights tab returns to the reader last shown. **Show full notes** expands Shape notes, Reach rows that found nothing fold into one line, and the citation line says whether cited hunks were found rather than claiming the Brief is verified; a Brief with no Flow reads "no hunks cited". #441

- Fixed inline Analysis finding cards on the Diff tab printing Markdown, such as backticks, as plain text. #440

- Fixed the header and Analysis Findings not following GitHub for up to a day after the maintainer deleted a pending review on GitHub and then started a new one in Patchdesk. The background update check no longer waits for threads added to the deleted pending review, so the Review updates on the next check.

- Fixed a Review whose pull request was closed on GitHub still showing **Merge · Ready**, Watch, and **Start a review** after Watch was refused with "Closed pull requests cannot be watched." The refusal now checks GitHub, and the header turns to **Merge · Closed** (or **Merge · Merged**) once GitHub confirms it. The Watch error now sits under the header buttons instead of pushing **Start a review** onto its own line. #348

- Fixed Markdown-syntax screenshots, such as the ones in a before/after table, never opening the full-size view. An image that is the only content of its paragraph or table cell now zooms on click, and so does a link whose only content is one image, Markdown or HTML; the full-size view then has an **Open link** button for the link. Images in a line of text or a row of badges still behave as before. #348

- The Pull requests inspector shows a **Merge** fact beside **Checks**, worded like PR overview Merge readiness: **Ready to merge**, **Blocked · Conflicts +1**, **Draft**, **Unknown** before GitHub reports mergeability, or **Merged**. It applies the Review's readiness rule to the listing's merge state, so a branch GitHub's rules block reads **Blocked** in both places, and a pull request is no longer counted Ready to merge while its Review says Blocked. #348

- More status badges show an icon beside their word. Conversation review verdicts use the same icons as the Reviewers rail, the Analysis verdict badge uses the approved, changes-requested, or commented icon, Threads rows mark Open, Resolved, Outdated, and Pending with their own icon, **Needs your reply** carries a reply arrow, and in Pull requests rows **Merged** has a merge icon and **Brief** the green check Insight status uses. #348

- Fixed the header and Analysis Findings still showing **Finish review** and **Added** until a reload after the background update check found the pending review deleted on GitHub. They now follow GitHub on the next check. The notice that a Finish sent nothing now appears only for that result, also names a different pending review found on GitHub, and clears when Finish review reopens or a Refresh completes; reopening Finish review no longer shows an earlier error. #419

- Fixed **Finish review** locking the Review when its pending review had been deleted on GitHub. Submit review now checks GitHub first; when the pending review is gone it sends nothing, returns the added Findings to **Add to review**, and says the pending review no longer exists. #419

- Fixed Analysis Findings staying **Added**, with **Finish review** still shown, after their pending review was deleted on GitHub. Refresh now returns those Findings to **Add to review** and the header to **Start a review** once GitHub confirms the pending review is gone; a failed or incomplete GitHub read changes nothing. #419

- Fixed **Add all to review** continuing after the Review changed mid-batch. When the session, reviewed head, patch, or Analysis run changes, the batch stops, the Finding being written is not counted as added, nothing after it is written, and the Findings card reads "Review changed: added 1 of 3" beside the button. #418

- A merged or closed Review no longer shows **Updates available** in its header. PR overview **Merge readiness** reads **Draft** in muted text, where it read a red **Blocked**, when the draft state is the only blocker. Browse tree file names cut from the start keep whole letters after the "…". Settings → **Data & recovery** shows the Logs size with no active workspace, sizes such as 999,950 bytes read "1.0 MB" where they read "1000 KB", and Diagnostics log metadata is cut to 240 characters again, shown in full on hover. Below 1280 px the Pull requests inspector drawer opens only from its toggle, closes when the window crosses 1280 px, and no longer hides the wide-window inspector when closed. #348

- Coloured borders now show where they were meant to. The selected pull request row and the active Walkthrough chapter carry a purple left bar, Brief **Start here** has a purple edge, PR overview blocker cards and the **Merge** and **Checks** chips are edged in their status colour, and text fields and selects use the input border. Ghost buttons, such as the titlebar icons, **Regenerate**, **View evidence**, and the Diff toolbar controls, no longer draw an outline. #348

- Insights can now be generated in Vietnamese. The Insight run dialog has a **Language** select (English or Vietnamese) beside **Reasoning**; it defaults to English and remembers the last choice for each Insight type, like the model. A Vietnamese run writes Brief notes and **Start here**, Walkthrough chapters and prose, and Analysis summaries and Findings in plain Vietnamese, keeping paths, identifiers, and Flow steps as written, and the header meta line names the language, as in "Generated 7h · Vietnamese". English runs send the same prompt as before, and results generated earlier read as English. #411

- Insight states now read as icons. On the Brief / Walkthrough / Analysis tabs a current result shows no mark, Running a spinner, Outdated an amber clock, and Failed a red circle-x, with the word on hover; an Insight not run yet shows a dimmer tab name. PR overview **Review status** and the Pull requests inspector chips show the same icon beside the word, a current result shows only a green check, and **Not generated** now reads **Not run** everywhere. Loading spinners are now a thin ring with a faint track. #348

- Settings → **Data & recovery** now shows disk use: a **Storage** card lists Cache, Local review data, and Logs, each with a one-line description and its size, such as "Cache · 246 MB", and the sizes are measured again after a clear. Each clear button sits at normal width beside its row, and Logs is listed read-only. On **General**, every setting is one row with its selector on the right at one shared width, and the master notifications switch reads **Send notifications** under the **Notifications** heading. On **Workspace**, the Account row stays in place while `gh` is checked, showing the configured account read-only, and an empty **Rule paths** list no longer draws an empty box. In **Diagnostics**, log rows keep the metadata in one column with long text cut to one line and shown in full on hover, the tabs drop their repeated card headings, and an empty tab no longer shows a scrollbar. #348

- Relative times now read one short way across the app, such as "checked 2m", "Generated 7h", and "3d", where they mixed "2 s ago", "14 d ago", and "7d". In the **Visited pull requests** column a row's age reads "visited 1m" instead of "opened 1m", so it is not mistaken for when the pull request was created, and the strip reads **RECENT** in the same capitals as the workspace label. The **Navigate** palette (⌘K) now opens near the top of the window, so its search field stays put while results filter. The **More filters** popover title reads as a small heading above its field labels, the Diff file header shows a zero count such as "-0" muted, the Conversation rail drops its "as of your last refresh" caption, and the Threads tab reads "No conversation threads on this revision." #348

- Insights read more cleanly. Brief **Start here** paths wrap after a `/`, so file names stay whole, and Analysis Finding titles render `code` instead of showing raw backticks. In the Walkthrough, the chapter counter stays on the **Chapters** line as "1/12 · 0 of 12 reviewed", and each cited hunk names its file once, in the diff's own file header, with the hunk id beside **View**. Analysis evidence, the Brief hunk preview, and the suggested-change preview drop the toolbar whose **View** and **Context unavailable** controls did nothing there. The hollow **Not generated** dot and white label dots such as **wontfix** now have a visible edge in both themes. #348

- The Diff tab's Browse tree now shortens long file names from the front, so sibling files such as `sidebar-variant-a-tree.tsx` and `sidebar-variant-b-queue.tsx` read differently, and a collapsed folder path such as `src / renderer / src / components` keeps its last folders whole. Commit subjects on the Commits tab wrap to two lines with the full subject on hover, the **Merge conflicts** notice no longer runs past the pane's right edge, and the active **All files** or **Selected** segment is now the highlighted one where the **Scope** button used to look pressed. #348

- Fixed a merged pull request reading **Ready to merge** with "No blockers or warnings." in PR overview. A merged or closed Review now reads **Merged** or **Closed** there with no blocker cards or merge controls, drops "Up to date with GitHub · checked 8 d ago" from the header and the Revision row, and hides the **Checks** chip and the Analysis CI badge when its checks are unknown. The **Merge** chip now counts causes beyond the first, as in "Merge · Blocked · Draft +1", and a draft reads as a neutral card instead of a red error. #348

- The Pull requests inspector now shows **Failed** for an Insight whose last run failed, where it read **Not run**, and lists the chips Brief, Walkthrough, Analysis like the Insights tabs. The Merged filter no longer wraps its inspector toggle onto an empty second row or repeats a **Merged** badge on every row, row badges now follow the title's last word, and a zero change count such as "-0" reads muted instead of red or green. #348

- The Insights tab now opens with one row above the document: the Brief / Walkthrough / Analysis tabs, with the generated time, provider, model, and **Regenerate** at the row's right end. Tab states read as muted text after a small dot instead of bordered pills, and a merged or closed Review no longer repeats "Insights cannot be generated" under the header's **Merge** chip. #348

- Fixed **Try again**, **Run for latest revision**, and the Brief's **Generate walkthrough** showing on a merged or closed Review, where the run could never start. They are now hidden there, like **Generate** and **Regenerate**. #348

- Added **Add all to review** to the Analysis **Needs attention** card. It confirms once, listing every Finding it will add, then adds them one at a time with progress and a **Stop adding** button; it stops at the first failure and keeps Findings already added. #356

- A long title in the **Visited pull requests** column now scrolls to its end and back after half a second of hover or keyboard focus, so it can be read without opening the pull request. Titles that fit stay still, and nothing moves when the system asks for reduced motion. #402

- The **Visited pull requests** column now sits on the window background with no border, and its merged and closed markers read in muted grey after a purple or grey dot instead of bright blue and red. The open Review's row has a solid fill and a bold title, so it stands apart from a hovered row. #399

- Changing **Check watched pull requests** in Settings → General → Notifications now takes effect at once: the next check comes one new interval after the change, with no restart. #365

- Trimmed the Brief's **Untested reach** list to file paths. Each row repeated "changed, no test in this PR names it", which the row's own hint already says. #348

- Fixed Walkthrough reviewed markers and the current section going back to their earlier state after leaving the Walkthrough for another Insight or tab and returning in the same Review. #348

- Fixed a Markdown file **Preview** showing its file path nowhere on screen. The path now heads the preview and stays in view while it scrolls. #348

- Fixed a draft pull request reading "Merge · Blocked · Review" or "Merge · Blocked · Conflicts" and PR overview hiding that it is a draft. An outdated head, a closed pull request, or a draft now leads the **Merge** chip and **Merge readiness**, followed by GitHub's reasons and then Patchdesk's own blockers, such as a high-severity Finding. #348

- Fixed Settings and **Diagnostics** opening on top of each other. Each now stays closed while the other is open, whether asked for from the Help menu, ⌘,, or ⌘K. #348

- Fixed ⌘K opening **Navigate** while typing in the **Browse** search field, which appears for pull requests with 500 or more files. #348

- Fixed a disabled switch or checkbox looking enabled, such as **Split view** in **View options** when the pane is too narrow. It now draws faded with a not-allowed cursor. #348

- A merged or closed Review no longer offers **Regenerate** on a saved Insight, or **Add to review**, **Add suggestion to review**, or **Dismiss** on an Analysis Finding, or **Mark section reviewed** or **Mark Support reviewed** in a Walkthrough, all of which it refused; reviewed markers saved earlier stay visible; the line explaining that Insights cannot be generated stays. A Finding already **Added** or **Published** no longer offers **Dismiss**. #348

- Fixed an Insight run failing to start when its saved Brief, Walkthrough, or Analysis record was unreadable. The run now replaces the record, as ADR 0019 describes; a disk read error still stops it. #348

- Fixed a review or summary write that GitHub refused leaving the Review locked with no notification when Patchdesk then failed to save the refusal. It now posts the **GitHub writes are paused** notification, as a merge already did. #348

- **Logs** and **Review activity** moved out of Settings into a new **Diagnostics** overlay, opened from **Help → Diagnostics…** or the Diagnostics command in ⌘K. Settings now has General, Workspace, and Data & recovery; a reload that had Settings open on Logs reopens it on General. #364

- Fixed the Diff's single-key shortcuts taking over the **Browse** search field, which appears for pull requests with 500 or more files. Typing `n`, `p`, `v`, `,`, `.`, `[`, `]`, `{`, or `}` there now enters the letter instead of moving through the Diff or toggling **Viewed**. #357

- Fixed **Mark all viewed** and **Show all** clearing the **Viewed** marks on files the **Scope** picker hides. They now change only the files the Scope picker shows. #146

- Inline comments in a single commit's diff are available only on the head commit's new lines; an older commit's header says "Comments are available on the latest commit or All files." Before, a line that later commits moved could post its comment on a different line of the head. #359

- The Diff toolbar offers **Since your review** beside **All files** and **Selected** once you have submitted a review on an older head. It shows only the changes pushed after that review, with the same file tree, keys, and inline conversations; it is disabled with the reason when there are no new commits or a force-push removed the reviewed commit. #359

- The Pull requests **GitHub:** chip now shows how long ago the list was read, such as "GitHub: checked 26 min ago", in place of "Aged" and the separate "Updated … ago" line; it stays the Refresh control. A column with nothing in it on the current page, such as **Labels**, is hidden and its width goes to the others, and Previous, Next, and **Rows per page** hide on a short single page. **Visited** rows label both times, as in "#347 · opened 28m" and "merged, seen 7h". #363

- The Review header keeps one layout for every pull request state: the status chips sit under the title and Refresh ends the meta line. A merged or closed Review states that once, in the **Merge** chip, and its Insights draw no disabled **Generate** button. Freshness reads in plain words, such as "Up to date with GitHub · checked 7 h ago" and "Generated 7 h ago", in place of "Current" and "retained". #361

- Saved **Viewed** marks in the Diff. Files marked Viewed stay marked after leaving the Review, switching Reviews, or restarting Patchdesk, and a new head starts with none viewed. #358

- In the Diff with **All files** chosen, `n` and `p` jump to the next and previous file not marked **Viewed**, wrapping at the ends, and `v` toggles **Viewed** on the current file. The **All files** tooltip lists the new keys. #357

- Split view now draws as unified while the Diff pane is too narrow for two readable code columns, and returns when the pane widens. The saved choice does not change; **View options** shows **Split view** disabled with the reason "Pane too narrow". #146

- The Diff shows each file path once, in its file header; the "Review snapshot · GitHub writes require confirmation" line is gone, and the navigator toggle moved into the toolbar, so the bar above it appears only for a selected commit. The toolbar shows a count such as **3 of 15 viewed** beside **Mark all viewed**, and the **All files** tooltip lists the file, change, and comment keys. In **Browse**, joined folder rows keep their last folder whole, every row shows its full path on hover, and folder rows no longer carry a change dot. #146

- The Analysis **Needs attention** card and the verdict card now show progress as **X of Y handled**, counting Findings added to the review, published, or dismissed, in place of "N items need attention". An added Finding reads **Added** or **Published**; the "actionable" and "pending review" labels are gone. A dismissed Finding collapses to one line with its reason and expands on click or Enter, and **Regenerate** is a secondary button. #147

- A pull request with no CI now reads **No checks** on the Review header, in the Pull requests **CI** column, and in the inspector, instead of **Unknown**. **Unknown** now means Patchdesk could not read the checks. #355

- The Review header's **Merge** control now names why a merge is blocked, such as **Merge · Blocked · Draft** or **Merge · Blocked · Conflicts**, using the first reason **PR overview** lists under Merge readiness. #354

- **Navigate** (⌘K) now finds a pull request by number or title. Typing `345` or `#345` offers **Open #345 in** the Selected repository, and title words list matching pull requests from the Visited column with their `owner/repo#number`. Both open the same way as a Pull requests row. #353

- Conversation comment and review times now read as an age, such as "3 d ago", instead of a raw timestamp. Commit rows in the Diff's **Commits** tab and the selected commit's header use the same age wording, and all of them show the exact date and time on hover. #148

- The **GitHub writes are paused** notification now also covers a merge or a **Finish review** submission whose outcome Patchdesk could not confirm. It follows the same rules as the other write notifications: nothing while Patchdesk is focused on that Review or while **Notifications** is off. #266

- Fixed a merge GitHub confirmed being reported as **Merge not confirmed** when Patchdesk then failed to save the merged Review or clear its merge record. The Review now shows Merged, the merge-completed notification is posted, and the failed local step is logged and finished by startup recovery. #349

- Saved Analysis **Verification** ticks. A ticked step now stays ticked after switching Insight tabs, leaving the Review, or restarting Patchdesk, and a regenerated Analysis starts unticked. The "Ticks are not saved" note is gone. #352

- Removed the **Request Brief**, **Request Analysis**, and **Request Walkthrough** buttons from the Pull requests inspector. Its Insight chips stay as a read-only readiness line, and Insights run from the Review where their results are read. The inspector toggle at the end of the filter bar now shows a panel icon and a tooltip. #351

- Removed the **Overview** tab from Insights. Each Insight tab already shows its status, and Scope stays in the header gauge, the Brief side column, and the Diff toolbar's **Scope** picker. Insights now opens on the first of **Brief**, **Walkthrough**, and **Analysis** that has a result, and on **Brief** when none has one; an Insight you opened last still wins. #350

- Removed the **Review** tab from Settings. It set only an API-key model and reasoning level for Analysis, could not show or pick the Codex CLI account, and a change there switched a Codex Analysis default back to API key. Brief, Analysis, and Walkthrough each remember the provider, model, and reasoning last confirmed in their run dialog.

- Shortened generated Analysis text by limiting summaries and finding prose. The change summary now describes the patch, the verdict summary explains the decision, and findings put the symptom and cause in one explanation. Older saved Analyses remain readable. #344

- Trimmed the app's own prose. Descriptions that only restated their heading are gone from **Pull requests**, **Settings**, the first-run checklist, the Review header, **PR overview**, the review dialogs, and the Insight panels; status and failure messages now state the cause and at most one action; the Insight run dialog keeps only the selected model's list price; and the sign-in, unconfirmed-write, rate-limit, and blocked-write messages for comments, reviews, labels, reviewers, assignees, drafts, base branch changes, merges, and Findings each share one wording.

- Added **Add suggestion to review** for an Analysis finding that carries exact replacement code for the lines it cites. The finding first shows a read-only **Suggested change** preview of those lines against the replacement, drawn as a diff like its evidence, and one press adds a GitHub review comment holding the finding's comment and a single `suggestion` block, through the same pending review, receipts, locks, and **Check GitHub again** recovery as any other finding. Patchdesk keeps a replacement only when it checks out against the diff the Review represents — mapped, on the new side, inside one hunk, unfenced, and at most 4096 bytes — and a replacement that fails that check falls away while the finding keeps its ordinary **Add to review**. Patchdesk never edits the code, never touches your checkout or the pull request branch, and sends nothing until you press. After you submit the review, GitHub offers the author **Apply suggestion** or **Add suggestion to batch**. #316

## 0.0.10 - 2026-09-22

- Preserved inline pending-review drafts after GitHub safely rejects them. The failed card now shows the complete message and offers **Edit draft**, which restores the body and valid anchor into the canonical composer; if Refresh invalidated the anchor, Patchdesk keeps the text until another diff line is selected. Outcome-unknown writes remain locked for reconciliation and cannot be retried from the card. #339

- Fixed Insight runs reporting a missing or mismatched Review worktree as a provider-runtime failure. The failed Insight now explains that the Review's local files are unavailable and offers **Re-prepare Review**, which rebuilds the same represented revision through the durable refresh lifecycle before another run. Failed command traces also keep long commands on one truncated row while preserving their duration and full text on hover. #245 #261

- Fixed Refresh GitHub state losing ownership when GitHub preparation exceeded the desktop request timeout. Refresh now persists its operation and prepared Review before adoption, keeps visible progress while it runs, resumes the same operation after a renderer reload, and reports an interrupted or failed operation without replacing the readable Review. #264
- Fixed closing the Insight run dialog while Codex models were loading reporting the Codex runtime as unavailable. A cancelled load is now discarded by the dialog that owned it, and reopening can load models again while genuine runtime failures remain visible. #256

- Fixed an Insight status poll scheduling another browser timer after its Review or renderer had already been disposed. Late poll responses now stop before touching the renderer timer, preventing intermittent `window is not defined` failures in the full test gate. #252
- Fixed numeric-looking assignee and maintainer search text being inferred as GraphQL numbers. Free-text searches such as `2026` now remain strings while numeric pagination variables retain their existing types. #279
- Clarified that a Context-unavailable GitHub read affects unchanged-context expansion, while the saved patch remains visible. #275
- Prevented new watches for merged or closed pull requests. Their inspector no longer offers Watch, and a palette attempt reports the terminal state without saving it. #269
- Kept readable watched pull requests updating when another watch is inaccessible, while retaining the inaccessible watch for a later poll. #268

- Improved how long every exchange with GitHub takes. Patchdesk now talks to GitHub directly for every read and every write — checks, permissions, branch rules, conversation comments, the pull request itself, its diff, its reviews and review comments, its inline review threads, its merge readiness, its commits, its labels and reviewers, the people it can be assigned to, the branches you can move it onto, the Pull requests search, and every comment, thread, review, label, assignee, reviewer, draft change, base branch change, and merge you make — rather than through the GitHub CLI, which saves a process launch and a fresh connection on each one. The GitHub CLI is still what signs you in and what gives Git your credentials, and the account each call runs as is unchanged. #276
- Changed the macOS bundle identifier to `io.github.kwanpham2195.patchdesk`. macOS treats the next version as a different app, so it asks for notification permission again and forgets the saved window position. Reviews, workspaces, settings, and GitHub sign-in are kept, because they live in Patchdesk's own data folder.
- Added marks for what changed since you last looked at a pull request. Leaving a Review records where you were; when you open it again, comments and reviews that arrived since carry a marker in **Conversation**, a **Jump to first new** button moves to the earliest one, and each thread in the Diff's **Threads** list shows how many of its comments are new. A row in **Pull requests** shows **New** when new commits arrived since you left its Review. Refresh keeps the marks; leaving the Review again clears them. #231
- Added a **Needs your reply** marker for an unresolved review thread whose last comment is someone else's. In a Review's **Threads** list those threads come first and the tab shows how many there are, the `{` and `}` thread jump visits them first, and an Analysis Finding whose published thread is waiting on you carries the same marker. Replying to or resolving the thread clears it without pressing Refresh. #228
- Added **Watch** for a pull request, from the Pull requests inspector, the Review header, or the ⌘K palette with a pull request reference typed in. While Patchdesk runs it checks each watched pull request every 3 minutes, or every 1, 5, or 10 from **Settings** → **General** → **Notifications**, and posts one notification per change: a new comment or review, a changed review decision, changed checks, new commits, or the pull request merging or closing, which also ends the watch. Nothing else refreshes: rows and Reviews still change only when you refresh, and a dot on the **GitHub:** badge says a watched pull request changed since. No notification is posted while the pull request is open in a Review, and clicking one opens the pull request. A workspace watches at most 20 pull requests; watched ones carry an eye mark in the Pull requests table and in the column of pull requests you have opened. #226
- Added desktop notifications for work that finishes while Patchdesk is in the background or showing another Review. A Brief, Walkthrough, or Analysis that finishes or fails posts one, and so does a GitHub write that Patchdesk could not confirm and that now blocks further writes until you check GitHub again. Clicking a notification brings Patchdesk forward and opens that Review, on the Insight's reader for an Insight run; an unsaved draft or a write still in progress keeps you where you are, as it does for any navigation. **Settings** → **General** → **Notifications** turns them off, and a second switch, off by default, adds notifications when a Review finishes preparing and when a merge completes. #227
- Added **Change base branch** to **PR overview** under **Merge readiness** on an open Review. It searches the branches of the pull request's base repository, marks the current base, explains that a new base can change commits, files, checks, and merge conflicts, and asks you to confirm before updating GitHub. Patchdesk then refreshes the Review against the new base: existing Insights stay and are marked outdated, and comments and Findings keep their place where their anchor still exists. An account without write access sees the confirm disabled with the reason. #117
- Added a live command trace to a running Brief, Walkthrough, or Analysis on the Codex CLI account provider, so a working run no longer looks the same as a stuck one. The running panel says when the run is still preparing, then shows the last line of the model's reasoning summary when the model sends one, and each command Codex has run with its exit status and duration, or a spinner while it runs. A run that fails, times out, or is stopped keeps its last command list under the failure notice. Command output is not shown, and API key runs keep the spinner as before. #243
- Added a way to ask a reviewer to look again. Every reviewer in a Review's **Reviewers** rail who has already approved, requested changes, commented, or been dismissed now carries a re-request control beside their verdict; one press asks that person for another review and leaves everyone else's request alone. A Review whose pull request is still a draft also says so with a **Draft** badge in the header, the same badge the Pull requests table shows, and its author can change that state from **PR overview** under **Merge readiness**: **Ready for review** publishes a draft, and **Convert to draft** takes a published pull request back. Only the person who opened the pull request is offered that control. #230
- Added **Your pull requests** to the **Pull requests** filter bar, beside **Awaiting review from you**. It asks GitHub for the pull requests you opened, composes with the state, label, and **More filters** choices the way the other preset does, and carries across a repository change. Only one of the two applies at a time: choosing one turns the other off, and pressing the active one clears it. Both are also in the **Navigate** palette under Pull requests, where choosing one sets it rather than toggling it. If you had **Awaiting review from you** switched on before this release, it comes back off once; switch it on again and it stays. #229
- Fixed an empty Brief, Walkthrough, or Analysis reader centering its message far down the available space. Empty readers now begin near the top, omit the blank document header on a merged or closed Review, and no longer draw a stray scrollbar in the Insight tab strip.
- Fixed replying to, editing, or deleting a published comment that has since been deleted on GitHub saying Patchdesk could not reach GitHub. It now says the comment or thread is no longer there. A lookup GitHub refused, rate-limited, or never answered still says Patchdesk could not check, because none of those is evidence the comment is gone. #276
- Changed Brief, Walkthrough, and Analysis runs on the Codex CLI account provider to accept any command requested with a working directory inside the pull request's isolated worktree. Network, stdin-write, file-change, and outside-worktree requests remain declined. This removes false refusals from Patchdesk's command allowlist while Codex's read-only sandbox still applies. #240
- Fixed a Review staying locked after a GitHub write that had gone through, when Patchdesk could not record the write in its local journal of recent writes. **Check GitHub again** failed at once every time and further writes stayed blocked with no way out from inside the app. The write now finishes and the lock clears whatever happens to the journal, and a journal file that can no longer be read is moved aside to `recent-writes.quarantine.json` and started again empty, costing at most one extra refresh. #242
- Fixed review actions reporting a generic failure when Patchdesk refused the action or could not trust GitHub's response. Replying to, editing, or deleting a comment without a readable diff now says to refresh; **Add to review** on a Finding that no longer matches the diff or pending review says to check GitHub again or refresh; and a malformed response to adding or dismissing a Finding, a comment write, a review summary, a draft change, a review re-request, or assigning yourself now says GitHub could not confirm it, so you check GitHub before repeating a write that may already have gone through. A malformed reload after **Check GitHub again** on a pending review says Patchdesk could not check GitHub and to try again. #236
- Fixed **Add to review** on an Analysis finding failing with "The Finding action could not be saved. Try again." when the Review was already open while the Analysis ran. The button showed as available, but every press failed until the Review was reopened, with or without a pending review already started. #235
- Fixed an Analysis Finding keeping its red **Add to review** failure after **Check GitHub again** proved the comment was pending, the Finding was dismissed, or no comment was added. The settled status now clears only that Finding's obsolete error. #249
- Fixed every Analysis finding's **View evidence** card standing at half the window's height whatever it held, so a six-line hunk showed its lines and then some 300 pixels of empty card, and a list of short findings read as mostly whitespace. A card now ends just below its last line, still stops at three quarters of the window and scrolls when the hunk is longer than that, and still drags to a height of your own. #224
- Fixed the Brief prompt telling the model to reply with a JSON object when the result has to arrive through a tool, which could end a Brief run on an API key provider with an invalid-result failure. The Brief, Walkthrough, and Analysis prompts also drop instructions the output schema already enforces, and the Analysis inspectors now describe what they really accept and return, so a finding is no longer raised against a tool description that did not match the code. #222
- Fixed a write GitHub answered with a server error being reported as rejected. A comment, reply, thread change, label, assignee, reviewer, base branch, draft change, review summary, or merge that GitHub failed on its own side now says Patchdesk could not confirm it and keeps **Check GitHub again** available, instead of saying GitHub refused it: a server error can arrive after the change has already landed, so repeating it posted the comment or the review twice. #288
- Fixed Patchdesk keeping every past copy of a pull request's GitHub state on disk. A Review stored a fresh copy of its comments, commits, checks, and conversation every time it reconciled and removed none, so one long-running pull request held 26 of them; it now keeps the copy the Review currently shows and the one before it, and drops the rest as each reconciliation completes. #297
- Fixed Patchdesk spending several seconds on startup doing nothing you asked for. The window no longer waits for your login shell to finish loading your shell profile — that now runs alongside it, and only what needs the keys and PATH it brings in waits for it — and the GitHub CLI account check, which ran four times at about 1.6 seconds each, now runs once per launch. **Re-check** in **Settings** → **Workspace** still asks `gh` again, and so does any check made after one that found no authenticated account. #295
- Fixed discarding a review you had started leaving its draft comment on screen and stopping that Review from picking up anything new. The discarded thread kept a live card offering Edit, Delete, Resolve, and Reply on a comment that no longer existed on GitHub, and every later check of that Review was withheld for up to 24 hours, so comments, reviews, and checks that arrived after the discard never appeared. #322
- Fixed starting a review saying GitHub rejected your comment when GitHub was in fact already holding an unfinished review of yours on that pull request — sometimes the very review your comment had just landed in, so the comment was on GitHub while Patchdesk said it had been refused and showed no review at all. Patchdesk now reads that review before deciding: your comment is confirmed if it is there, otherwise the composer names the unfinished review and the Review adopts it so your next comment is added to it, and a check Patchdesk could not complete keeps your comment pending with **Check GitHub again** available. #319
- Fixed **Check GitHub again** treating any newer pending-review comment as proof that an uncertain inline comment had landed. Patchdesk now unlocks the write only when exactly one remote comment matches the saved body and location, so unrelated activity cannot authorize a duplicate submission.
- Fixed review writes blaming GitHub for refusals Patchdesk makes itself. Finishing a review, submitting a review summary, publishing an inline comment, changing a pull request's draft state or base branch, and re-requesting a review all said GitHub rejected them, when what refused was a Review Patchdesk no longer holds, a confirmation you had not given, or a pending review that changed under the request. Each now names the refusal and tells you to refresh. #310
- Fixed an inline comment you published and then deleted coming back in the Diff with its original body and Edit, Delete, Resolve, and Reply on it, which **Refresh GitHub state** could not clear — only reopening the window did. Editing one of your published comments now shows the new body in its Diff card, an edit or a delete reaches that card without waiting for the next check of the Review, and publishing a comment and deleting it before that check no longer withholds every later check for up to 24 hours. #329

## 0.0.9 - 2026-09-15

- Added each API key model's list price to the Insight run dialog. The **Model** list shows input and output price per million tokens beside every model that has one, such as `$0.04 / $0.14` for Nova Micro and `$5.00 / $25.00` for Claude Opus 4.6, and the confirmation line names the selected model's price with a note that your account's billing may differ. Codex CLI account models and routers without a fixed price, such as OpenRouter Auto Router, show none. #193
- Fixed **Settings** → **Workspace** and Workspace setup on Pull requests saying GitHub authentication is required when the GitHub CLI holds an account with an invalid token beside one that works. Reviewing as now offers the working accounts. #185
- Fixed **Generate** and **Regenerate** in Brief, Walkthrough, and Analysis sitting disabled on a merged or closed Review with no reason, which read as a broken provider setup. Each reader now says generating an Insight needs an open Review, and that retained Insights stay readable. #187
- Fixed **Reviewers** on a merged or closed Review showing "Loading reviewers…" forever. It now lists the reviewers requested as of your last refresh, read-only, as **Assignees** and **Labels** already do. #186
- Fixed the **Checks** control in the Review header opening PR overview on Merge readiness. It now opens with the Checks row expanded and focused, as the **Merge** control does for Merge readiness. #188
- Fixed **Settings** → **Logs** filling with its own polling requests every two seconds. The panel's poll of the log stream was logging itself, burying other activity in the tail and writing a row to the log file on every poll; those requests are no longer logged. #197
- Fixed j and k moving the wrong way in the Walkthrough. j now moves to the next section and k to the previous one, matching Vim; they were reversed. #200
- Fixed editing, deleting, or replying to a comment, and adding or dismissing a Finding, reporting the same sentence whatever went wrong. A failure now says what happened: GitHub rate-limiting you, GitHub blocking the write, or GitHub not confirming it. That last case used to say to try again, when the write may already have gone through, so repeating it could post a reply or apply an edit twice; it now tells you to check GitHub first. #167
- Fixed the header's collapse toggle for the column of pull requests you have opened, and the **Back** button in a Review, showing nothing on hover. Each now shows what it does, as **Settings** and **Navigate** beside them already did. #196
- Fixed the **Scope** picker on the Diff toolbar labelling its first entry **All files**, the same name as the file display button a few buttons to its left, which does something unrelated. The entry that removes the Scope filter is now **Clear scope**. #194
- Fixed the bucket row you chose on the Insights **Scope** card looking the same as the rows beside it. The row filtering the Diff is now tinted and set in a heavier weight, and no longer matches a row under the pointer. #198
- Fixed the **Pull requests** label menu hiding its "This filter is full" line below the list once you had chosen five labels, so the greyed rows had no visible reason unless you scrolled to the bottom. The line now sits above the list and stays in view however far you scroll. #192
- Fixed the **Pull requests** label menu's greyed rows keeping their full-colour dot and name once you had chosen five labels, so only the checkbox showed they could not be chosen. The dot and name now dim with the checkbox. #195
- Fixed the Diff's keyboard navigation keys doing nothing, with no message, while the file display is set to **Selected**. Pressing `,` `.` `[` `]` `{` or `}` there now says "Keyboard navigation works in All files." #191
- Fixed Tab stepping through every row of the column of pull requests you have opened before reaching the screen beside it, up to 20 presses on every screen. The column is now one Tab stop, landing on the pull request you are reading or else the top row, and the Up and Down arrow keys move between its rows. #190
- Fixed the Walkthrough telling you to refresh GitHub state when inline discussion was missing because the Walkthrough was generated for an older revision, where refreshing changes nothing. It now says to regenerate the Walkthrough in that case, and keeps the refresh message for a Review that is still loading. #201
- Fixed the Analysis **Verification** card dropping your ticks without warning when you switched to another Insight tab. The count line now says ticks are not saved and reset when you leave Analysis. #199

## 0.0.8 - 2026-09-12

- Added a column of the pull requests you have opened, beside the app frame and present on every screen. It lists the active workspace's visited pull requests, most recently opened first, with the one you are reading marked, and clicking a row resumes that pull request where you left it and moves it back to the top. Rows are grouped under Today, Yesterday, This week, and Earlier by when you opened them, each row saying how long ago that was, and one that has merged or closed says so with the date Patchdesk last saw that state. Every row is read from what Patchdesk already stored, so the column costs no GitHub call and works with the network off. A pull request appears once you have opened it — the Pull requests table is still where you find new work — and one you opened before this release shows its number and no age until the next time you open it, which fills in its title and how long ago you opened it. The column collapses from a button in the header and stays collapsed until you open it again. #119
- Fixed moving between two pull requests showing the first one's diff until the second finished loading, and indefinitely if that load failed. #131
- Fixed adding or removing a repository in **Settings** during a workspace switch landing the change in the workspace you were leaving. A repository toggle went to whichever workspace Patchdesk had most recently selected, while the Repositories card was still showing the previous one's repositories; each change now names the workspace it belongs to. #136
- Fixed a pull request whose review Patchdesk swept fourteen days after it merged or closed leaving behind a record that could never be opened again, failing with a generic storage error. The sweep now removes that record along with the session it belongs to. #135
- Fixed Patchdesk greeting a launch with “Could not open review — the requested service is currently unavailable” when the pull request you last had open was no longer stored. Nothing was unavailable: the record had simply gone, which is ordinary once the fourteen-day sweep has taken a pull request you finished with. A launch that finds nothing to restore now opens the Pull requests table without comment, and a record that really has gone is described as missing rather than as an outage. #122
- Fixed the **Pull requests** filters silently building a search GitHub refuses. Choosing enough labels, or a long enough author and base branch, could push the query past the 256 characters GitHub's search accepts, and the refusal came back as a generic failure to refresh that named nothing you could act on. A filter that would not fit is now refused where you choose it: a label that no longer fits is greyed in the menu with a line saying the filter is full, and an over-long author or base branch is marked on its own field. This is also the first time the five-label limit is visible in the menu rather than only enforced after the fact. #61
- Fixed scrollbars never appearing in **Settings**, the **Pull requests** inbox, the review details panel, and the walkthrough reader. Patchdesk hides the system scrollbar inside these panels and draws its own, but the styling never reached the bar it drew, so it sat at a hairline with no thumb: a panel taller than its frame gave no sign it scrolled or how far through it you were. The column of pull requests you have opened now uses that same scrollbar, in place of the system one it had been styling itself. #126
- Fixed a merged or closed pull request whose merge record Patchdesk could not clear staying pinned forever. Every launch re-checked that pull request with GitHub and then gave up, the fourteen-day sweep never removed its review session or its worktree, and **Check GitHub again** on it failed on every press. Clearing the record now succeeds on the next attempt after a first one failed. #178
- Fixed a pull request whose write had just been confirmed briefly showing the pre-write state again when a background refresh landed in the same moment, until the next check found the write on GitHub. #179
- Fixed clicking a file in the Review navigator making the tree highlight and the diff header jump to the file, snap back to the one you were leaving, then settle on the clicked file a moment later. The diff pane rendered the outgoing file once more before the click reached it, and a poll of which file was on screen reported that outgoing file over the one you had just chosen. The highlight and header now move once, with the pane.

## 0.0.7 - 2026-09-10

- Fixed a Review that could never be opened again after a background refresh lost a race with another write. Patchdesk left behind a record of the interrupted update that it could no longer replay, and refused to open the Review while that record existed, so the failure survived restarts. The unusable record is now discarded, an already-stuck Review recovers on the next open, and the two writes that could silently overwrite each other now report the clash instead. #121
- Fixed the **Diff** giving no sign that a pull request no longer merges. A pull request that conflicts with its base branch now opens the Diff with a **Merge conflicts** notice saying the conflicts, not the checks, are what block the merge, naming the head and base branch and telling you to resolve them in your own local checkout; the diff below it is unchanged. #114 #116

## 0.0.6 - 2026-09-08

- Fixed the **Scope** picker in the Diff toolbar replacing the whole workbench with "Patchdesk could not load the Review workbench." Choosing a bucket handed the renderer one file's syntax highlighting paired with another file's lines, because a narrowed diff reused what the full diff had cached by position. Clearing back to All files could fail a second way, hydrating one file's source under another file's name. Applying, switching, and clearing a bucket are all safe now, and a file the current filter hides is no longer fetched at all.
- Fixed a Markdown preview you could not read to the end of. A previewed file counted as a single header row in the diff's scrolling, whatever its real length, so a long document ran past the bottom and any file after it became unreachable. A preview is now the pane's own scrolling region at its true height. The Diff/Preview switch has moved from each file's header row to the diff toolbar, where it acts on the file you are reading; each file still remembers its own choice, and a file you have marked viewed can now be previewed too.
- Fixed clicking **Browse**, **Threads**, or **Commits** in the Review navigator dropping the file you had selected, which left the diff pane showing a file the Scope filter was hiding. Choosing a section is a way into the diff, not a change of file.
- Fixed badge images in a comment showing as `[Image: alt]` text. A bot that posts a quality-gate summary, or any comment carrying an image hosted outside GitHub, now renders those images the way GitHub does. Patchdesk reads the substitutions GitHub already publishes and fetches the copy GitHub proxies, so opening a review never contacts the site the image came from. #107
- Reworked the light theme. Surfaces now carry a slight warm cast rather than reading as clinical grey, and every status and scope colour is chosen per theme instead of one value serving both: in light mode the amber and green that mark a warning or a passing check used to sit near 2:1 against the page and were effectively invisible, and now clear the contrast floor. The **Insights** Scope gauge moves Docs from blue to teal, so it no longer reads as the same bucket as Core at legend size.
- The Review navigator's file tree now takes the app's own colours instead of the tree library's, so it sits flush with the panel behind it rather than showing as a grey slab with white margins, and a selected file uses the same highlight as the rest of the app. Filenames read as normal text: the git status colour now marks only the status letter beside each file, instead of tinting every name, which in a pull request where almost every file is modified had turned the whole tree one colour.
- Dialogs, alerts, and sheets now dim the page behind them in dark mode. The scrim was a single value tuned for light mode, so in dark mode the page stayed at almost full brightness behind an open dialog.
- Fixed the zoom and close controls on a full-size image being invisible in light mode, where white buttons sat on a near-white backdrop.
- Fixed a flash of the other theme when the window reloads its interface. Patchdesk kept re-applying the appearance it started with, so after you changed **Appearance** any reload of the interface — recovering from a renderer error, for instance — repainted the theme you had left for a frame before the saved one came back.
- Patchdesk no longer flashes the wrong theme while it starts. The window opened dark whatever your Appearance was, inside a light native frame, so either choice showed a flash of the other; the stored appearance is now resolved before the first frame is painted.

## 0.0.5 - 2026-09-06

- Choosing a bucket on the **Insights** Scope card filters the Diff to that bucket's files: the file tree and the diff pane both narrow to Core, Tests, Generated, Docs, or Config. The same choice is now a Scope picker in the diff toolbar, listing every bucket that has files with its count, so you can narrow or widen the diff without leaving it; All files restores the whole diff. Selecting a commit clears the filter, so a bucket and a commit slice are never shown at once. Commits and Threads stay complete. #68 #104 #106
- **Analysis** gains a Copy as markdown prompt button that copies the open findings as a prompt you can paste into a local coding agent to fix them.
- The **Review opened** and **Could not open review** notices on **Pull requests** are now one centered card with a status icon and a Dismiss button, instead of a full-width strip that read as the page header; the success notice clears itself after six seconds, so coming back from a Review no longer shows a stale confirmation. #105
- Widened the **Pull requests** repository picker so typical `owner/repository` names remain readable and longer names reveal their complete value on hover. #101
- Standardized empty **Brief**, **Walkthrough**, and **Analysis** readers on one borderless, centered layout with sentence-case actions. #100
- Added the commit count beside **Commits** in the Review navigator. #99
- Moved pull-request link opening into the global **Navigate** palette, available from Pull requests and Review workbench, with support for URL path, query, and fragment suffixes; Pull requests no longer intercepts document paste. #84
- Added an independent Diff/Preview switch for each eligible Markdown file, rendering complete verified head content while keeping unavailable, deleted, binary, omitted, mismatched, and oversized files as normal diffs. #98

## 0.0.4 - 2026-09-04

- **Insights** now reads in the order you review a pull request: Brief, then Walkthrough, then Analysis, and it opens on Brief rather than Analysis, so you meet the shape of the change before the judgment of it; an Insight you were last reading still opens where you left it.
- The window now reads as three layers: a darker shell behind everything, the working area on a rounded, bordered panel, and the side columns (**Review details** on Pull requests, the metadata column on **Conversation**) one step lighter than the panel, so where you are working stands out from the frame around it.
- Reworked the **Insights** tab: the Overview / Brief / Walkthrough / Analysis rail is now a line of tabs, each carrying a coloured status pill (Current green, Outdated amber, Running with a spinner, Failed red, Not generated outlined); the Overview cards show the Insight's icon, that pill, and when the result was retained, and lift as you hover; and a Brief, Walkthrough, or Analysis you have not generated yet shows one centred card with the icon, one line on what that Insight gives you, and the generate button, in place of the repeated "Brief" heading and "No retained result" line.
- The **Conversation** / **Diff** / **Insights** strip and the Insights rail now use one tab control, so arrow keys move between tabs and Enter selects on both, and focus looks the same on each.
- Each Insight type now has one icon, the same on the Overview cards, the empty state, and the PR overview sheet.
- Animations now follow the system reduced-motion setting: when your OS asks for less motion, hover lifts, tab changes, and dialog transitions happen at once instead of easing.

## 0.0.3 - 2026-09-04

- Fixed a pull request whose head commit has no CI checks failing to open, with "The requested service is currently unavailable" and nothing else to go on.
- Added plain conversation comments to the **Conversation** tab. A comment written in the pull request's conversation, rather than on a line of the diff, never appeared at all: a pull request whose only discussion was such a comment read as having none.
- Fixed every image in a pull request description or a comment body showing as `[Image: alt]` instead of the picture. Screenshots in a description, a conversation comment, a review summary, and a comment inside a thread card now display, and a click opens one full size. An image is fetched only when you scroll to it, and one that cannot be fetched keeps the old placeholder rather than a broken-image icon.
- A review saved by an earlier release is read again from GitHub once when you first open it, because conversations stored before this change no longer parse.
- Fixed Markdown bodies in a pull request description or a comment: a link written as raw HTML now shows its own text instead of an empty link followed by loose words, a link that leaves the pull request's host now opens in your browser when you click it rather than doing nothing, and inline code and code fences are styled the same way as the diff — added and removed lines tinted, with a Copy control on a fence.
- Opening a Review now lands on **Conversation** rather than the diff, so the description and the discussion are there before any code; a Review you have opened before still reopens where you left it.
- Restyled labels on Pull requests as neutral pills carrying the label's own colour as a dot, so a wall of coloured chips no longer competes with the pull request title.
- Added the author's GitHub avatar beside their login on a Pull requests row; the picture is cached locally, and a row shows an initials circle until it is.

## 0.0.2 - 2026-09-04

- Reworked **Settings → Workspace**: every control now saves on its own — text fields when you leave them or press Enter, the account picker, **Choose folder**, and Remove as soon as you use them — and says **Saving…**, **Saved**, or why it failed right beside itself, so the **Save profile** button, the unsaved state, and the discard question when you close Settings are all gone. The cards are ordered by what setup needs first — **Reviewing as**, **Repositories**, then collapsed **Advanced** (rule paths) and **Workspace** (name, active workspace) — and **New workspace** opens a dialog that asks for a name and an account. The profile ID is no longer shown or typed anywhere: it is derived from the name.
- Replaced the first-run checklist on **Pull requests** with the setup itself: **Set up your workspace** shows the same **Reviewing as** and **Folders and repositories** cards Settings does, so you confirm the account, choose a folder, and tick the first repository without opening Settings. Ticking that repository is the last step — the pull request list replaces setup on its own.
- Removed owner filters from the workspace settings and from the stored profile. Nothing read them, and a value saved by an earlier release is ignored and dropped the next time the workspace is saved.
- Added an **Insights** line to **Review details** on Pull requests: a chip per Insight — Brief, Analysis, Walkthrough — reading Ready, Outdated, or Not run, each with a **Request** button that starts that Insight in one click with the profile's saved Review defaults and stays on the list while it runs; a never-opened pull request is prepared in the background first, without writing to GitHub.
- Replaced the diff toolbar's Unified/Split buttons and the wrapping button with one **View options** control that holds four switches — **Split view**, **Wrap lines**, **Line numbers**, and **Backgrounds**. Each change applies at once and is saved with the profile, so the next Review opens the way you left the last one.
- Linked the Review workbench together: each file a current Analysis cites shows a finding count in the Browse tree and its header, a finding's file and line opens the Diff at those lines, the diff card opens the finding in Analysis, merge readiness shows one findings card with a **Review findings** action instead of two warnings, and a finding you dismissed or added to the review counts as handled for merge readiness and the Analysis banner alike.
- Added **Author** and **Base branch** to More filters on Pull requests. Both are text fields: type a GitHub login (or `@me`) or a branch name and apply it with Enter or by leaving the field. Each active value shows as a chip you can clear on its own, **Clear all filters** now clears all four More filters fields at once, and both choices persist with the profile.
- Changed a Pull requests row so a click only selects it and shows it in **Review details**; open it from the row title, a double-click, Enter, or the single **Open** button. The inspector now leads with the review status — Not reviewed, Current, Updates available, or Merged — and shows a Scope legend where a saved review supplies one. The separate merge-readiness action is gone; merge readiness is still in PR overview inside the review. The pull request icon is now coloured by state: open, draft, or merged.
- Pull requests loads fresh on first open after this release; rows cached by 0.0.1 are read again from GitHub once.
- Added newer models to choose from for Insight runs, among them Grok 4.6, Gemini 3.7 Flash, GLM-5.3, and Claude Opus 5 Fast on Vercel AI Gateway.
- Some providers renamed their model ids: Cloudflare AI Gateway's Anthropic models now separate the version with a dot (`claude-sonnet-4.5` rather than `claude-sonnet-4-5`), and Vercel AI Gateway moved its xAI models from `xai/` to `spacexai/`. A **Default model** saved under an old id no longer matches and needs picking again in Settings.
- Insight runs now talk to the model through Pi directly instead of through a framework layered over it, so Patchdesk bundles a smaller runtime with the app, and Analysis, Walkthrough, and Brief no longer offer the model two framework tools none of them used. A transient provider error, such as a rate limit or a server hiccup, is still retried before a run is reported as failed.
- Renamed the Insight provider formerly labelled **Pi** to **API key**, because Patchdesk bundles the model client and all you supply is a provider key; the models on offer and a saved **Default model** are unchanged.
- Added opening a pull request by pasting its GitHub link on **Pull requests**: paste anywhere outside a text field and Patchdesk opens that pull request, whether or not it is in the current listing. A link to a repository you do not watch is refused with a message instead, and pasted text that is not a pull request link is left alone.
- Corrected the install instructions: a downloaded Patchdesk.app is reported as damaged by macOS until you run `xattr -cr /Applications/Patchdesk.app` once; the Open Anyway and right-click Open routes described by 0.0.1 never appear for an unsigned build, so that command is the documented step rather than a fallback.

## 0.0.1 - 2026-09-02

- Added More filters to Pull requests so you can filter by Review state or Check status; active selections remain visible as chips, persist with the profile, and can be cleared individually or together.
- Made hunk citation chips in Brief open a preview of the cited hunk as a rendered diff; a hunk too large to preview keeps a plain chip, and so does a Brief retained before this change.
- Added a **Flow** block to Brief: up to three diff-styled views, one per kind — call_tree, control_flow, component — with each step marked added, removed, or unchanged and drawn with tree guides, hunk citations on changed steps where the patch shows them, and a per-view Copy as diff action; a Brief retained before this change has no Flow.
- Removed the Goal, Assumptions, and Description vs diff blocks from Brief, and the Shape block's contract hunk; Brief now shows Flow, Shape, Start here, and Reach, and Briefs retained by earlier releases still open without those blocks.
- Fixed Reach reporting a changed file as untested when its test file uses a different separator or sits beside it, made the surface flags recognise Go-style paths (pkg/…/v1, internal/adapter, repo, cmd), and stopped counting a mention in a Markdown, text, or docs/ file as a caller.
- Fixed Copy as diff in Brief and the diff copy button, which the desktop app's permission policy had silently blocked.
- Fixed release installs when the machine's pnpm peer setting differs from the locked Flue runtime.
- Reduced the macOS download and installed app size, and added release checks to prevent package-size regressions.
- Moved the review navigator toggle into the diff header, keeping the file path aligned when the navigator opens or closes.
- Improved motion across dialogs, popovers, drawers, disclosures, busy progress, Insight completions, and Walkthrough focus transitions, while keeping the command palette, tooltips, and trigger-aligned selects instant.
- Protected Settings profile edits when creating a new profile, showed field-specific validation before saving, and kept the Repository picker in sync after a profile switch.
- Improved workspace discovery by grouping repositories at directory boundaries and preserving usable ready and watched repositories when one workspace root fails.
- Made Pull requests and Review actions more reliable with separate Open Review and merge-readiness actions, profile-scoped opening errors, text-editor shortcut protection, and clear Resolve permission guidance.
- Clarified reading surfaces with Analysis and Review activity empty states, Walkthrough section counts and boundary controls, and visible Diff file, hunk, and thread targets and boundaries.
- Patchdesk opened from the Dock or Finder now finds the provider keys you exported in your shell profile and the `codex` you installed with Homebrew or npm; it reads your login shell's PATH and provider keys once at startup, so `launchctl setenv` and launching from a terminal are no longer needed.
- Renamed the Maintainer inbox to **Pull requests** everywhere it is shown: the navigation, the page heading, the window title, and the Navigate palette.
- Patchdesk draws its own window header on macOS: the native title bar is gone and the traffic lights sit inside the app header, as in other desktop apps. In full screen, where macOS hides the lights, the header drops the gap it keeps for them and the Patchdesk name starts at the left edge again.
- Fixed a downloaded Patchdesk.app opening with "is damaged and can't be opened" and no way past it; the unsigned build is now ad-hoc signed as a whole, so its code seal verifies and the app runs once the quarantine flag is cleared.
- Patchdesk is now distributed as a `.dmg` you open and drag onto Applications, built and attached to a draft GitHub release when a version tag is pushed; the build is signed and notarized with Apple when the maintainer's signing secrets are configured, and otherwise stays the unsigned build that needs `xattr -cr` before first launch.
- Added **Brief**, a third Insight beside Analysis and Walkthrough: a short, cited answer to what a change is for, in five blocks — Goal with its Assumptions, Description vs diff, Shape, Reach, and Start here. Every model sentence must cite a diff hunk, a description paragraph, or a commit; an uncited sentence is shown as an Assumption, a Brief with no cited sentence at all is rejected, and every count comes from Patchdesk rather than from the model.
- Added a **Scope** gauge that buckets a pull request's changed files into core, tests, generated, docs, and config with added and removed lines per bucket, shown in the review header, as a card in the Insights tab, and on a Pull requests row already reviewed at its current head.
- Fixed the **Scope** gauge counting a Go, Python, Java, Kotlin, Ruby, Rust, PHP, C#, Swift, or Elixir test file as core code; a file named `refresh_cache_test.go`, `test_repository.py`, or `RepositoryTest.java` now lands in Tests, and the Brief's Reach block no longer lists those same test files as changed code that no test covers.
- Fixed large diffs stuttering while scrolling: syntax colouring runs in the worker pool again, and the diff theme picker now reaches that pool, so changing the theme recolours the diff without dropping back to the main thread.
- Fixed the Brief flagging a description line about a build, test run, benchmark, lint, CI, screenshot, or manual check as description drift; only claims about what the code does count, and a hunk citation chip now shows the file name and hunk alias with the full path on hover.
- Fixed Analysis and Walkthrough runs through the Pi provider failing immediately with an invalid-input error in the packaged app; the packaged insight child had rejected every run since 2026-08-22, when review session ids gained a base-revision segment that the child's own copy of the pattern never learned.
- Standardized renderer errors with shared field, action-local, dialog, and recovery treatments.
- Replaced the bundled code font with Geist Mono and added packaged font-loading checks.
- Made GitHub mutations single-flight and recoverable: uncertain writes now stay locked behind **Check GitHub again**, confirmed writes remain confirmed when refresh fails, and action-local spinners and errors preserve drafts and selections.
- Fixed **Add to review** duplicating a Finding into general review feedback before Finish.
- Fixed long file paths overflowing their cards in the Threads navigator.
- Fixed merge context, warning acknowledgement, and controls overflowing the narrow PR overview drawer.
- Fixed the Analysis merge policy having no effect on the merge itself; an open P0 or P1 Finding now blocks or asks for acknowledgement, as the profile's policy says, instead of being ignored at the merge.
- Fixed a dismissed Finding still counting against merge; the merge badge and the merge itself now count only open Findings, so what the badge offers is what the merge allows.
- Fixed Patchdesk refusing to merge a pull request in a repository with no required-review rule; when GitHub reports no review requirement, that is no longer read as a missing approval.
- Fixed the merge badge reading "Ready to merge" above a panel that said GitHub blocked the merge; the badge and the reasons listed below it now agree.
- Merge readiness now names the checks GitHub requires: the panel says which required check failed and which has not finished yet, and a repository with no branch-protection rule no longer reads as "Required checks have not passed."
- Removed screen reader support, along with the reduced motion and high contrast display settings. Patchdesk is for people who read code on screen with a keyboard and a mouse.
- Fixed a pull request becoming impossible to open after a crash during preparation; a leftover or damaged preparation record is now cleaned up and the review opens again.
- Fixed opening a review and refreshing it running at the same time, which could leave the review showing stale state.
- Fixed avatars and prepared review files being written without the crash-safe sequence the rest of the app uses; a crash mid-write can no longer leave a half-written file.
- Fixed the Pull Requests count showing the number of loaded rows instead of GitHub's true count for the filter.
- Changed Pull Requests to show one repository at a time, with GitHub controlling the filter, order, and count.
- Stopped refreshing Pull Requests every minute; it now refreshes only when you open the screen, change a filter or page, or choose View -> Refresh (Cmd+R).
- Removed saved views and the queue rail from Pull Requests; use GitHub's own filters instead.
- Changed merged pull requests to a filter in Pull Requests instead of a separate mode.
- Changed the Pull Requests label filter to list every label in the repository, not just the labels on the current page.
- Pull Requests loads fresh on first open after this release; its cached rows and saved view settings reset once.
- Fixed the diff theme picker having no effect on the code diff.
- Fixed the saved diff theme not reaching a diff view opened later in the session.
- Fixed code diffs using the system monospace font instead of the app font.
- Switched the interface font to Geist, with Inter as the fallback.
- Improve the Pull Requests list with a Labels column and two-line title clamp.
- Update merge readiness after a submitted pending review is confirmed.
- Fixed review opening when hydrated file context does not match the saved pull-request patch.
