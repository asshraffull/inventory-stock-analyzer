# Inventory Stock Analyzer

Inventory analysis: stock value by category, low-stock alerts against reorder levels, dead stock detection and 90-day turnover.

> **Data note:** the dataset in `data/` is **synthetic/sample data** generated for
> portfolio purposes. It does not describe any real business or person.

## Dataset

`data/inventory.csv` — 120 synthetic SKUs with category, warehouse, stock units, reorder level, unit cost, units sold in 90 days and days since last sale.

## Key insights (from `analysis/analyze.py`)

- 120 SKUs hold 6,638 units worth €76,114.92 at cost.
- 44 SKUs (37%) are at or below reorder level and need restocking soon.
- 14 dead-stock SKUs (no sale in 90+ days) tie up €13,760.38 — candidates for clearance.
- 90-day stock turnover is 0.82× (5,460 units sold vs 6,638 on hand).
- Most stock value sits in Clothing (€23,619.10).

## How to run

Open `index.html` in a browser — the dashboard is plain HTML/CSS/JS with canvas
charts and no external dependencies, so it works offline.

Run the analysis (Python 3, standard library only):

```sh
python3 analysis/analyze.py
```

It reads the CSV in `data/`, prints the headline numbers, and writes
`analysis/insights.md`. The dashboard shows the same computed values.

## Structure

- `index.html`, `style.css`, `script.js` — dashboard
- `data/` — synthetic CSV dataset
- `analysis/analyze.py` — analysis script (standard library only)

Author: MD Ashraful Islam Anik
