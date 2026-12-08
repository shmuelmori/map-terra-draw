---
name: task
description: Runs the full mission workflow (clarify, spec, architecture, plan, build, review) for the current git branch and resumes from the stage where it stopped, based on the files in missions/[branch]/. Use when the user types /task, optionally with "auto" (no approval stops) or "bug" (short path for a bug fix).
argument-hint: "[auto] [bug]"
disable-model-invocation: true
shell: bash
allowed-tools: Bash(git branch *) Bash(ls *) Bash(grep *)
---

# /task

Arguments: `$ARGUMENTS` (contains `auto` and/or `bug`, or nothing).

## Critical rules
1. Never delete anything from the mission folder. Only the user cleans it.
2. Never invent team-lead answers, not even in `auto` mode. Open questions are the only stop in `auto` mode.
3. Save nothing to Claude's memory or outside the mission folder unless the user explicitly asks.
4. Write no code before `plan.md` exists.
5. Use the words "ticket" and "acceptance criteria" only. No synonyms.
6. Files are in English. When writing to the user in Hebrew, every sentence, bullet, heading and table cell starts with a Hebrew word or letter, never with English, code, a path, a number or a symbol.
7. Mission folder: `missions/` + current branch name, with each of `/ \ : * ? " < > |` and whitespace replaced by `-`. Example: `feature/login form` becomes `missions/feature-login-form/`.

## Current state
- Branch: !`git branch --show-current 2>/dev/null || true`
- Mission files: !`ls -R missions 2>/dev/null || true`
- Status markers: !`grep -rn "status:\|pending:" missions 2>/dev/null || true`

## First run in a repo
If `missions/` is missing from `.git/info/exclude`, tell the user and offer to append it. Create `missions/<folder>/` when the first file is written.
Hard rules should be enforced by permissions, not only by this text. If the user has not been offered it yet, propose deny rules in `settings.json` (or a hook) for deleting under `missions/` and for writing to the memory directory. Change settings only with approval.

## Pick the stage
Look at the files of this branch's mission folder, top to bottom, and take the first match:

| Condition | Stage |
|---|---|
| No `spec.md` | Clarify: invoke `characterization-builder`, then `characterization` |
| `questions.md` has an unanswered question | Team lead: show the prepared message and stop. When the user pastes answers, invoke `characterization` to apply them |
| No `## Architecture` section in `decisions.md` and no `plan.md` | Architecture: invoke `architecture-builder` |
| No `plan.md` | Plan: invoke `plan-builder` |
| `plan.md` has a ticket without `status: done` | Build the next ticket |
| All tickets done | Review: invoke `self-review` |
| Review finished | Tell the user to run `/pr-description` and stop |

If the stage is unclear, say what you found and ask the user.

## Modes
- **Manual (default):** stop after every stage, including after `plan.md`, summarize, and wait.
- **`auto`:** run stages back to back with no approval stops.
  - Architecture: pick the recommended option and record the reason in `decisions.md`.
  - Write `plan.md` and continue straight to build.
  - Stop only for open team-lead questions, and at the end (`/pr-description` needs the user's approval of `decisions.md`).
- **`bug`:** write a minimal `spec.md` (the bug, and acceptance criteria for the fix), skip the UX spec and architecture, plan a single ticket, then build and review. Combine with `auto` as needed.

## Build a ticket
Run each ticket in its own agent (general-purpose) with a clean context. The agent does not see this conversation, so the prompt must stand alone:
- The full ticket text from `plan.md` and the text of the acceptance criteria it covers.
- The absolute path of `plan.md` and `spec.md` for reference.
- "Change only the files listed in the ticket. If you must deviate, say what and why. Do not run git commit."
- "Return: files changed, one line per file, deviations, and for each acceptance criterion whether it is met."

When the agent returns, verify its report against the acceptance criteria, then set `status: done` in that ticket in `plan.md`. Add `note: ...` only if it deviated. In manual mode, when the user says "do ticket X", build just that ticket.
Run tickets one at a time, in order.

## After review
Review does not touch the PR. Tell the user: run `/pr-description` when ready, then `/comments-walk` for CR comments.
