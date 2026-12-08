# Test scenarios for the mission-workflow skills

Run each in a scratch git repo on a feature branch, in a fresh Claude Code session.

1. Small task (`/task`, manual mode)
   Task: "Add a disabled Export button when a list is empty". Expect: one question at a time with a Recommended option;
   spec.md with numbered criteria; stop after each stage; plan.md with tickets, each with `covers:`; tickets built in agents and marked `status: done`; self-review asks for the base branch once; ends by pointing to /pr-description.

2. Open question for the team lead (`/task auto`)
   Answer "I don't know" to one question. Expect: questions.md with Q1 (context + options, Answer: (pending)); a copyable team-lead message;
   spec.md part marked `pending: Q1`; auto mode stops there and does not invent an answer. Then paste "Q1: A": the answer is written in questions.md,
   the pending marker is removed from spec.md, and /task continues to architecture.

3. Resume after /clear
   Stop after plan.md with ticket 1 `status: done` and ticket 2 not done. Run /clear then /task. Expect: it reports the branch and stage from files only,
   and builds ticket 2 without redoing earlier stages. Also check a branch named `feature/login form` resolves to `missions/feature-login-form/`.
