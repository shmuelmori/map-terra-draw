---
name: pr-description
description: Writes the pull request description for the current mission, after the user approves the list in decisions.md, as a short summary plus a collapsed details block holding spec.md and decisions.md. Use when the user types /pr-description.
disable-model-invocation: true
shell: bash
allowed-tools: Bash(git branch *) Bash(ls *) Bash(grep *)
---

# PR description

Language: files and the PR text in English. In Hebrew replies to the user, every sentence, bullet, heading and table cell starts with a Hebrew word or letter, never English, code, a path, a number or a symbol.
Mission folder: `missions/` + current branch name, with each of `/ \ : * ? " < > |` and whitespace replaced by `-`.
Never delete anything from the mission folder. Save nothing to Claude's memory unless the user asks.

## Current state
- Branch: !`git branch --show-current 2>/dev/null || true`
- Mission files: !`ls -R missions 2>/dev/null || true`
- Status markers: !`grep -rn "status:\|pending:" missions 2>/dev/null || true`

## Process
1. Read `decisions.md`, `spec.md` and `plan.md` of this mission. If `decisions.md` is missing, say so and continue with an empty list after the user agrees.
2. Show the full `decisions.md` list to the user and ask for approval or edits. Apply edits to `decisions.md`. Write nothing else until the user approves.
3. After approval, write the PR description in this exact shape:

````
## Summary
[2-4 lines: what changed and why]

## Notable decisions
[One line per decision, from the approved list]

<details>
<summary>Spec and decisions</summary>

### Spec
[full content of spec.md]

### Decisions
[full content of decisions.md]

</details>
````

4. Output the description in a code block for the user to copy. Do not create the PR or push anything unless the user asks.
