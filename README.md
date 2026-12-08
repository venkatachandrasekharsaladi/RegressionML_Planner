# Regression Control Room

A static frontend for the Autonomous Regression Experiment Planner. Built with HTML, CSS, JavaScript and Plotly; hosted on GitHub Pages. No backend or database is required.

## Dashboard sections

- Overview — final test metrics and validation ranking
- Dataset — dataset profile and recorded correlation findings
- Experiments — seven completed experiment results and runtimes
- Agent Decisions — six agents and the recorded workflow outcome
- Explainability — validation permutation importance and final residual summary

## Verified project results

| Metric | Result |
|---|---:|
| Selected model | HistGradientBoosting |
| Validation RMSE | 0.467860 |
| Test MAE | 0.293842 |
| Test RMSE | 0.434357 |
| Test R² | 0.857321 |
| Mean test residual | -0.014014 |
| Test residual standard deviation | 0.434131 |

## Run locally

Open `index.html` in a browser, or use the VS Code Live Server extension for a local preview.

## Deploy with GitHub Pages

1. Open repository **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**.
4. Save and wait for deployment.
5. Your site URL will be:
   `https://venkatachandrasekharsaladi.github.io/RegressionML_Planner/`

## Data and model scope

The frontend uses verified summary outputs stored in `js/data.js`. It does not train models or perform live inference. The trained Joblib model stays offline and is not deployed to the public website.

The uploaded notebook contained code for writing `experiment_ranking.csv`, `test_predictions.csv`, and `final_test_metrics.json` into the Colab `regression_planner_artifacts` folder, but the actual generated CSV files were not attached. Therefore, the current site intentionally does not fabricate a target histogram, full correlation matrix, or row-level actual-versus-predicted and residual plots. Export the original files from Colab and add their real values to the site to enable those visualisations.

## Libraries

- Plotly.js (charts)
- Google Fonts (DM Sans and Manrope)
- Plain HTML, CSS and JavaScript