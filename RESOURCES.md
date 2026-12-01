# ML (Lending Club credit risk) Resources

## Knowledge

- [Docs: lifelines, "Introduction to survival analysis" by Cameron Davidson-Pilon](https://lifelines.readthedocs.io/en/latest/Survival%20Analysis%20intro.html)
  Clear, short primer on right-censoring and why ignoring censored subjects biases estimates. Use for: censoring, in-flight loans, the stretch 24-month window, any survival question.
- [Docs: scikit-learn, "Common pitfalls and recommended practices" §12.2 Data leakage](https://scikit-learn.org/stable/common_pitfalls.html#data-leakage)
  Canonical definition of leakage and "split first, then preprocess"; Pipeline as the enforcement tool. Use for: Steps 3b, 6, 7, 8.
- [Paper: Kaufman, Rosset, Perlich & Stitelman, "Leakage in data mining: formulation, detection, and avoidance", ACM TKDD 6(4), 2012](https://doi.org/10.1145/2382577.2382579)
  The foundational academic treatment of leakage; introduces learn–predict separation. Use for: the deeper "why" behind the time-machine test and the whitelist.
- [Book: Naeem Siddiqi, _Intelligent Credit Scoring_, 2nd ed., Wiley/SAS 2017](https://support.sas.com/en/books/reference-books/intelligent-credit-scoring.html)
  Practitioner standard for scorecards. Ch. 4 covers performance/sample windows and the "bad" definition; also WOE/IV. Use for: Steps 1–2, 7, 10, 13 from an industry angle.
- Project docs (local, user-authored): `docs/lending-club-task-definition.md`, `docs/modelling-pipeline-steps.md`, `docs/data-profiling-findings.md`
  The spec and measured findings. Use for: grounding every lesson in this dataset's real numbers.

## Wisdom (Communities)

- [Cross Validated (stats.stackexchange.com)](https://stats.stackexchange.com/)
  Heavily moderated Q&A; strong on censoring, calibration, leakage, scoring rules. Use for: testing a methodological argument against experts.
- [r/datascience](https://www.reddit.com/r/datascience/)
  Practitioner community. Use for: "how is this done in industry" questions, portfolio-project critique.

## Gaps

- No verified free primary source yet for vintage curves / credit-risk performance windows (Siddiqi is paywalled).
- Need a trusted source on WOE/IV for Lesson 4+ (Step 7).
