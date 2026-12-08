# Regression Control Room

A static frontend for the Autonomous Regression Experiment Planner project. Built with HTML, CSS, JavaScript and Plotly; hosted by GitHub Pages.

## Dashboard sections

- Overview — final test metrics and validation ranking
- Dataset — dataset profile, target distribution and feature correlation
- Experiments — seven completed experiment results and runtimes
- Agent Decisions — roles and recorded workflow outcome for six agents
- Explainability — validation permutation importance and model diagnostics

## Project results

| Metric | Result |
|---|---:|
| Selected model | HistGradientBoosting |
| Validation RMSE | 0.467860 |
| Test MAE | 0.293842 |
| Test RMSE | 0.434357 |
| Test R² | 0.857321 |

## Run locally

Open `index.html` in a browser, or use the VS Code Live Server extension for a local preview.

## Deploy with GitHub Pages

1. Open repository **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**.
4. Save and wait for the Pages deployment to complete.
5. The site URL will be:
   `https://venkatachandrasekharsaladi.github.io/RegressionML_Planner/`

## Data and model scope

The frontend uses recorded project outputs in `js/data.js`. It does not train models or perform live inference. The trained Joblib model remains an offline project artifact and is not included in the public website.

## Important chart note

The attached notebook's exported artifact cell saves final metrics, experiment ranking and test predictions as files in Colab. This repository currently contains a static dashboard scaffold and the verified summary metrics. Replace the illustrative dataset distribution and diagnostic chart arrays in `js/data.js` with the exact Colab exports before treating those charts as row-level plots.