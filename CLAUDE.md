# Wonder Book 好奇百科: project rules

## Review before you report (Hank, 2026-12-23)

When you finish a piece of work, ask a subagent to review it before you tell Hank it is done or deploy it.

1. Give the reviewer the change, not your conclusions: the commit range or the changed files, what was asked, and the checks to run (`npx tsc -b`, `npm run lint`, `npm test`, `npx playwright test`).
2. The reviewer writes its report as one HTML file in the scratchpad, for example `review-<topic>.html`. The report has:
   - a short summary at the top: what was reviewed, and whether anything blocks it;
   - each finding with its severity (blocker, should fix, nit), its `file:line`, the evidence, and a suggested fix;
   - the checks it ran, with each command and its result;
   - what it did not check.
   Write the report in English first, then Chinese.
3. Open the report for Hank with `open <file>`, and give its full path in your reply.
4. Fix the blockers before you report. List the other findings, and ask Hank which ones to fix.

Small edits (a typo, one line of text or CSS) do not need a review. Say so when you skip one.

## Every HTML page that asks Hank something has a copy-answer section (Hank, 2026-12-27)

Review reports, proposals, and text or video approval pages: add the answer section described in
`../CLAUDE.md` (pick buttons and a text field per question, an "Other notes" field, answers kept in
the browser, and a "Copy all answers" button whose text Hank pastes back). For a review report, one
question per finding (Fix / Skip) and one on deploying.
