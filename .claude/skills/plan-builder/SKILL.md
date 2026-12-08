---
name: plan-builder
description: Scans the code read-only and writes plan.md for the mission, split into tickets that list the files to change and what changes in each, then checks that every acceptance criterion is covered. Invoked by /task, or when the user explicitly asks to build the detailed plan.
shell: bash
allowed-tools: Bash(git branch *) Bash(ls *) Bash(grep *)
---

# Plan builder

Language: files in English. In Hebrew replies to the user, every sentence, bullet, heading and table cell starts with a Hebrew word or letter, never English, code, a path, a number or a symbol.
Mission folder: `missions/` + current branch name, with each of `/ \ : * ? " < > |` and whitespace replaced by `-`.
Never delete anything from the mission folder. Save nothing to Claude's memory unless the user asks.
Write no code. Use "ticket" and "acceptance criteria" only.

## Current state
- Branch: !`git branch --show-current 2>/dev/null || true`
- Mission files: !`ls -R missions 2>/dev/null || true`
- Status markers: !`grep -rn "status:\|pending:" missions 2>/dev/null || true`

## Process
1. Read `spec.md` and the `## Architecture` section of `decisions.md` (absent on the bug path).
2. Spawn the built-in `Plan` agent to scan the code. It does not see this conversation and cannot write files, so the prompt must stand alone: absolute path of `spec.md`, the chosen architecture, and "Return the exact files to change or create, what changes in each, and a sensible split into tickets that can each be built and checked alone. Do not write code." Keep the main conversation free of the files it reads.
3. Write `plan.md` yourself in the exact format below.
4. Quick check, one fast top-level pass, not a deep validation:
   - Every acceptance criterion in `spec.md` appears in some ticket's `covers`.
   - No ticket covers a part marked `pending`.
   If something is clearly missing, fix `plan.md`, then save. Mention what you fixed.
5. Show the user a short summary: ticket titles and which criteria each covers.

Do not decide architecture here. On the bug path, plan a single ticket.

## `plan.md` format
```
# Plan: [title]

## Architecture
[The chosen architecture, a few lines. Bug path: "Bug fix, no architecture change."]

## Ticket 1: [title]
- files:
  - path/to/file.ext: [what changes]
- new:
  - path/to/new-file.ext: [what it contains]
- covers: criteria 1, 3

## Ticket 2: [title]
...
```
- Omit `new:` when there are no new files.
- Forward slashes in all paths.
- Add `status: done` and, only if the ticket deviated, `note: [short, e.g. renamed X to Y]` at the end of a ticket when it is finished. Never write them when planning. Whoever finishes the ticket adds them.
- Do not plan tickets for parts marked `pending: Qn`.
