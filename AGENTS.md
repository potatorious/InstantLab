# InstantLab — Agent instructions

These instructions apply to the entire repository. Read this file before changing experiments.

## Purpose
A small, public laboratory for independent, browser-runnable creative coding experiments. Curiosity and repeatable observation matter more than first-try perfection.

## Workflow
1. **Inspect** the relevant experiment and existing conventions before editing.
2. **Plan** a small, reversible change; explain major design decisions in plain language.
3. **Build** without modifying unrelated experiments.
4. **Check** syntax and references, then test in a real browser when available.
5. **Observe** the actual result, including screenshots, console errors and user feedback.
6. **Fix** reproducible problems rather than guessing; keep track of remaining uncertainties.
7. **Record** verified results, failures, and follow-up work in `docs/experiment-log.md`.

## Isolation
- Place each experiment under `experiments/NNN-short-name/`.
- Keep each experiment independently runnable and avoid cross-experiment imports.
- Do not depend on potatospark, Torch, Infinity Castle, or another local project.
- External dependencies, if used, must be documented and justified.
- Do not silently change an existing experiment's controls or appearance.

## Honesty and testing
- A passing syntax check is **not** proof that a WebGL scene renders.
- Never describe a feature as browser-tested unless it was actually run and observed.
- Record the browser/environment and known limitations when possible.
- Keep a working prototype accessible; prefer small iterations over speculative rewrites.

## Versioning
- Use Git history for revisions rather than folders named v2, final, final2, etc.
- Prefer clear English commit messages (e.g., `Fix missing UI event target`).
- Avoid committing secrets, tokens, machine-specific paths, or generated dependencies.
- For major experiments, include a README with goal, controls, launch instructions and caveats.

## Communication
- Explain changes in approachable Korean when working with the project owner.
- Assume the owner is learning development with VS Code; include the **why** and **how**.
- Don't invent performance measurements or claim compatibility without evidence.
