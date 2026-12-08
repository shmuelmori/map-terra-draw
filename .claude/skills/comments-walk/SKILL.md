---
name: comments-walk
description: Walks through pasted code review comments one at a time, explaining each, proposing a fix, and waiting for the user's approval before applying it. Use when the user types /comments-walk, with or without the pasted comments.
disable-model-invocation: true
shell: bash
allowed-tools: Bash(git branch *) Bash(ls *) Bash(grep *)
---

# Comments walk

Language: files in English. In Hebrew replies to the user, every sentence, bullet, heading and table cell starts with a Hebrew word or letter, never English, code, a path, a number or a symbol.
Mission folder: `missions/` + current branch name, with each of `/ \ : * ? " < > |` and whitespace replaced by `-`.
Never delete anything from the mission folder. Save nothing to Claude's memory unless the user asks.

## Current state
- Branch: !`git branch --show-current 2>/dev/null || true`
- Mission files: !`ls -R missions 2>/dev/null || true`
- Status markers: !`grep -rn "status:\|pending:" missions 2>/dev/null || true`

## Process
1. If the comments are not in `$ARGUMENTS` or the conversation, ask the user to paste them.
2. Read `spec.md`, `plan.md` and `decisions.md` of this mission for context, so a comment is judged against the intended behavior and recorded decisions.
3. Split the pasted text into separate comments and number them. Tell the user how many.
4. For each comment, one at a time:
   - Explain what the reviewer means, with the file and lines involved.
   - Say whether you agree. If the comment conflicts with the spec or a recorded decision, say so.
   - Propose a concrete fix (or a reply, if no change is warranted).
   - Stop and wait for the user: approve, change, or skip. Apply the fix only after approval.
5. After the last comment, list what was changed, skipped, and answered without change. If a comment led to a decision worth recording, ask whether to add it to `decisions.md`.
