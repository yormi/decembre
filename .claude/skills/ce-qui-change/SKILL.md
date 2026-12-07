---
name: ce-qui-change
description: Write or confirm the "## Ce qui change" bullets of a Décembre PR (they become the Slack message). Use from send-for-review and push-to-team, or whenever a PR body's change bullets are written or edited.
---
## Success
- PR body has `## Ce qui change` bullets Guillaume confirmed, ready to post as-is.

## Rules
- Page names in italics: `_Fertigation > Laitue_`.
- PR title: French, ≤ 70 chars.
- Keep the `## Ce qui change` heading on every edit.
- No PR → ask Guillaume for bullets + title.
- PR exists → show bullets verbatim → ask what to change → `gh pr edit <N> --body ...`.

## Files
- lessons.md: read before starting
