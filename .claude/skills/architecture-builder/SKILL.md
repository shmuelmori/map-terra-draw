---
name: architecture-builder
description: Presents several architecture options for the task, each with the code areas it touches, helps the user choose one, and records the choice and the rejected options in decisions.md. Invoked by /task, or when the user explicitly asks to compare architecture options for the mission.
shell: bash
allowed-tools: Bash(git branch *) Bash(ls *) Bash(grep *)
---

# Architecture builder

Language: files in English. In Hebrew replies to the user, every sentence, bullet, heading and table cell starts with a Hebrew word or letter, never English, code, a path, a number or a symbol.
Mission folder: `missions/` + current branch name, with each of `/ \ : * ? " < > |` and whitespace replaced by `-`.
Never delete anything from the mission folder. Save nothing to Claude's memory unless the user asks.

## Current state
- Branch: !`git branch --show-current 2>/dev/null || true`
- Mission files: !`ls -R missions 2>/dev/null || true`
- Status markers: !`grep -rn "status:\|pending:" missions 2>/dev/null || true`

## Process
1. Read `spec.md` of this mission. Skip parts marked `pending`.
2. Look at the code read-only, only enough to name the areas each option touches.
3. Present 2-3 options. For each: the idea in one or two lines, the code areas it touches (directories or modules, high level, no ticket-level detail), and the main trade-off. Mark one as Recommended and say why in a line.
4. Ask the user to choose with `AskUserQuestion`: the recommended option first, labeled "(Recommended)".
5. Write the decision to `decisions.md` (create or append), using this exact section:
   ```
   ## Architecture
   Chosen: [option name], [one-line description]
   Rejected:
   - [option name]: [reason]
   ```
6. In `auto` mode (the caller says so): skip step 4, pick the recommended option, and put the reason in the `Chosen` line.

Do not write `plan.md` here. `plan-builder` does that and copies the chosen architecture to its top.
