# 7_final_report: where every number in the final report comes from

Report: `report/PeakBaleen_Final_Report.docx` / `.pdf`, built by `report/final_report.js` (figures by `report/figures/figs.py`). It follows the final deck (`changes/6_final/PeakBaleen_Final_v3.pptx`); charts and tables read `changes/6_final/result/numbers.json` and `numbers_v2.json`.

Section ids: R0 = abstract, introduction and conclusion; R3 = design; R4 = implementation; R5 = evaluation (Tables 1–3, Figures 3–4); R6 = limitations (Figure 5).

| Section | Value | Source | What |
|---|---|---|---|
| R5 | 34.63 | `changes/0_reproduce/RESULTS.md#L9` | paper Fig. 9 average, CoinFlip |
| R5 | 31.95 | `changes/0_reproduce/RESULTS.md#L9` | paper Fig. 9 average, RejectX |
| R5 | 28.11 | `changes/0_reproduce/RESULTS.md#L9` | paper Fig. 9 average, Baleen |
| R5 | 48.96 | `changes/0_reproduce/RESULTS.md#L18` | Region7 s0, CoinFlip (ours = authors') |
| R5 | 42.46 | `changes/0_reproduce/RESULTS.md#L17` | Region7 s0, RejectX |
| R5 | 40.10 | `changes/0_reproduce/RESULTS.md#L50` | Region7 s0, Baleen, mean of 9 retrains |
| R5 | 34.52 | `changes/5_midterm/result/recompute_out.txt#L2` | Region7 s0, Baleen's offline OPT (WP1 `R0`) |
| R5 | 43.45 | `changes/0_reproduce/RESULTS.md#L20` | Region6 s0, CoinFlip |
| R5 | 42.32 | `changes/0_reproduce/RESULTS.md#L19` | Region6 s0, RejectX |
| R5 | 43.25 | `changes/0_reproduce/RESULTS.md#L51` | Region6 s0, Baleen, mean of 9 retrains |
| R5 | 35.56 | `changes/5_midterm/result/recompute_out.txt#L3` | Region6 s0, Baleen's offline OPT |
| R5 | 48.64 | `changes/2_deployable_peak/wp3_test/RESULTS_test.md#L28` | Region6+7 s0.4–0.6, CoinFlip |
| R5 | 40.73 | `changes/2_deployable_peak/wp3_test/RESULTS_test.md#L28` | Region6+7 s0.4–0.6, RejectX |
| R5 | 39.27 | `changes/2_deployable_peak/wp3_test/RESULTS_test.md#L28` | Region6+7 s0.4–0.6, Baleen (arm A) |
| R5 | 33.62 | `changes/5_midterm/result/recompute_out.txt#L4` | Region6+7 s0.4–0.6, Baleen's offline OPT |
| R5 | 44.47 | `changes/2_deployable_peak/wp9_region5/RESULTS_test.md#L31` | Region5 s0.1–0.6, CoinFlip |
| R5 | 39.35 | `changes/2_deployable_peak/wp9_region5/RESULTS_test.md#L31` | Region5 s0.1–0.6, RejectX (authors' probabilities) |
| R5 | 36.17 | `changes/2_deployable_peak/wp9_region5/RESULTS_test.md#L31` | Region5 s0.1–0.6, Baleen |
| R5 | 30.10 | `changes/5_midterm/result/recompute_out.txt#L5` | Region5 s0.1–0.6, Baleen's offline OPT |
| R5 | 68.84 | `changes/3_autoresearch/result/FINAL_REPORT.md#L68` | Region4 s0.2–0.6, CoinFlip |
| R5 | 65.84 | `changes/3_autoresearch/result/FINAL_REPORT.md#L68` | Region4 s0.2–0.6, RejectX |
| R5 | 50.72 | `changes/3_autoresearch/result/FINAL_REPORT.md#L66` | Region4 s0.2–0.6, Baleen |
| R5 | 38.13 | `changes/5_midterm/result/recompute_out.txt#L6` | Region4 s0.2–0.6, Baleen's offline OPT |
| R5 | 14 | `changes/5_midterm/result/recompute_out.txt#L15` | lower end of "14–25%" (Baleen above its OPT, Region6+7 test: 14.4%) |
| R5 | 25 | `changes/5_midterm/result/recompute_out.txt#L17` | upper end of "14–25%" (Region4: 24.8%) |
| R0 | 13.69 | `changes/6_final/result/recompute_final_out.txt#L4` | abstract/intro/conclusion: −13.7% offline |
| R0 | -14.9% | `changes/6_final/result/recompute_final_v2_out.txt#L15` | abstract/intro/conclusion: Region4 |
| R0 | 10/10 | `changes/6_final/result/recompute_final_v2_out.txt#L11` | abstract/intro/conclusion: all ten dev samples |
| R3 | 16 replicas | `changes/2_deployable_peak/wp1_offline/RESULTS.md#L27` | parallel tempering, LP start |
| R3 | 10/30/60 | `changes/2_deployable_peak/wp0_overlay/G3_REVIEW.md#L9` | load feature windows |
| R3 | 0.25 | `changes/2_deployable_peak/wp0_overlay/G3_REVIEW.md#L11` | bar formula (20, 0.25, 4, exponent −1) |
| R3 | κ = θ_2*/θ_main* | `changes/3_autoresearch/work/union/SCOPE_AMENDMENT.md#L24` | κ = ratio of the two models' training-day thresholds |
| R3 | admit iff s_main(x) > θ·g OR s_2(x) > κ·θ·g | `changes/3_autoresearch/work/union/SCOPE_AMENDMENT.md#L17` | either-model admission rule |
| R4 | +217/−6 | `changes/2_deployable_peak/wp0_overlay/CP1.md#L17` | overlay patch size, 9 files |
| R4 | 26,499 | `changes/2_deployable_peak/wp0_overlay/CP1.md#L14` | exact train/serve parity |
| R4 | byte-identical | `changes/2_deployable_peak/wp0_overlay/CP1.md#L13` | defaults reproduce the frozen artifact's model files |
| R4 | numba | `changes/2_deployable_peak/wp2_deployed/src/q2lib/q2anneal.py#L1` | solver implementation |
| R4 | ±1% | `changes/SCOPE_v2.md#L31` | same budget for everyone |
| R4 | 42.455 | `changes/0_reproduce/RESULTS.md#L17` | bit-exact RejectX |
| R4 | 48.961 | `changes/0_reproduce/RESULTS.md#L18` | bit-exact CoinFlip |
| R4 | 0.6 | `changes/0_reproduce/RESULTS.md#L3` | Baleen within 0.6 points |
| R4 | 28.11 | `changes/0_reproduce/RESULTS.md#L9` | notebook averages 28.11 / 31.95 / 34.63 |
| R5 | 35.6 MB/s | `changes/0_reproduce/RESULTS.md#L5` | budget |
| R5 | 366.475 | `changes/0_reproduce/RESULTS.md#L5` | cache (366 GB) |
| R5 | 0.1% | `changes/0_reproduce/RESULTS.md#L5` | sample size |
| R5 | ≥3 retrains | `changes/SCOPE_v2.md#L37` | retrains |
| R5 | 13.69 | `changes/6_final/result/recompute_final_out.txt#L4` | −13.7% per sample, 39 samples |
| R5 | 37/39 | `changes/6_final/result/recompute_final_out.txt#L4` | samples won |
| R5 | 30/30 | `changes/6_final/result/recompute_final_out.txt#L11` | Regions 5–7 |
| R5 | 16.2 | `changes/6_final/result/recompute_final_out.txt#L11` | Regions 5–7 reduction |
| R5 | 37.46 | `changes/6_final/result/recompute_final_out.txt#L7` | Fig. 3 Region4 OPT |
| R5 | 35.54 | `changes/6_final/result/recompute_final_out.txt#L7` | Fig. 3 Region4 ours |
| R5 | 5.4 | `changes/6_final/result/recompute_final_out.txt#L7` | Fig. 3 Region4 −5.4% |
| R5 | 7/9 | `changes/6_final/result/recompute_final_out.txt#L7` | Fig. 3 Region4 wins |
| R5 | 28.74 | `changes/6_final/result/recompute_final_out.txt#L8` | Fig. 3 Region5 OPT |
| R5 | 24.60 | `changes/6_final/result/recompute_final_out.txt#L8` | Fig. 3 Region5 ours |
| R5 | 14.6 | `changes/6_final/result/recompute_final_out.txt#L8` | Fig. 3 Region5 |
| R5 | 33.27 | `changes/6_final/result/recompute_final_out.txt#L9` | Fig. 3 Region6 OPT |
| R5 | 27.71 | `changes/6_final/result/recompute_final_out.txt#L9` | Fig. 3 Region6 ours |
| R5 | 16.6 | `changes/6_final/result/recompute_final_out.txt#L9` | Fig. 3 Region6 |
| R5 | 32.98 | `changes/6_final/result/recompute_final_out.txt#L10` | Fig. 3 Region7 OPT |
| R5 | 27.21 | `changes/6_final/result/recompute_final_out.txt#L10` | Fig. 3 Region7 ours |
| R5 | 17.3 | `changes/6_final/result/recompute_final_out.txt#L10` | Fig. 3 Region7 |
| R5 | 13.15 | `changes/6_final/result/recompute_final_out.txt#L3` | CP-SAT 13.2% |
| R5 | 13.03 | `changes/6_final/result/recompute_final_out.txt#L2` | LP 13.0% |
| R5 | 6/6 | `changes/2_deployable_peak/wp5_ising/RESULTS_test.md#L12` | 3-second budget: Ising ≤ best classical on 6/6 |
| R5 | 214 MB | `changes/2_deployable_peak/wp5_ising/RESULTS_dev.md#L28-L29` | matrix-free SB |
| R5 | 126k | `changes/2_deployable_peak/wp5_ising/RESULTS_dev.md#L29` | variables |
| R5 | 165 MB | `changes/2_deployable_peak/wp5_ising/RESULTS_dev.md#L31` | parallel tempering |
| R5 | ~70k | `changes/2_deployable_peak/wp5_ising/RESULTS_dev.md#L31` | dense implementation out of memory |
| R5 | 123-GB | `changes/2_deployable_peak/wp5_ising/RESULTS_dev.md#L31` | machine |
| R5 | 38.50 | `changes/6_final/result/recompute_final_v2_out.txt#L2` | Fig. 4 dev Baleen |
| R5 | 37.20 | `changes/6_final/result/recompute_final_v2_out.txt#L2` | Fig. 4 dev Ising labels |
| R5 | -3.4% | `changes/6_final/result/recompute_final_v2_out.txt#L2` | dev change |
| R5 | 6/8 | `changes/6_final/result/recompute_final_v2_out.txt#L2` | dev wins |
| R5 | 39.79 | `changes/6_final/result/recompute_final_v2_out.txt#L8` | Fig. 4 test Baleen |
| R5 | 38.73 | `changes/6_final/result/recompute_final_v2_out.txt#L8` | Fig. 4 test Ising labels |
| R5 | -2.7% | `changes/6_final/result/recompute_final_v2_out.txt#L8` | test change |
| R5 | 3/3 | `changes/6_final/result/recompute_final_v2_out.txt#L8` | test wins |
| R5 | 35.36 | `changes/6_final/result/recompute_final_v2_out.txt#L11` | Table 2 PeakBaleen dev |
| R5 | 36.78 | `changes/6_final/result/recompute_final_v2_out.txt#L11` | Table 2 Baleen dev |
| R5 | 36.77 | `changes/6_final/result/recompute_final_v2_out.txt#L11` | Table 2 Baleen + load dev |
| R5 | -3.9% | `changes/6_final/result/recompute_final_v2_out.txt#L11` | dev change |
| R5 | 36.13 | `changes/6_final/result/recompute_final_v2_out.txt#L12` | Table 2 CP-SAT labels dev |
| R5 | 50.72 | `changes/6_final/result/recompute_final_v2_out.txt#L15` | Table 2 Baleen Region4 |
| R5 | 56.71 | `changes/6_final/result/recompute_final_v2_out.txt#L15` | Table 2 Baleen + load Region4 |
| R5 | 43.17 | `changes/6_final/result/recompute_final_v2_out.txt#L15` | Table 2 PeakBaleen Region4 |
| R5 | 44.37 | `changes/6_final/result/recompute_final_v2_out.txt#L15` | Table 2 CP-SAT labels Region4 |
| R5 | wins 4/5 | `changes/6_final/result/recompute_final_v2_out.txt#L15` | Region4 wins |
| R5 | -3.2 | `changes/6_final/result/recompute_final_v2_out.txt#L16` | Region5 load-aware admission |
| R5 | 'wins': 5 | `changes/6_final/result/recompute_final_v2_out.txt#L16` | 5 of 6 |
| R5 | -4.7 | `changes/6_final/result/recompute_final_v2_out.txt#L16` | with load feature |
| R5 | 'wins': 6 | `changes/6_final/result/recompute_final_v2_out.txt#L16` | 6 of 6 |
| R5 | YES | `changes/2_deployable_peak/wp9_region5/RESULTS_test.md#L11` | pre-registered test passed |
| R6 | 39.07 | `changes/2_deployable_peak/wp3_test/RESULTS_test.md#L26` | Region7 s0.5 Baleen (39.1) |
| R6 | 52.30 | `changes/2_deployable_peak/wp3_test/RESULTS_test.md#L26` | Region7 s0.5 model on Ising labels (52.3) |
| R6 | +8.74 | `changes/6_final/result/recompute_final_out.txt#L46` | Region5 s0.5 (+8.7) |
| R6 | +13.23 | `changes/6_final/result/recompute_final_out.txt#L40` | Region7 s0.5 (Fig. 5 +13.2) |
| R6 | 0.48 | `changes/6_final/result/recompute_final_out.txt#L50` | 48% big-offset reads in the peak window |
| R6 | 0.09 | `changes/6_final/result/recompute_final_out.txt#L52` | model caches 9% |
| R6 | 0.57 | `changes/6_final/result/recompute_final_out.txt#L50` | Baleen caches 57% |
| R6 | -3.9% | `changes/6_final/result/recompute_final_v2_out.txt#L11` | online about 4% (PeakBaleen dev) |
| R6 | -3.4% | `changes/6_final/result/recompute_final_v2_out.txt#L2` | online about 4% (model on Ising labels, dev) |
| R5 | 39.92 | `changes/6_final/result/recompute_final_out.txt#L60` | Table 3 Region5_s0.1, Baleen |
| R5 | 39.32 | `changes/6_final/result/recompute_final_out.txt#L60` | Table 3 Region5_s0.1, + load-aware admission |
| R5 | 39.55 | `changes/6_final/result/recompute_final_out.txt#L60` | Table 3 Region5_s0.1, + load feature + load-aware admission |
| R5 | 33.92 | `changes/6_final/result/recompute_final_out.txt#L61` | Table 3 Region5_s0.2, Baleen |
| R5 | 34.16 | `changes/6_final/result/recompute_final_out.txt#L61` | Table 3 Region5_s0.2, + load-aware admission |
| R5 | 33.51 | `changes/6_final/result/recompute_final_out.txt#L61` | Table 3 Region5_s0.2, + load feature + load-aware admission |
| R5 | 37.72 | `changes/6_final/result/recompute_final_out.txt#L62` | Table 3 Region5_s0.3, Baleen |
| R5 | 37.47 | `changes/6_final/result/recompute_final_out.txt#L62` | Table 3 Region5_s0.3, + load-aware admission |
| R5 | 37.28 | `changes/6_final/result/recompute_final_out.txt#L62` | Table 3 Region5_s0.3, + load feature + load-aware admission |
| R5 | 26.39 | `changes/6_final/result/recompute_final_out.txt#L63` | Table 3 Region5_s0.4, Baleen |
| R5 | 26.02 | `changes/6_final/result/recompute_final_out.txt#L63` | Table 3 Region5_s0.4, + load-aware admission |
| R5 | 25.95 | `changes/6_final/result/recompute_final_out.txt#L63` | Table 3 Region5_s0.4, + load feature + load-aware admission |
| R5 | 42.72 | `changes/6_final/result/recompute_final_out.txt#L64` | Table 3 Region5_s0.5, Baleen |
| R5 | 37.96 | `changes/6_final/result/recompute_final_out.txt#L64` | Table 3 Region5_s0.5, + load-aware admission |
| R5 | 35.07 | `changes/6_final/result/recompute_final_out.txt#L64` | Table 3 Region5_s0.5, + load feature + load-aware admission |
| R5 | 36.38 | `changes/6_final/result/recompute_final_out.txt#L65` | Table 3 Region5_s0.6, Baleen |
| R5 | 35.19 | `changes/6_final/result/recompute_final_out.txt#L65` | Table 3 Region5_s0.6, + load-aware admission |
| R5 | 35.51 | `changes/6_final/result/recompute_final_out.txt#L65` | Table 3 Region5_s0.6, + load feature + load-aware admission |
| R5 | 34.48 | `changes/6_final/result/recompute_final_out.txt#L22` | Table 3 mean, + load feature + load-aware admission |
| R5 | 35.02 | `changes/6_final/result/recompute_final_out.txt#L21` | Table 3 mean, + load-aware admission |
| R5 | 201910 | `changes/2_deployable_peak/wp10_schedule/RESULTS_test.md#L3` | Table 1 years: Region1–3 traces are from 2019 (paper row "2019–23") |
| R5 | 202110 | `changes/2_deployable_peak/wp1_offline/RESULTS.md#L19` | Table 1: Region4 trace from 2021 |
| R5 | 20230325 | `changes/2_deployable_peak/wp1_offline/RESULTS.md#L19` | Table 1: Region5–7 traces from 2023 |
