# US Letter Label Sheet Dimensions in PDF Points (`72 pt = 1 in`)

Exact geometry for **9 US Letter (`612 × 792 pt`) label sheet families (29 compatible SKUs)** — synced directly from [LabelRows](https://labelrows.com/) production coordinates (`2026-12-29`).

- **Formats**: [`data/us_letter_labels_pt.json`](data/us_letter_labels_pt.json) · [`data/us_letter_labels_pt.csv`](data/us_letter_labels_pt.csv) · [`label_coords.mjs`](label_coords.mjs)
- **Live Browser Generator**: [LabelRows — Client-Side CSV to Label PDF](https://labelrows.com/) (zero upload, 1-inch test ruler, mm offset calibration)
- **License**: MIT

## Sheet Dimensions Table (v1.1.0 — Synced With Live App)

| Compatible SKUs | Type | Per Sheet (Cols×Rows) | Size (in) | Label (pt) | Margin L/T (pt) | X Gutter (pt) |
|---|---|---:|---|---:|---:|---:|
| 5160/8160/5260 | Address | 30 (3×10) | 2⅝″ × 1″ | 189 × 72 | 13.5 / 36 | 9 |
| 5161/5261/5961 (+2) | Wide Address (20-Up) | 20 (2×10) | 4″ × 1″ | 288 × 72 | 12 / 36 | 13.55 |
| 5162/8162/5262 | Address (Medium) | 14 (2×7) | 4″ × 1⅓″ | 288 × 96 | 11.25 / 60 | 13.5 |
| 5163/8163/5263 | Shipping | 10 (2×5) | 4″ × 2″ | 288 × 144 | 13.5 / 36 | 9 |
| 5164/8164/5264 | Shipping (6-Up) | 6 (2×3) | 4″ × 3⅓″ | 288 × 240 | 11.25 / 36 | 13.5 |
| 5366 | File Folder | 30 (2×15) | 3⁷⁄₁₆″ × ⅔″ | 247.5 × 48 | 36 / 36 | 45 |
| 5195 | Return Address (60-Up) | 60 (4×15) | 1¾″ × ⅔″ | 126 × 48 | 21.6 / 36 | 21.6 |
| 5167/5267/5967 (+6) | Return Address (80-Up) | 80 (4×20) | 1¾″ × ½″ | 126 × 36 | 21.6 / 36 | 21.6 |
| 5168 | Large Shipping (4-Up) | 4 (2×2) | 3½″ × 5″ | 252 × 360 | 36 / 36 | 36 |

*(Notes: `5161` uses measured asymmetric `left_pt = 12 pt`, right margin `10.45 pt`; `5167` uses exact `left_pt = 21.6 pt` / `gap_x_pt = 21.6 pt` (`0.3 in`); `5366` uses exact `gap_x_pt = 45 pt` (`0.625 in`) and centered `margin_left_pt = 36 pt` (`0.5 in`).)*

## Origin Calculation Formula (Top-Left Origin)

```text
start_x = left_pt ?? (612 - cols * w_pt - (cols - 1) * gap_x_pt) / 2
x(i)    = start_x + (i % cols) * (w_pt + gap_x_pt) + dx_mm * (72 / 25.4)
y(i)    = (792 - h_pt * (slots / cols)) / 2 + floor(i / cols) * h_pt + dy_mm * (72 / 25.4)
```

## Live Compatible Templates

- [5160 / 8160 / 5260 (30-Up Address)](https://labelrows.com/templates/5160)
- [5161 (20-Up Wide Address)](https://labelrows.com/templates/5161)
- [5366 (30-Up File Folder)](https://labelrows.com/templates/5366)
- [5195 (60-Up Return Address)](https://labelrows.com/templates/5195)
- [5167 / 8167 / 5267 (80-Up Return Address)](https://labelrows.com/templates/5167)
- [5168 (4-Up Large Shipping)](https://labelrows.com/templates/5168)

> **Trademark Notice**: This dataset is an independent compatibility specification and is **not affiliated with, sponsored by, or endorsed by Avery Products Corporation**. All referenced SKU numbers are used solely to indicate physical sheet compatibility.
