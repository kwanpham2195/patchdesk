import { describe, expect, it } from "vitest";

import { checkCommitMessage } from "#scripts/check-commit-msg.mjs";

describe("checkCommitMessage", () => {
  it("accepts conventional subjects including prose mentioning Codex", () => {
    expect(
      checkCommitMessage("feat(replay): add Codex replay provider\n"),
    ).toEqual([]);
    expect(checkCommitMessage("Merge pull request #1 from main\n")).toEqual([]);
    expect(checkCommitMessage('Revert "feat: something."\n')).toEqual([]);
  });

  it("rejects non-conventional subjects and trailing periods", () => {
    expect(checkCommitMessage("Updated stuff\n")).toHaveLength(1);
    expect(checkCommitMessage("fix(ui): remove extra gap.\n")).toHaveLength(1);
  });

  it("rejects emojis anywhere in the commit message", () => {
    expect(checkCommitMessage("chore(lint): tighten rules 🎉\n")).toHaveLength(
      1,
    );
  });

  it("rejects AI trailers while allowing human co-authors", () => {
    expect(
      checkCommitMessage(
        "fix(core): keep lock\n\nCo-authored-by: Alice <alice@example.com>\n",
      ),
    ).toEqual([]);
    expect(
      checkCommitMessage(
        "fix(core): keep lock\n\nCo-authored-by: Claude <noreply@anthropic.com>\n",
      ),
    ).toHaveLength(1);
    expect(
      checkCommitMessage(
        "fix(core): keep lock\n\nGenerated with Claude Code\n",
      ),
    ).toHaveLength(1);
    expect(
      checkCommitMessage(
        "fix(core): keep lock\n\nSigned-off-by: Antigravity <ai@example.com>\n",
      ),
    ).toHaveLength(1);
  });
});
