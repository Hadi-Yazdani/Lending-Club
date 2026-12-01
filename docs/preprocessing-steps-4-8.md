# Preprocessing: steps 4–8

Run these after notebook 2, using the existing `.venv-profiling` environment.
They use pandas, NumPy and PyArrow; no training library is needed yet.

1. `src/pre_proccessing/4_profiling_quality_and_split.ipynb`
2. `src/pre_proccessing/5_screening_and_missing_values.ipynb`

Notebook 3 still makes the target-free HTML report. Its old full-population
feature-versus-label cells have moved to notebook 5, where they use training
rows only. The Step 3 column decisions now also live beside the notebooks in
`src/pre_proccessing/column_spec.csv`, so they travel with the code.

## Decisions

- Keep the original population: 589,488 resolved, 36-month loans from 2012–2015.
  No rows were removed in these two notebooks.
- Drop 25 fields with a large 2012 missingness effect. The rule is at least 20%
  missing in 2012, below 10% in every later year, and a fall of at least 20
  percentage points from 2012 to 2013. This is a conservative way to handle
  field rollouts while retaining 2012 loans. It leaves 43 candidate features.
- Replace negative/nonfinite numeric inputs, zero loan amounts/payments/income,
  DTI 999, and invalid credit-line dates with missing values. Zero balances and
  zero DTI remain valid. Utilisation above 100% is not automatically an error.
- Cap annual income, revolving balance and DTI at their training 99.5th
  percentiles. Keep the rows and their labels.
- Screen on training IV, using numeric quantile bins, pooled rare categories,
  a separate missing bin and 0.5 count smoothing. Drop IV below 0.02 and
  training constants. Check IV above 0.5 against feature timing. This is an
  initial univariate screen; it can miss useful interactions.
- Retain `earliest_cr_line` without an IV decision until a credit-history
  feature can be considered in Step 9. Raw month labels are not a useful basis
  for rejecting that input. Original candidate splits are saved too, so weak
  inputs can be reconsidered as ingredients for derived features later.
- Fill selected event-recency fields with -1 plus a missing flag. A missing
  event can mean no recorded event, but that interpretation is not guaranteed
  for every row in the public data. Fill other numeric gaps with training
  medians and categorical gaps with `__MISSING__`.
  `mths_since_recent_bc` has a smaller rollout effect (14.72% missing in 2012,
  under 1% in later years); retain it with median filling and no missing flag.

## Results from the run

| Split | Issuance window | Rows |
|---|---|---:|
| Train | 2012-01 through 2014-06 | 215,847 |
| Validation | 2014-07 through 2015-03 | 147,183 |
| Test | 2015-04 through 2015-12 | 226,458 |

Training-only screening retained 20 original features. One event-recency
missing flag brings the imputed outputs to 21 columns. All split rows retain
their original index, and the outputs contain no missing values. Validation
and test labels were not used for screening or imputation.

Generated files live under `data/interim/steps_4_8/`: profiles, missingness by
year, quality checks, split dates and labels, WOE/IV tables, column decisions,
cap thresholds, fill rules, settings, and before/after imputation Parquet files.
These are local artifacts, excluded from the code ZIP.

Step 9 has not started. The outputs still contain categorical strings and the
original credit-line date. No encoding, scaling, ratios, date-derived features
or model training has run. The missing flag belongs to Step 8.

## Using the code ZIP

The ZIP includes code, notebooks, docs, small assets, dependency specifications
and the column spec. It excludes `.env`, virtual environments, Git internals,
datasets, interim outputs and notebook execution outputs.

To rebuild on another machine, obtain the Lending Club files using
`src/data/data_fetch.py` with your own Kaggle credential, then run notebooks
1 and 2 before 4 and 5. Notebook 3 is the optional HTML profiling report.
Do not pass the label-aware screening over the full population.

For the profiling environment, the setup commands already described in
`pyproject.toml` are:

```bash
uv venv --python 3.13 .venv-profiling
uv pip install --python .venv-profiling -r requirements-profiling.txt
uv pip install --python .venv-profiling --no-deps -e .
```

Select that environment's notebook kernel. The local main `.venv` still needs
repair before it can be used; these notebooks were run with `.venv-profiling`.
