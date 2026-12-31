# Minimax Lab
An interactive implementation of adversarial search: play Tic Tac Toe against an optimal opponent and examine its search decisions rather than just receiving a move.

## Features
- Human versus AI and local two-player gameplay.
- Three selectable exact-search strategies: exhaustive minimax, alpha-beta pruning and symmetry-cached minimax.
- Compare search calls, cutoffs, cache hits and unique canonical states.
- Transparent per-move outcome, node counts and pruning cutoffs.
- Responsive interface with keyboard-accessible board controls.
- Deterministic tests including traversal of all possible human move sequences against the selected AI strategy.

## Run
Open `index.html` in a browser, or serve locally with `python -m http.server 8000`. No dependencies, accounts or API keys.

```bash
node --test engine.test.cjs symmetry.test.cjs
```

## Method
The search explores legal moves until a win, draw or loss. The current player maximizes score and the opponent minimizes it. Terminal values reward faster wins and delay forced losses. Alpha-beta bounds prune branches that cannot improve the ancestor choice; root candidates are scored with a fresh full window for exact comparison. Worst-case time is O(b^d) and stack space O(d), where b is available moves and d is remaining ply depth.

This small project demonstrates algorithm correctness and interpretability on a solved game. It is not a machine-learning model. A third strategy uses the eight rotations/reflections of the board as a canonical cache key. Each equivalent position reuses an exact minimax score; this avoids caching alpha-beta bounds as exact values. The cache is scoped to one analysis call. For much larger games, heuristic evaluation and depth limits are needed.

## Opening position: measured search work

| Exact strategy | Search calls | Cache hits | Canonical states stored |
|---|---:|---:|---:|
| Exhaustive minimax | 549,945 | — | — |
| Alpha-beta | 16,553 | — | — |
| Symmetry-cached minimax | 2,270 | 1,506 | 764 |

The numbers come from deterministic execution of the included engines on an empty board with X to move, not elapsed-time measurements. All three strategies return identical root move values. The regression suite enumerates all 5,478 reachable boards (4,520 nonterminal) and compares each symmetry-cached move score with alpha-beta.

## Files
`engine.js` — pure game/search logic. `symmetry-engine.js` — exact canonical-state caching. `app.js` — interaction. `engine.test.cjs` and `symmetry.test.cjs` — deterministic tests. `index.html` and `style.css` — UI.
