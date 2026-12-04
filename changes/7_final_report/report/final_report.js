// Final report generator (docx-js). Helpers and styling are those of changes/5_midterm/report/report.js.
// Rebuild: see changes/7_final_report/README.md
const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, ImageRun,
  Table, TableRow, TableCell, WidthType, ShadingType, LevelFormat, convertInchesToTwip,
} = require("docx");

const FONT = "Calibri";
const BODY = 21;      // half-points -> 10.5pt
const DARK = "1a1a1a";
const GOOD = "1f5faf", BAD = "b4501a";

const run = (r, size) => new TextRun({
  text: r.t, font: FONT, size: r.size || size || BODY, bold: r.b, italics: r.i,
  subScript: r.sub, superScript: r.sup, color: r.c || DARK,
});
const runs = (x, size) => (typeof x === "string" ? [{ t: x }] : x).map(r => run(r, size));

const p = (x, o = {}) => new Paragraph({
  alignment: o.align || AlignmentType.JUSTIFIED,
  spacing: { before: o.before, after: o.after === undefined ? 120 : o.after, line: 276 },
  keepNext: o.keepNext,
  children: runs(x),
});
const h1 = (text) => new Paragraph({
  heading: HeadingLevel.HEADING_1, spacing: { before: 280, after: 140 }, keepNext: true,
  children: [new TextRun({ text, font: FONT, size: 26, bold: true, color: "1f3864" })],
});
const h2 = (text) => new Paragraph({
  heading: HeadingLevel.HEADING_2, spacing: { before: 200, after: 110 }, keepNext: true,
  children: [new TextRun({ text, font: FONT, size: 23, bold: true, color: "2f5d8a" })],
});
const bullet = (x) => new Paragraph({
  numbering: { reference: "bullets", level: 0 },
  spacing: { after: 70, line: 276 }, alignment: AlignmentType.JUSTIFIED,
  children: runs(x),
});
const meq = (tokens) => new Paragraph({
  alignment: AlignmentType.CENTER, spacing: { before: 100, after: 130 },
  children: tokens.map(k => new TextRun({
    text: k.t, font: "Cambria", size: 22, italics: k.i, subScript: k.sub, superScript: k.sup, color: DARK,
  })),
});
const fig = (file, ratio, widthIn, caption) => ([
  new Paragraph({
    alignment: AlignmentType.CENTER, spacing: { before: 160, after: 60 }, keepNext: true,
    children: [new ImageRun({
      type: "png", data: fs.readFileSync(file),
      transformation: { width: Math.round(widthIn * 96), height: Math.round(widthIn * 96 / ratio) },
    })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER, spacing: { after: 200 },
    children: [new TextRun({ text: caption, font: FONT, size: 18, italics: true, color: "404040" })],
  }),
]);
const tableCaption = (text) => new Paragraph({
  alignment: AlignmentType.CENTER, spacing: { before: 160, after: 80 }, keepNext: true,
  children: [new TextRun({ text, font: FONT, size: 18, italics: true, color: "404040" })],
});
const tableNote = (text) => new Paragraph({
  alignment: AlignmentType.JUSTIFIED, spacing: { before: 70, after: 170, line: 252 },
  children: [new TextRun({ text, font: FONT, size: 17, color: "404040" })],
});

// cell text: string, or {t, b, c, align}
const cell = (x, w, { head = false, shade, align, keepNext } = {}) => {
  const c = typeof x === "string" ? { t: x } : x;
  return new TableCell({
    width: { size: w, type: WidthType.DXA },
    shading: head ? { type: ShadingType.CLEAR, fill: "dce6f1" } : (shade ? { type: ShadingType.CLEAR, fill: shade } : undefined),
    margins: { top: 50, bottom: 50, left: 90, right: 90 },
    children: [new Paragraph({
      alignment: c.align || align || AlignmentType.LEFT, spacing: { after: 0, line: 252 }, keepNext,
      children: [new TextRun({ text: c.t, font: FONT, size: 19, bold: head || c.b, color: c.c || DARK })],
    })],
  });
};
// rows: arrays of cells; aligns: per-column alignment; shadeRows: row index -> fill
const table = (widths, aligns, rows, shadeRows = {}) => new Table({
  columnWidths: widths,
  width: { size: widths.reduce((a, b) => a + b, 0), type: WidthType.DXA },
  rows: rows.map((r, i) => new TableRow({
    tableHeader: i === 0, cantSplit: true,
    children: r.map((c, j) => cell(c, widths[j], { head: i === 0, shade: shadeRows[i], align: aligns[j], keepNext: i < rows.length - 1 })),
  })),
});
const L = AlignmentType.LEFT, R = AlignmentType.RIGHT;
const delta = (t) => ({ t, b: true, c: t.startsWith("−") ? GOOD : BAD });
const title = (t, o = {}) => new Paragraph({
  alignment: AlignmentType.CENTER, spacing: { after: o.after === undefined ? 80 : o.after },
  children: [new TextRun({ text: t, font: FONT, size: o.size || BODY, bold: o.bold, italics: o.italics, color: DARK })],
});

const N = JSON.parse(fs.readFileSync("../../6_final/result/numbers.json"));
const V = JSON.parse(fs.readFileSync("../../6_final/result/numbers_v2.json"));
const I = (t) => ({ t, i: true });
const Sb = (t) => ({ t, sub: true, i: true });
const Sp = (t) => ({ t, sup: true });
const Rm = (t) => ({ t });

// ---------------- tables ----------------
const baselineTable = table([1700, 950, 1200, 1100, 1100, 1100, 1600], [L, L, L, R, R, R, R], [
  ["Trace", "Year", "Samples", "CoinFlip", "RejectX", "Baleen", "Baleen’s OPT"],
  ["Paper, Fig. 9", "2019–23", "avg of 7", "34.63", "31.95", "28.11", "—"],
  ["Region7", "2023", "s0", "48.96", "42.46", "40.10", "34.52"],
  ["Region6", "2023", "s0", "43.45", "42.32", "43.25", "35.56"],
  ["Region6 + 7", "2023", "s0.4–0.6", "48.64", "40.73", "39.27", "33.62"],
  ["Region5", "2023", "s0.1–0.6", "44.47", "39.35", "36.17", "30.10"],
  ["Region4", "2021", "s0.2–0.6", "68.84", "65.84", "50.72", "38.13"],
], { 1: "eef3fa" });

const u = V.dev_union, r4 = V.region4, r5 = V.region5;
const pct = (v) => `${v > 0 ? "+" : "−"}${Math.abs(v).toFixed(1)}%`;
const peakTable = table([4400, 2480, 2480], [L, R, R], [
  ["Configuration", "Development (10 samples)", "Region4 (unseen)"],
  ["Baleen", u.baleen.toFixed(2), r4.baleen.toFixed(2)],
  ["Baleen + load feature", u.load.toFixed(2), r4.load.toFixed(2)],
  ["PeakBaleen with CP-SAT labels", u.cpsat.toFixed(2), r4.cpsat.toFixed(2)],
  [{ t: "PeakBaleen (Ising labels)", b: true, c: BAD }, { t: `${u.peak.toFixed(2)}  ${pct(u.pct_baleen)}`, b: true, c: BAD },
   { t: `${r4.peak.toFixed(2)}  ${pct(r4.pct_baleen)}`, b: true, c: BAD }],
], { 4: "fbece2" });

const r5rows = N.region5.rows;
const region5Table = table([2600, 2000, 2380, 2380], [L, R, R, R], [
  ["Sample", "Baleen", "+ load-aware admission", "+ load feature + load-aware admission"],
  ...r5rows.map(r => [r.inst.replace("_", " "), r.A.toFixed(2), r.Aa.toFixed(2), r.Ba.toFixed(2)]),
  [{ t: "Mean", b: true }, { t: N.ablation.Region5.baleen.toFixed(2), b: true },
   { t: `${N.ablation.Region5.bar.p100.toFixed(2)}  ${pct(N.ablation.Region5.bar.pct)}`, b: true, c: GOOD },
   { t: `${N.ablation.Region5.load_bar.p100.toFixed(2)}  ${pct(N.ablation.Region5.load_bar.pct)}`, b: true, c: GOOD }],
], { 7: "eef3fa" });

const off = N.offline, sv = off.solvers, x1 = V.dev_x1;

// ---------------- document ----------------
const doc = new Document({
  creator: "Ching-Hao Chiu, Jie Fu, Sixue Xing",
  title: "PeakBaleen: Final Report",
  numbering: {
    config: [{
      reference: "bullets",
      levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 360, hanging: 200 } } } }],
    }],
  },
  sections: [{
    properties: {
      page: { size: { width: 12240, height: 15840 },
        margin: { top: convertInchesToTwip(1), bottom: convertInchesToTwip(1), left: convertInchesToTwip(1), right: convertInchesToTwip(1) } },
    },
    children: [
      title("2026 Fall — Graduate Operating Systems", { bold: true, size: 22, after: 40 }),
      title("Final Report (Improvement Paper)", { size: 21, after: 260 }),
      title("PeakBaleen: Peak-Aware Flash-Cache Admission", { bold: true, size: 32, after: 40 }),
      title("via Ising-Machine Episode Selection", { bold: true, size: 32, after: 120 }),
      title("An improvement on Baleen: ML Admission & Prefetching for Flash Caches (USENIX FAST '24)", { italics: true, size: 20, after: 260 }),
      title("Prepared by", { bold: true, after: 40 }),
      title("Ching-Hao Chiu   ·   Jie Fu   ·   Sixue Xing", { after: 40 }),
      title("University of Notre Dame, Notre Dame", { after: 240 }),

      p([{ t: "Abstract. ", b: true }, { t: "Flash caches in front of hard disks decide which blocks deserve a flash write. How many disks a cluster needs is set by its busiest ten minutes, yet Baleen (FAST ’24), the state of the art, chooses what to cache by its total saving and never asks when that saving happens. We present PeakBaleen, which formulates admission as a min–max problem over every ten-minute window, writes it as an Ising problem, and solves it with an Ising solver. The solution trains a peak model that runs next to Baleen’s own model, with a load-aware admission bar. On Meta’s production storage traces, replayed in Baleen’s simulator at the same flash-write budget, our plan lowers the offline peak by 13.7% against Baleen’s own optimum and wins in every region. Online, PeakBaleen beats Baleen on all ten development samples and lowers the peak by 14.9% on a cluster it never saw." }]),

      // ---------- 1 ----------
      h1("1.  Introduction"),
      p("Bulk storage still runs on hard disks, and a flash cache in front of them absorbs reads. Flash wears out as it is written, so the flash write rate is capped, and on every miss an admission policy decides whether a block deserves a write. How many disks a cluster needs is set by its busiest ten minutes: Peak DT, the disk-head time in the busiest 10-minute window, is what the disks are provisioned for [1]."),
      p("Baleen [1] is the state of the art for this decision. It replays a day of requests in hindsight, scores each episode (one stay of a block in the cache) by the disk time it saves per byte of flash written, and admits the best episodes until the write budget runs out. This offline optimum, OPT, is what Baleen’s gradient-boosted model learns to imitate online. The ranking maximizes the total saving, so it lowers the average disk load, but it never asks when a saving happens. The Baleen authors leave optimizing for the peak to future work [1, §3.1]."),
      p("PeakBaleen spends the same flash writes where the peak is. It chooses what to cache by minimizing the busiest window over all ten-minute windows at once, writes this choice as an Ising problem, and solves it with an Ising solver. The solution becomes the training labels of a peak model, which runs next to Baleen’s own model: a request enters flash if either model clears its bar, and the bar drops when the disks are busy. No solver runs at request time. Our contributions are:"),
      bullet([{ t: "A min–max formulation ", b: true }, { t: "of flash admission over all ten-minute windows, written as an Ising energy and solved by parallel tempering. Offline, it lowers the peak by 13.7% against Baleen’s own optimum and wins in every region (§5.1)." }]),
      bullet([{ t: "PeakBaleen, ", b: true }, { t: "which deploys this plan through an Ising-trained peak model next to Baleen’s model, with load-aware admission. It beats Baleen on all ten development samples and lowers the peak by 14.9% on a cluster it never saw (§5.3)." }]),
      bullet([{ t: "An implementation ", b: true }, { t: "as an opt-in overlay on Baleen’s own simulator, with a load signal computed identically in training and serving (§4)." }]),

      // ---------- 2 ----------
      h1("2.  Background and Motivation"),
      h2("2.1  How Baleen decides what to cache"),
      p("Baleen measures the cost of a miss as disk-head time (DT): the seek plus transfer time it costs the hard disks [1]. Offline, it groups the accesses a block receives during one cache residency into an episode and scores each episode by the DT it saves divided by the flash it writes. OPT admits episodes in that order until the flash-write budget is used. A LightGBM model [6] is trained to imitate OPT’s decisions, and online a request is admitted if the model’s score exceeds a threshold θ, tuned so that the flash write rate meets the budget (Algorithm 1 in §3)."),
      h2("2.2  Why the average is not enough"),
      p("Ranking by total saving treats a saving at 3 a.m. the same as a saving in the busiest ten minutes, but only the latter reduces the disks a cluster must buy. Figure 1 shows the difference on a toy profile: the same flash writes, spent to flatten the busiest window, give a lower maximum. Earlier attempts admitted only during high load [1, §5.6] or reweighted episodes for one fixed peak period [3]; with a fixed period, the peak simply moves to another window [3]. PeakBaleen therefore optimizes all windows at once."),
      ...fig("figures/fig1_average_vs_peak.png", 1966 / 820, 6.0, "Figure 1. Same flash writes, lower maximum: average-optimal selection (left) versus min–max selection (right). Schematic."),

      // ---------- 3 ----------
      h1("3.  Design"),
      h2("3.1  Planning for the peak"),
      p([{ t: "For a training day, let " }, I("x"), Sb("e"), { t: " ∈ {0, 1} decide whether episode " }, I("e"), { t: " is admitted, " }, I("s"), Sb("e"), { t: " its flash writes, " }, I("C"), Sb("w"), { t: " the load of window " }, I("w"), { t: " with no cache, and " }, I("d"), Sb("e,w"), { t: " the disk time that admitting " }, I("e"), { t: " saves in window " }, I("w"), { t: ". The load left in each window, and the problem we solve, are:" }]),
      meq([I("L"), Sb("w"), Rm("(x)  =  "), I("C"), Sb("w"), Rm("  −  Σ"), Sb("e"), Rm(" "), I("d"), Sb("e,w"), Rm(" "), I("x"), Sb("e"),
           Rm("          minimize  max"), Sb("w"), Rm(" "), I("L"), Sb("w"), Rm("(x)   subject to   Σ"), Sb("e"), Rm(" "), I("s"), Sb("e"), Rm(" "), I("x"), Sb("e"), Rm("  ≤  "), I("B")]),
      p([{ t: "The budget " }, I("B"), { t: " is the same flash-write budget Baleen uses; only the objective changes, from the total saving to the busiest window. Because every window is in the objective, lowering the tallest window cannot simply promote the next one." }]),
      h2("3.2  Solving it with an Ising solver"),
      p("Each decision is a binary spin, so the problem maps onto an Ising energy [5]. We replace the maximum by a smooth maximum (log-sum-exp) and the budget by a quadratic penalty:"),
      meq([I("E"), Rm("(x)  =  LSE"), Sb("γ"), Rm("( "), I("L"), Rm("(x) )  +  "), I("P"), Rm(" ( Σ"), Sb("e"), Rm(" "), I("s"), Sb("e"), Rm(" "), I("x"), Sb("e"), Rm("  −  "), I("B"), Rm(" )"), Sp("2")]),
      p([{ t: "We minimize " }, I("E"), { t: " with parallel tempering [4]: 16 replicas at different temperatures explore the energy and exchange states, starting from a rounded LP solution. Episodes interact only through the windows they share and through the budget, so the energy stays sparse and the solver scales to large instances (§5.1)." }]),
      h2("3.3  PeakBaleen online"),
      p("Online, nothing can see the future, and no solver runs at request time. PeakBaleen keeps Baleen’s pipeline and adds three components (Figure 2):"),
      bullet([{ t: "Ising labels. ", b: true }, { t: "The min–max solution marks which episodes to cache so that the busiest windows stay low." }]),
      bullet([{ t: "A peak model. ", b: true }, { t: "A gradient-boosted model trained on the Ising labels. Besides Baleen’s features, it sees the disk time of all read requests in the last 10, 30 and 60 minutes, computed only from the past. It runs next to Baleen’s own model, which is unchanged." }]),
      bullet([{ t: "Load-aware admission. ", b: true }, { t: "A request is admitted if either model clears its bar, and the bar follows the load ℓ of the last 10 minutes:" }]),
      meq([I("θ"), Sb("t"), Rm("  =  "), I("θ"), Rm(" · clip( ("), I("ℓ"), Sb("t"), Rm(" / 20)"), Sp("−1"), Rm(", 0.25, 4 )        admit  ⇔  "), I("f"), Sb("B"), Rm("(a)  >  "), I("θ"), Sb("t"), Rm("   or   "), I("f"), Sb("P"), Rm("(a, "), I("ℓ"), Sb("t"), Rm(")  >  "), I("κ θ"), Sb("t")]),
      p([{ t: "Here " }, I("f"), Sb("B"), { t: " is Baleen’s model, " }, I("f"), Sb("P"), { t: " the peak model, and " }, I("κ"), { t: " scales the peak model’s bar to its own training-day threshold. The base " }, I("θ"), { t: " is still tuned so that the total flash writes meet the same budget, so the bar moves writes toward busy periods instead of adding any. Baleen’s model keeps caching what it already does well, and the peak model adds what matters at the peak. Algorithm 2 lists PeakBaleen line by line next to Baleen." }]),
      ...fig("figures/fig2_design.png", 1990 / 960, 6.3, "Figure 2. PeakBaleen. Colored boxes are new; numbers mark the three components."),
      ...fig("figures/alg1.png", 1816 / 611, 5.3, "Algorithm 1. Baleen: rank episodes by disk time saved per byte, label the prefix that fits the budget, imitate it online."),
      ...fig("figures/alg2.png", 1816 / 905, 5.3, "Algorithm 2. PeakBaleen. Gray: as in Baleen; orange: the Ising core; blue: the other new steps. Lines 1–6 run offline."),

      // ---------- 4 ----------
      h1("4.  Implementation"),
      p([{ t: "An overlay on Baleen’s simulator. ", b: true }, { t: "All changes live in an opt-in overlay on a frozen copy of BCacheSim, Baleen’s own simulator. With every new option off, the overlay reproduces the original’s labels and model files byte for byte. The patch that adds the load signal and the load-aware bar touches 9 files (+217/−6 lines); the second admission model is a further opt-in flag." }]),
      p([{ t: "A load signal that cannot cheat. ", b: true }, { t: "The load signal is the GET disk time of all requests in a trailing window, counting only requests strictly before each access. It comes from the request stream, so it does not depend on what the cache admits, and training and serving call the same function: their values agree exactly on all 26,499 accesses we compared." }]),
      p([{ t: "Solvers. ", b: true }, { t: "The Ising solver is a parallel-tempering sampler written in Python with numba. CP-SAT [7] and an LP relaxation with rounding solve the same problem as classical comparisons." }]),
      p([{ t: "Same budget for everyone. ", b: true }, { t: "Every policy’s threshold is tuned in full simulation until its flash write rate is within 1% of the budget, so no gain comes from extra writes." }]),
      p([{ t: "Reproduction. ", b: true }, { t: "RejectX and CoinFlip replays match the authors’ runs exactly (Region7: 42.455 and 48.961), and Baleen matches within 0.6 points under the released metric. Running the authors’ notebook on their results file gives the paper’s averages exactly (28.11, 31.95 and 34.63 for Baleen, RejectX and CoinFlip). The paper’s Figure 9 Baleen bars for Regions 6 and 7 use an older version of the metric; we report the released metric throughout." }]),

      // ---------- 5 ----------
      h1("5.  Evaluation"),
      p([{ t: "Setup. ", b: true }, { t: "Every policy writes at most 35.6 MB/s to a 366 GB flash cache. We report P100, the disk utilization in the busiest ten minutes after the first day; lower is better. The data are Baleen’s public traces from Meta’s Tectonic storage [2]: seven clusters, named Region1–7 as in the Baleen paper. Each cluster is cut into small samples (0.1% of its blocks, with every access to them), each one a separate test case with several days of requests: day 1 trains, the later days test. We designed on development samples and evaluate on test samples and on clusters the design never saw. Each configuration is retrained at least three times, and we report the mean." }]),
      p([{ t: "Baselines. ", b: true }, { t: "Table 1 gives the baselines we ran. CoinFlip admits at random, RejectX rejects first-time items, and Baleen is the baseline to beat. The last column is Baleen’s OPT: on our test sets, Baleen online sits 14–25% above it, which is the room we target." }]),
      tableCaption("Table 1. Baselines: peak disk load P100 (%), lower is better, all at 35.6 MB/s."),
      baselineTable,

      h2("5.1  Offline: planning for the peak beats Baleen’s plan"),
      p(`We first compare the two plans made in hindsight on the same training day, both replayed in the simulator at the same budget (Figure 3). Over 39 samples of Regions 4–7, our plan lowers the peak by 13.7% per sample on average and wins 37 of them; it has the lower mean peak in every region, and on Regions 5–7 it wins all 30 samples, by 16.2%. Three things explain the gain: Baleen’s OPT only sees the average saving; our plan sees every ten-minute window at once and spends flash writes where the busiest windows are; and because all windows are solved together, lowering the tallest one cannot just promote the next.`),
      ...fig("figures/fig3_offline.png", 1993 / 790, 5.3, "Figure 3. Offline peak per region: Baleen’s OPT versus our plan, same flash-write budget."),
      p(`The Ising solver does this best among the solvers we tried. On the same 39 samples and objective, it lowers the peak by ${sv.pt.reduction.toFixed(1)}%, against ${sv.cpsat.reduction.toFixed(1)}% for CP-SAT and ${sv.lp.reduction.toFixed(1)}% for the LP relaxation. With only three seconds per problem, it matches or beats the best classical solver on all six test samples. And it scales: our matrix-free simulated-bifurcation formulation handles 126k variables in 214 MB, and parallel tempering stays within 165 MB, where a dense implementation runs out of memory beyond about 70k variables on a 123 GB machine.`),

      h2("5.2  Online: Ising labels teach the model to cache the peak"),
      p(`Online, the model decides request by request, seeing only the current request and the past load. A model trained on the Ising labels, with the load feature and the load-aware bar, lowers the peak against Baleen by ${Math.abs(x1.dev.all.pct).toFixed(1)}% on the development set (Region6 and Region7, samples s0–s0.3; ${x1.dev.all.wins} of ${x1.dev.all.n} samples) and by ${Math.abs(x1.test6.pct).toFixed(1)}% on the test set (Region6, samples s0.4–s0.6; all ${x1.test6.n} samples), as Figure 4 shows. Baleen’s model scores data by its average value, so data that matters only in the busiest windows, such as long sequential reads, rarely gets cached. The Ising labels mark exactly that data, so the model learns to cache it in the busiest windows, and the load-aware bar lets more of it in when the disks are busy. Exactly where the peak is decided, in the busy windows, we beat Baleen.`),
      ...fig("figures/fig4_online.png", 1300 / 760, 4.2, "Figure 4. Online peak: Baleen versus a model trained on Ising labels."),

      h2("5.3  PeakBaleen beats Baleen, including on an unseen cluster"),
      p(`Table 2 compares PeakBaleen with Baleen on ten development samples (Region6 and Region7 s0–s0.3, Region5 s0 and Region1 s0) and on Region4, a cluster the design never saw. PeakBaleen has the lowest peak in both: ${Math.abs(u.pct_baleen).toFixed(1)}% below Baleen on the development samples, where it wins all ${u.baleen_wins}, and ${Math.abs(r4.pct_baleen).toFixed(1)}% below Baleen on Region4, winning ${r4.wins_baleen} of ${r4.n}. Two models give the best of both: Baleen’s model keeps caching what it already does well, and the peak model adds what matters at the peak. The labels matter too: the same design with labels from CP-SAT has a higher peak in both columns.`),
      tableCaption("Table 2. PeakBaleen: mean peak disk load P100 (%), lower is better."),
      peakTable,
      p(`On Region5, whose test samples were never used in design, we ran a pre-registered test of load-aware admission, PeakBaleen’s third component: we committed the hypothesis and the pass rule before running it. It passed, lowering the peak by ${Math.abs(N.ablation.Region5.bar.pct).toFixed(1)}% and winning ${N.ablation.Region5.bar.wins} of 6 samples; with the load feature, it lowers the peak by ${Math.abs(N.ablation.Region5.load_bar.pct).toFixed(1)}% and wins all 6 (Table 3).`, { before: 160 }),
      tableCaption("Table 3. Region5 pre-registered test, per sample: P100 (%), mean of 3 retrains."),
      region5Table,

      // ---------- 6 ----------
      h1("6.  Limitations"),
      p(`Labels from one training day can break. Figure 5 shows the model trained only on Ising labels (§5.2) on each of its twelve test samples. It is better or about the same on most, but on two it collapses: on Region7 s0.5 the peak rises from 39.1 to 52.3, and on Region5 s0.5 by ${x1 ? N.samples.find(s => s.inst === "Region5_s0.5").d_full.toFixed(1) : ""} points. On those test days the busiest window was a long sequential scan, ${Math.round(100 * N.collapse["Region7_s0.5"].baleen.big)}% of its accesses on Region7 s0.5, and the training day had no scan at its peak. The labels therefore never marked scan data, the model cached only ${Math.round(100 * N.collapse["Region7_s0.5"].full.adm)}% of that window against Baleen’s ${Math.round(100 * N.collapse["Region7_s0.5"].baleen.adm)}%, and the scan went to the disks. This is why PeakBaleen keeps Baleen’s own model next to the peak model.`),
      ...fig("figures/fig5_limitation.png", 1993 / 790, 6.2, "Figure 5. Model on Ising labels: change in peak against Baleen on each test sample."),
      p("Online keeps only part of the offline gain: 13.7% offline against about 4% online, because online the model cannot see the future and has to recognize the peak data from its features. And on solution quality, the Ising solver ties the classical solvers; its edge is speed with short budgets and memory on large problems."),

      // ---------- 7 ----------
      h1("7.  Conclusion"),
      p("Disks are bought for the peak, and PeakBaleen spends the same flash writes on it. Planning for the peak works: offline, the Ising plan beats Baleen’s plan in every region, by 13.7% on average, and the Ising solver is fast and scales. PeakBaleen, Baleen’s model plus an Ising-trained peak model with load-aware admission, beats Baleen online on all ten development samples and by 14.9% on a cluster it never saw. Labels must cover the peaks to come: labels from a single training day can break when the peak changes kind, and Baleen’s model is the safety net."),
      p([{ t: "Future work. ", b: true }, { t: "We will train the Ising labels over several days, so that they cover more kinds of peak; run a final test on held-back samples; and extend the evaluation to all seven clusters." }]),

      // ---------- refs ----------
      h1("References"),
      ...[
        "[1] Wong, Daniel Lin-Kit, et al. “Baleen: ML admission & prefetching for flash caches.” 22nd USENIX Conference on File and Storage Technologies (FAST 24). 2024.",
        "[2] Pan, Satadru, et al. “Facebook’s Tectonic filesystem: Efficiency from exascale.” 19th USENIX Conference on File and Storage Technologies (FAST 21). 2021.",
        "[3] Wong, Daniel Lin-Kit. “Machine learning for flash caching in bulk storage systems.” PhD thesis, Carnegie Mellon University, CMU-CS-24-152. 2024.",
        "[4] Earl, David J., and Michael W. Deem. “Parallel tempering: Theory, applications, and new perspectives.” Physical Chemistry Chemical Physics 7.23 (2005): 3910–3916.",
        "[5] Lucas, Andrew. “Ising formulations of many NP problems.” Frontiers in Physics 2 (2014): 5.",
        "[6] Ke, Guolin, et al. “LightGBM: A highly efficient gradient boosting decision tree.” Advances in Neural Information Processing Systems 30 (2017).",
        "[7] Perron, Laurent, and Vincent Furnon. “OR-Tools.” Google. https://developers.google.com/optimization/",
      ].map(t => p(t, { after: 60, align: L })),
      p([{ t: "Code and results. ", b: true }, { t: "https://github.com/xingsixue123/OS_final_project (branch phase2-deployable-peak). Every number in this report is traced to its source file in changes/7_final_report/SOURCES.md." }], { after: 0, align: L }),
    ],
  }],
});

Packer.toBuffer(doc).then(b => {
  fs.writeFileSync("PeakBaleen_Final_Report.docx", b);
  console.log("ok");
});
