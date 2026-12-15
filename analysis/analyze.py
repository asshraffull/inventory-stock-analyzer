#!/usr/bin/env python3
"""Analysis for Inventory Stock Analyzer. Standard library only.

Reads ../data/inventory.csv, prints headline insights and writes insights.md
next to this script. The dashboard (../index.html) shows the same numbers.
"""
import csv
from collections import Counter, defaultdict
from pathlib import Path

HERE = Path(__file__).resolve().parent
DATA = HERE.parent / "data" / "inventory.csv"

def load():
    with open(DATA, newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))

def money(v):
    return f"€{v:,.2f}"


def main():
    rows = load()
    for r in rows:
        for k in ("stock_units", "reorder_level", "units_sold_90d", "days_since_last_sale"):
            r[k] = int(r[k])
        r["unit_cost_eur"] = float(r["unit_cost_eur"])
    value = sum(r["stock_units"] * r["unit_cost_eur"] for r in rows)
    low = [r for r in rows if r["stock_units"] <= r["reorder_level"]]
    dead = [r for r in rows if r["units_sold_90d"] == 0 or r["days_since_last_sale"] > 90]
    dead_value = sum(r["stock_units"] * r["unit_cost_eur"] for r in dead)
    sold = sum(r["units_sold_90d"] for r in rows); on_hand = sum(r["stock_units"] for r in rows)
    cat_val = Counter()
    for r in rows:
        cat_val[r["category"]] += r["stock_units"] * r["unit_cost_eur"]
    lines = [f"SKUs: {len(rows)}  Units on hand: {on_hand:,}  Stock value: {money(value)}",
             f"Low-stock SKUs: {len(low)} ({len(low)/len(rows)*100:.0f}%)",
             f"Dead-stock SKUs: {len(dead)} tying up {money(dead_value)}",
             f"90-day turnover: {sold/on_hand:.2f}x ({sold:,} sold / {on_hand:,} on hand)",
             "", "Stock value by category:"]
    lines += [f"  {c}: {money(v)}" for c, v in cat_val.most_common()]
    lines += ["", "Most urgent restocks:"]
    for r in sorted(low, key=lambda r: r["stock_units"] - r["reorder_level"])[:7]:
        lines.append(f"  {r['sku']} ({r['category']}): stock {r['stock_units']}, reorder at {r['reorder_level']}")
    out = "\n".join(lines); print(out)
    (HERE / "insights.md").write_text("# Inventory insights\n\n```\n" + out + "\n```\n", encoding="utf-8")


if __name__ == "__main__":
    main()
