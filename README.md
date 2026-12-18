# INSTANT LAB `[ experimental playground ]`

> Small experiments. Real code. Unexpected results.

A public playground for browser graphics, creative coding, tiny utilities, and AI-assisted experiments. The goal is not perfection on the first try: **build → run → observe → fix → record**.

## Experiments

| ID | Experiment | Technology | Status |
| --- | --- | --- | --- |
| 001 | Astral Archive | WebGL / GLSL / JavaScript | Source uploaded; repository copy awaiting browser test |\n| 002 | [The Last Garden](experiments/002-the-last-garden/) | Three.js / JavaScript | First prototype; browser test pending |

Experiments live in their own folders under `experiments/` so they can be tested independently. Each experiment should have an `index.html` and a short `README.md` with run instructions.

## Working principles

- Keep experiments independent; do not import assets or scripts from potatospark, Torch, or other experiments.
- Prefer a browser-runnable prototype over a large framework when possible.
- Document what worked **and** what failed.
- Track improvements with Git commits rather than copying folders for every version.
- Never claim a browser render is verified until it has actually been tested.

## Run locally

After an experiment is added, open its `index.html` in a browser. If a browser blocks local module or asset loading, start a local server from the repository root:

```powershell
python -m http.server 4174
```

Then visit `http://localhost:4174/experiments/001-astral-archive/` (once its files are uploaded).

## Lab notebook

See [experiment log](docs/experiment-log.md) for outcomes, failures, and next steps.

---

*Built through curiosity, iteration, and a healthy amount of "ㅇㅅㅇ".*
