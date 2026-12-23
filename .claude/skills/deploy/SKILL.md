---
name: deploy
description: Deploy the Décembre app for Guillaume only, for Catherine's review, or to the whole team. Use when asked to deploy, "déploie", publish, push to prod, "send for review", "ping Catherine", "push to the team", "publish to the team", "annonce à l'équipe", "envoyer à l'équipe".
---
## Success
- Only the changes Guillaume picked are deployed.
- Only the chosen audience is notified.

| Audience | Goes to | Slack |
|---|---|---|
| Me only | live app | none |
| Review | Netlify preview | Catherine, #review |
| Whole team | live app | #recherche-et-developpement |

## 1. Ask, every time
- `git fetch origin` → list unpublished work: `git diff --stat origin/main...HEAD` + `git status --short`.
- Group it by feature, in plain words.
- One AskUserQuestion, two questions:
  - What to deploy: each option names what goes and what stays; recommended option first.
  - Audience: me only / review / whole team. Skip if already stated.
- Review or team → bullets + title per `ce-qui-change`.

## 2. Isolate the picked changes
- New worktree + branch from `origin/main`. Open PR for this feature → its branch instead.
- Bring over only the picked changes: `git diff --binary $(git merge-base origin/main HEAD) -- <files> | git -C <worktree> apply -3 --index`.
  - Untracked files → copy.
  - File mixing picked and unpicked changes → picked hunks only.
- In the worktree: `npm install` → `npm run build`. Fails → stop, report.
- Show `git diff --cached --stat`; anything unpicked → remove it. Commit.

## 3. Deploy
**Me only**
- `git push origin HEAD:main`. No PR.

**Review**
- Push branch → `gh pr create`, or update the open PR.
- Wait for the Netlify checks of the latest commit: `gh pr checks <N> --watch`.
- `gh workflow run notify-review.yml -f pr=<N>`.

**Whole team**
- Push branch → `gh pr create`, or update the open PR. Draft → `gh pr ready <N>`.
- Bullets confirmed → `gh pr merge <N> --merge`. The merge posts to Slack.

## 4. Finish
- Watch the triggered runs: `gh run watch <id> --exit-status`.
- Remove the worktree.
- Report: what went out, what stayed back, audience, link.
  - Live app: https://yormi.github.io/decembre/

## Hard constraints
- Never `--force`.
- Me only → never merge a PR: every merge posts to the team.
- Push to `main` rejected → fetch, rebase, rebuild, retry.
