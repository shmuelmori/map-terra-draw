---
name: characterization-builder
description: Clarifies a task by asking the user one question at a time, each with a proposed answer, then summarizes the decisions and prepares team-lead questions if any remain open. Invoked by /task, or when the user explicitly asks to clarify or specify a task before writing a spec.
shell: bash
allowed-tools: Bash(git branch *) Bash(ls *) Bash(grep *)
---

# Characterization builder

Language: files in English. In Hebrew replies to the user, every sentence, bullet, heading and table cell starts with a Hebrew word or letter, never English, code, a path, a number or a symbol.
Mission folder: `missions/` + current branch name, with each of `/ \ : * ? " < > |` and whitespace replaced by `-`.
Never delete anything from the mission folder. Save nothing to Claude's memory unless the user asks.

## Current state
- Branch: !`git branch --show-current 2>/dev/null || true`
- Mission files: !`ls -R missions 2>/dev/null || true`
- Status markers: !`grep -rn "status:\|pending:" missions 2>/dev/null || true`

## Process
1. If the task is not yet stated, ask for it in one line.
2. Read only what you need from the code to ask good questions. Do not explore broadly.
3. Ask one question at a time with `AskUserQuestion`. The first option is your proposed answer, labeled "(Recommended)". The user can always pick "Other". Cover: what the user sees, empty/error/loading states, edge cases, scope boundaries, existing conventions to follow.
4. If the user says they cannot answer, add the question to the open list and move on.
5. Stop asking when the user-visible behavior can be written as yes/no acceptance criteria.
6. Summarize the decisions in a short list and ask the user to confirm. In `auto` mode (the caller says so), show the summary and continue without asking for confirmation. Record any decision the user stressed ("must be this way") or that deviates from conventions in `decisions.md` (create it if missing; one bullet per decision with the reason).

## Open questions
If none are open, stop here.
Otherwise:
1. Write `questions.md` in this exact format, numbering from Q1:
   ```
   # Questions for the team lead

   ## Q1: [short title]
   Context: [why it matters, what depends on it]
   Options:
   - A: [option]
   - B: [option]
   Answer: (pending)
   ```
2. Prepare a short message for the team lead with the open questions only, each with its context and options, so the reply can be "A" or "B". Show it to the user to copy.
3. Tell `characterization` which parts depend on which question, so it marks them `pending: Q1`.

Do not write `spec.md` here. `characterization` does that.
