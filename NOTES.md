# Teaching notes

- 2026-11-03: First session. User asked to "learn about the steps done so far". Wants to **understand the why**, not just the what. Mission = learn ML deeply.
- User's progress: Steps 1, 2, 3 done (notebooks 1–2), Step 4 profiling in progress (notebook 3). See reference/pipeline-map.html.
- Notebook 3 cells 4–5 do feature-vs-label analysis on the full population (Step 7 before Step 6). Flagged in pipeline map; teach properly in Lesson 4, not as a scolding.
- User keeps Anki decks in docs/ (pipe-separated, `#separator:Pipe`, Front|Back|Tags). Offer lesson content in that format for spacing.
- Notebooks contain tutor-style comments ("your version" vs "alternative"); the user has had guided help before. Don't assume they can reproduce reasoning unaided: check via recall prompts.
- `.venv` is broken: `python` symlinks to mise "latest" (now 3.15) but site-packages are 3.14. `.venv-profiling` works. Told user; not fixed.

## Planned sequence (review of Steps 1–3, then forward)
1. L1 Population & censoring (Steps 1–2) ✔ written
2. L2 The time-machine test: leakage by clock, whitelist vs blacklist, why `recoveries` is perfect and useless (Step 3b)
3. L3 Mechanical triage: null rate vs nunique, structural missingness, vintage artefacts (joint apps, mo_sin_old_rev_tl_op) (Step 3a)
4. L4 "Does this touch the label?": profiling vs screening, why notebook 3's bivariate cells wait for the split (Steps 4/6/7)
