---
name: review-pr
description: Review a pull request by number or URL using Haiku
model: claude-haiku-4-5-20251001
argument-hint: [pr-number or URL]
allowed-tools: Bash(gh *)
---

Review the pull request $ARGUMENTS.

1. Fetch the PR details:
   - `gh pr view $ARGUMENTS`
   - `gh pr diff $ARGUMENTS`
2. Analyze the diff for:
   - Bugs or logic errors
   - Security issues (injection, exposed secrets, improper auth)
   - Code quality (readability, naming, duplication)
   - Missing error handling
   - Test coverage gaps
3. Output a structured review:

**Summary**: One sentence describing what the PR does.

**Issues** (if any):
- [CRITICAL/WARN/NIT] File:line — description and suggested fix

**Positives**: What was done well.

**Verdict**: APPROVE / REQUEST CHANGES / COMMENT — with a one-line rationale.

Be concise. Skip praise for ordinary code. Focus on actionable feedback.
