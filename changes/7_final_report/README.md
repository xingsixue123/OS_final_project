# 7_final_report: final report (8 pages)

- **Report:** `report/PeakBaleen_Final_Report.docx` and `report/PeakBaleen_Final_Report.pdf`. It follows the final deck (`changes/6_final/PeakBaleen_Final_v3.pptx`, the version presented) section by section, in the style of the mid-term report (`changes/5_midterm/report/`).
- **No new experiments.** Every number comes from results already in the repo; `SOURCES.md` maps each one to `file#line`, and `check_sources.py` checks them.

| Section | Content | Deck slides |
|---|---|---|
| Abstract, 1 | Problem, idea, contributions | 1–2 |
| 2 | How Baleen decides; why the average is not enough (Figure 1) | 2, 4–5 |
| 3 | Min–max planning, Ising solver, PeakBaleen online (Figure 2, Algorithms 1–2) | 5–7 |
| 4 | Implementation and reproduction | backup 15 |
| 5 | Setup and baselines (Table 1); offline (Figure 3); online (Figure 4); PeakBaleen (Table 2); Region5 (Table 3) | 3–4, 8–10, backup 14 |
| 6 | Limitations (Figure 5) | 11 |
| 7 | Conclusion and future work | 12 |

## Rebuild and check
```
cd changes/7_final_report/report
python3 figures/figs.py                 # Figures 2-5 from changes/6_final/result/numbers*.json
npm ci && node final_report.js          # writes PeakBaleen_Final_Report.docx
soffice --headless --convert-to pdf PeakBaleen_Final_Report.docx   # needs Carlito and Caladea (metric-compatible Calibri and Cambria)
cd ../../.. && python3 changes/7_final_report/check_sources.py      # expect: 126 rows checked, 0 problems
```
Figure 1 is the proposal's schematic (`documents/proposal_docx_compose/figures/fig2_minmax.png`); the algorithm images are `changes/6_final/algorithm_v2/alg*.png`.
