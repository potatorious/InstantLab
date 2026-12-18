# 002 — The Last Garden

A tiny floating garden in space. A procedural low-poly tree, grass, mushrooms, flowers and drifting fireflies animate while the sky shifts from night to day.

## Run

Open `index.html` using VS Code **Go Live**, or run `python -m http.server 5500` from the repository root and open `http://localhost:5500/experiments/002-the-last-garden/`.

**Requires an internet connection:** Three.js is loaded as an ES module from jsDelivr CDN. No assets or scripts are imported from other experiments or potatospark.

## Controls

- Drag: orbit camera
- Mouse wheel: zoom
- **시간**: change time of day; moving the slider stops automatic time
- **바람**: wind intensity
- **자동 시간**: pause/resume day-night cycle
- **자동 회전**: pause/resume camera orbit
- **초기화**: restore defaults
- **전체 화면**: fullscreen

## Implementation

Three.js scene generated entirely in JavaScript, using simple meshes and seeded pseudo-random placement. No Blender files, images, or models. Reduced-motion and performance tuning are potential follow-ups.

## Verification status

Source uploaded on 2026-12-18. **Not yet tested in a real browser.** Please inspect the browser console and actual visuals before treating this as a stable release. In particular, GPU load, visual composition and long-running stability are unknown.

## Visual iteration

The second pass adds uneven island edges, extra hanging rocks, vines, drifting petals, more visible stars and a subtle background halo. These changes are **not yet browser-verified**.

## Tree-detail iteration

The tree now uses curved-looking segmented trunk geometry, branching twigs, and 1,700 individually positioned leaves rendered with `THREE.InstancedMesh` (rather than 1,700 separate draw calls). Leaf movement updates instance transforms each frame. This revision still needs a real-browser visual and performance check.

## Glow and foliage refinement

The background glow now uses a procedurally generated transparent radial-gradient texture rather than an untextured square sprite. Leaf size, color variation and night fill light were adjusted. Browser appearance and performance still require verification.

## Sculpted terrain iteration

The garden surface is now a generated radial triangle mesh with gently varying hills and dips. Grass, flowers, mushrooms and the tree are positioned using the same terrain height function, so they follow the ground instead of a flat plane. The lower cliff remains a separate mesh and may require seam adjustments after browser testing.
