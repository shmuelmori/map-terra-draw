---
name: self-review
description: Reviews the finished work of a mission by checking the git diff against plan.md, the behavior against each acceptance criterion in spec.md, flagging dead or duplicated code, and preparing a manual UI checklist. Invoked by /task after all tickets are done, or when the user explicitly asks to review the branch against the spec and plan.
shell: bash
allowed-tools: Bash(git branch *) Bash(git diff *) Bash(git status *) Bash(ls *) Bash(grep *)
---

# Self review

Language: files in English. In Hebrew replies to the user, every sentence, bullet, heading and table cell starts with a Hebrew word or letter, never English, code, a path, a number or a symbol.
Mission folder: `missions/` + current branch name, with each of `/ \ : * ? " < > |` and whitespace replaced by `-`.
Never delete anything from the mission folder. Save nothing to Claude's memory unless the user asks.
Do not modify code during review. Report only.

## Current state
- Branch: !`git branch --show-current 2>/dev/null || true`
- Mission files: !`ls -R missions 2>/dev/null || true`
- Status markers: !`grep -rn "status:\|pending:" missions 2>/dev/null || true`

## Process
1. **Base branch.** If it was not already given in this conversation, ask once with `AskUserQuestion`: option 1 `main` (Recommended), option 2 free text where the user types the branch. Reuse the answer for the rest of the conversation. Do not save it to a file.
2. Get the changed file list, committed or not (tickets are usually not committed): `git diff --name-only <base>` for tracked files changed against the base, plus `git status --short` for new untracked files. Do not use `<base>...HEAD`: it shows only commits and is empty when nothing is committed. Ignore `missions/`.
3. Spawn one read-only agent (Explore or Plan type). It does not see this conversation, so the prompt must stand alone:
   - Absolute paths of `spec.md` and `plan.md`, the base branch, and the changed file list from step 2, marking which files are new and untracked.
   - "The changes may be uncommitted. Compare the working tree with the base using `git diff <base>` (not `<base>...HEAD`), and read the new untracked files in full. Ignore `missions/`."
   - "Do not edit anything. Return: (a) files changed but not listed in `plan.md`, and planned files that did not change; (b) for each acceptance criterion in `spec.md`, number, met / not met / cannot tell from code, and the evidence (file and line); (c) dead or duplicated code introduced by the diff; (d) a checklist of manual UI checks, one line each, derived from the acceptance criteria."
4. Present the findings to the user: unplanned files, criteria table, dead or duplicated code. Tickets whose `note:` explains a deviation are not unplanned.
5. Present the manual UI checklist for the user to run themselves.
6. Offer to fix any findings, one at a time. Fixes are made only after the user agrees.

When review is finished, tell the user to run `/pr-description`.
