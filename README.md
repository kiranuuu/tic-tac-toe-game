# Minimax Lab
An interactive implementation of adversarial search: play Tic Tac Toe against an optimal opponent and examine its search decisions rather than just receiving a move.

## Features
- Human versus AI and local two-player gameplay.
- Full minimax and alpha-beta pruning selectable at runtime.
- Transparent per-move outcome, node counts and pruning cutoffs.
- Responsive interface with keyboard-accessible board controls.
- Deterministic tests including traversal of all possible human move sequences against the selected AI strategy.

## Run
Open `index.html` in a browser, or serve locally with `python -m http.server 8000`. No dependencies, accounts or API keys.

```bash
node --test engine.test.cjs
```

## Method
The search explores legal moves until a win, draw or loss. The current player maximizes score and the opponent minimizes it. Terminal values reward faster wins and delay forced losses. Alpha-beta bounds prune branches that cannot improve the ancestor choice; root candidates are scored with a fresh full window for exact comparison. Worst-case time is O(b^d) and stack space O(d), where b is available moves and d is remaining ply depth.

This small project demonstrates algorithm correctness and interpretability on a solved game. It is not a machine-learning model. For larger games, heuristic evaluation, transposition tables and depth limits would be useful.

## Files
`engine.js` — pure game/search logic. `app.js` — interaction. `engine.test.cjs` — deterministic tests. `index.html` and `style.css` — UI.
