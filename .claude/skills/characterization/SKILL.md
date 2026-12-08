---
name: characterization
description: Writes or updates spec.md in the mission folder, covering the task, what the user sees at the end, and numbered acceptance criteria, and applies team-lead answers from questions.md. Invoked by /task, or when the user explicitly asks to write the spec or to apply team-lead answers.
shell: bash
allowed-tools: Bash(git branch *) Bash(ls *) Bash(grep *)
---

# Characterization

Language: files in English. In Hebrew replies to the user, every sentence, bullet, heading and table cell starts with a Hebrew word or letter, never English, code, a path, a number or a symbol.
Mission folder: `missions/` + current branch name, with each of `/ \ : * ? " < > |` and whitespace replaced by `-`.
Never delete anything from the mission folder. Save nothing to Claude's memory unless the user asks.
Use "ticket" and "acceptance criteria" only.

## Current state
- Branch: !`git branch --show-current 2>/dev/null || true`
- Mission files: !`ls -R missions 2>/dev/null || true`
- Status markers: !`grep -rn "status:\|pending:" missions 2>/dev/null || true`

## Writing `spec.md`
Describe what the user sees at the end, not how it is built. No tickets, no status, no file names, no implementation. Use exactly this structure:

```
# Spec: [title]

## Task
[What is asked and why, a few lines]

## What the user sees
[UX/UI behavior: screens, states (empty, loading, error), texts, interactions]

## Acceptance criteria
1. [A behavior that can be checked with yes or no]
2. ...
```

Rules for criteria:
- Numbered from 1, one behavior each, checkable with yes or no.
- Concrete: exact texts, which button is disabled, what is or is not sent.
- Example: `1. When the list is empty, the message "No data" is shown and the "Export" button is disabled.`

A part that depends on an open question ends with `pending: Q3` (the number from `questions.md`), on the same line or heading. No ticket is planned for a pending part.

## Applying team-lead answers
When the user pastes answers (e.g. "Q1: A, Q2: B"):
1. In `questions.md`, replace `Answer: (pending)` with the answer, keeping the question.
2. In `spec.md`, update the affected parts and remove their `pending: Qn` markers. Add or change acceptance criteria as needed, keeping the numbering consecutive.
3. If an answer is an important decision (deviates from the spec or conventions, or the user said it must be this way), add it to `decisions.md`.
4. `questions.md` stays in the folder.

## Bug path
When invoked for a bug: write a minimal `spec.md` with the bug (expected vs actual) under Task, omit "What the user sees", and give acceptance criteria for the fix.

After writing, show the user the criteria and ask for corrections. In `auto` mode (the caller says so), show them and continue without asking.
