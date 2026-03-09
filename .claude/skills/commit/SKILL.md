---
name: commit
description: Stage and commit changes with an auto-generated message using Haiku
model: claude-haiku-4-5-20251001
argument-hint: [optional: extra context for commit message]
allowed-tools: Bash(git *)
---

Create a git commit for the current staged/unstaged changes.

1. Run `git status` and `git diff HEAD` to understand what changed.
2. Run `git log --oneline -5` to match the repo's commit message style.
3. Stage relevant files with `git add` (avoid .env, secrets, or unrelated files).
4. Write a concise commit message:
   - Subject line: imperative mood, max 72 chars (e.g. "Add forecast endpoint to REST API")
   - Focus on the "why", not just the "what"
   - Extra context provided by user: $ARGUMENTS
5. Commit using:
```
git commit -m "$(cat <<'EOF'
<subject line>

Co-Authored-By: Claude Haiku <noreply@anthropic.com>
EOF
)"
```
6. Run `git status` to confirm the commit succeeded.

Do NOT push. Do NOT amend existing commits. Do NOT skip hooks (--no-verify).
