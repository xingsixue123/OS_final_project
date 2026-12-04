"""Figures 2-5 of the final report. Data: changes/6_final/result/numbers.json and numbers_v2.json (the deck's numbers).
Figure 1 is the proposal's schematic (documents/proposal_docx_compose/figures/fig2_minmax.png); the algorithm images come
from changes/6_final/algorithm_v2."""
import json
import os

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Circle, FancyArrowPatch, FancyBboxPatch

HERE = os.path.dirname(os.path.abspath(__file__))
RES = os.path.join(HERE, "..", "..", "..", "6_final", "result")
N = json.load(open(os.path.join(RES, "numbers.json")))
V = json.load(open(os.path.join(RES, "numbers_v2.json")))
BLUE, RED, DARK, GREY = "#2f5d8a", "#b4462f", "#333333", "#8a8a8a"
OURS, BASE, INK, MUTED, GRID = "#b4501a", "#a7aebb", "#333333", "#6b7588", "#e3e6ea"
plt.rcParams.update({"font.family": "DejaVu Sans", "font.size": 8})


def clean(ax):
    for s in ("top", "right", "left"):
        ax.spines[s].set_visible(False)
    ax.spines["bottom"].set_color(MUTED)
    ax.yaxis.grid(True, color=GRID, lw=0.7, zorder=0)
    ax.set_axisbelow(True)
    ax.tick_params(axis="y", labelsize=7, colors=MUTED, length=0)
    ax.tick_params(axis="x", length=0, colors=INK)


# ---------- Figure 2: design ----------
fig, ax = plt.subplots(figsize=(6.5, 3.05), dpi=300)
ax.set_xlim(0, 102); ax.set_ylim(0, 48); ax.axis("off")


def box(x, y, w, h, text, kind="kept", tag=None, fs=6.7):
    fc, ec, lw, tc, weight = {"kept": ("white", DARK, 1.0, DARK, "normal"), "new": ("#eef3f9", BLUE, 1.6, BLUE, "bold"),
                              "core": ("#fdeeea", RED, 1.6, RED, "bold")}[kind]
    ax.add_patch(FancyBboxPatch((x, y), w, h, boxstyle="round,pad=0.35,rounding_size=1.1", fc=fc, ec=ec, lw=lw))
    ax.text(x + w / 2, y + h / 2, text, ha="center", va="center", fontsize=fs, weight=weight, color=tc, linespacing=1.45)
    if tag:
        ax.add_patch(Circle((x + w - 0.3, y + h + 0.1), 1.45, fc=ec, ec="white", lw=0.8, zorder=5))
        ax.text(x + w - 0.3, y + h + 0.05, tag, ha="center", va="center", fontsize=6.4, weight="bold", color="white", zorder=6)


def arrow(x1, y1, x2, y2, color=DARK, lw=1.0):
    ax.add_patch(FancyArrowPatch((x1, y1), (x2, y2), arrowstyle="-|>", mutation_scale=8, lw=lw, color=color,
                                 shrinkA=2, shrinkB=2))


W, GAP, H = 16.6, 4.0, 10.5
xs = [i * (W + GAP) + 0.4 for i in range(5)]
Y1, Y2 = 30.0, 9.0
ax.text(xs[0], Y1 + H + 3.0, "OFFLINE  (on the training day)", fontsize=7.4, weight="bold", color=DARK)
for i, (t, k, tag) in enumerate([("Day-1 trace", "kept", None), ("Episodes\nBaleen's model", "kept", None),
                                 ("Min–max energy\nover all windows", "core", "1"), ("Ising solver\nparallel tempering", "core", "1"),
                                 ("Peak model\nGBM on Ising labels\n+ load", "new", "2")]):
    box(xs[i], Y1, W, H, t, k, tag)
    if i:
        arrow(xs[i - 1] + W, Y1 + H / 2, xs[i], Y1 + H / 2)
ax.text(xs[0], Y2 + H + 3.0, "ONLINE  (every request)", fontsize=7.4, weight="bold", color=DARK)
for i, (t, k, tag) in enumerate([("Request\nat time t", "kept", None), ("Load meter\npast 10 min only", "new", None),
                                 ("Adaptive bar\nlower when busy", "new", "3"), ("Admit?\neither model\nclears its bar", "new", "3")]):
    box(xs[i], Y2, W, H, t, k, tag)
for i in range(3):
    arrow(xs[i] + W, Y2 + H / 2, xs[i + 1], Y2 + H / 2)
box(xs[4], Y2 + H / 2 + 0.6, W, H / 2 - 0.6, "Peak model", "new", fs=6.5)
box(xs[4], Y2, W, H / 2 - 0.6, "Baleen's model", "kept", fs=6.5)
arrow(xs[4], Y2 + H / 2, xs[3] + W, Y2 + H / 2)
arrow(xs[4] + W / 2, Y1 - 0.2, xs[4] + W / 2, Y2 + H + 0.2, color=BLUE, lw=1.3)
ax.text(xs[4] + W / 2 - 1.2, (Y1 + Y2 + H) / 2 + 0.9, "trained peak model", fontsize=6.8, color=BLUE, style="italic",
        ha="right", va="center")
ax.text(0.4, 2.0, "1  Ising labels      2  peak model      3  load-aware admission      white boxes: unchanged from Baleen",
        fontsize=6.9, color=DARK)
fig.tight_layout(pad=0.2)
fig.savefig(os.path.join(HERE, "fig2_design.png"), dpi=300, bbox_inches="tight", facecolor="white")
plt.close(fig)

# ---------- Figure 3: offline, per region ----------
regs = N["offline"]["regions"]
fig, ax = plt.subplots(figsize=(6.5, 2.5), dpi=300)
w = 0.36
for i, r in enumerate(regs):
    for j, (v, c, lab) in enumerate(((r["opt"], BASE, "Baleen's OPT"), (r["ours"], OURS, "Our plan (Ising solver)"))):
        x = i + (j - 0.5) * (w + 0.03)
        ax.bar(x, v, w, color=c, label=lab if i == 0 else None, zorder=3)
        ax.text(x, v + 0.6, f"{v:.1f}", ha="center", va="bottom", fontsize=7, color=INK)
ax.set_xticks(range(len(regs)))
ax.set_xticklabels([f"{r['region']}\n−{r['reduction']}%, {r['wins']}/{r['n']} won" for r in regs], fontsize=7.4)
ax.set_ylim(0, 44)
ax.set_ylabel("Peak disk load P100 (%)", fontsize=7.4, color=INK)
clean(ax)
ax.legend(loc="upper right", frameon=False, fontsize=7.2, ncol=2, handlelength=1.0)
fig.tight_layout(pad=0.3)
fig.savefig(os.path.join(HERE, "fig3_offline.png"), dpi=300, bbox_inches="tight", facecolor="white")
plt.close(fig)

# ---------- Figure 4: online, model on Ising labels ----------
dv, t6 = V["dev_x1"]["dev"]["all"], V["dev_x1"]["test6"]
fig, ax = plt.subplots(figsize=(4.2, 2.4), dpi=300)
for i, (lab, b, o, extra) in enumerate((("Dev set", dv["baleen"], dv["ising"], f"{dv['pct']:+.1f}%, {dv['wins']}/{dv['n']} won"),
                                        ("Test set", t6["baleen"], t6["ising"], f"{t6['pct']:+.1f}%, {t6['wins']}/{t6['n']} won"))):
    for j, (v, c, name) in enumerate(((b, BASE, "Baleen"), (o, OURS, "Model on Ising labels"))):
        x = i + (j - 0.5) * (w + 0.03)
        ax.bar(x, v, w, color=c, label=name if i == 0 else None, zorder=3)
        ax.text(x, v + 0.6, f"{v:.1f}", ha="center", va="bottom", fontsize=7, color=INK)
ax.set_xticks([0, 1])
ax.set_xticklabels([f"Dev set\n{dv['pct']:+.1f}%, {dv['wins']}/{dv['n']} won".replace("-", "−"),
                    f"Test set\n{t6['pct']:+.1f}%, {t6['wins']}/{t6['n']} won".replace("-", "−")], fontsize=7.4)
ax.set_ylim(0, 50)
ax.set_ylabel("Peak disk load P100 (%)", fontsize=7.4, color=INK)
clean(ax)
ax.legend(loc="upper center", frameon=False, fontsize=7.2, ncol=2, handlelength=1.0, bbox_to_anchor=(0.5, 1.12))
fig.tight_layout(pad=0.3)
fig.savefig(os.path.join(HERE, "fig4_online.png"), dpi=300, bbox_inches="tight", facecolor="white")
plt.close(fig)

# ---------- Figure 5: limitation, per test sample ----------
order = [x for pre in ("Region6_", "Region7_", "Region5_") for x in N["samples"] if x["inst"].startswith(pre)]
xs, x = [], 0.0
for i in range(len(order)):
    xs.append(x)
    x += 1.0 + (0.6 if i in (2, 5) else 0.0)
fig, ax = plt.subplots(figsize=(6.5, 2.5), dpi=300)
for xi, smp in zip(xs, order):
    v = smp["d_full"]
    c = OURS if v >= 8 else BASE
    ax.bar(xi, v, 0.62, color=c, zorder=3)
    if v >= 8:
        ax.text(xi, v + 0.3, f"+{v:.1f}", ha="center", va="bottom", fontsize=7, color=OURS, weight="bold")
ax.axhline(0, color=INK, lw=0.8, zorder=4)
ax.set_xticks(xs)
ax.set_xticklabels([s["inst"].split("_")[1] for s in order], fontsize=7, color=MUTED)
for name, a, b in (("Region6", 0, 2), ("Region7", 3, 5), ("Region5", 6, 11)):
    ax.text((xs[a] + xs[b]) / 2, -0.13, name, transform=ax.get_xaxis_transform(), ha="center", va="top", fontsize=7.4,
            color=INK, weight="bold")
ax.set_ylim(-3.5, 15)
ax.set_yticks([-3, 0, 3, 6, 9, 12, 15])
ax.set_yticklabels(["−3", "0", "+3", "+6", "+9", "+12", "+15"])
ax.set_ylabel("Change in P100 vs Baleen\n(points; higher is worse)", fontsize=7.2, color=INK)
clean(ax)
fig.tight_layout(pad=0.3)
fig.savefig(os.path.join(HERE, "fig5_limitation.png"), dpi=300, bbox_inches="tight", facecolor="white")
plt.close(fig)
print("ok")
