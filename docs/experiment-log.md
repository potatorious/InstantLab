# Experiment log

## 001 — Astral Archive

**Theme:** A quiet, endlessly repeating library between stars.

**Technology:** Browser WebGL, GLSL, JavaScript; no external 3D library.

**Observed locally (2026-12-18):**
- First prototype rendered but the camera repeatedly passed through a large central octahedron.
- Version 2 initially displayed a black scene. Browser console reported `Cannot read properties of null (reading 'addEventListener')`.
- After correcting the missing UI event target, the scene rendered and animated in the user's browser. The corridor, columns, floating crystals, and interface were visible.

**Next:** Test the uploaded copy directly from `experiments/001-astral-archive/`. Performance and long-running stability remain unverified.

## Template for future experiments

- **Goal:**
- **Tools / technologies:**
- **What worked:**
- **What failed:**
- **How it was fixed:**
- **Next iteration:**

## 002 — The Last Garden (2026-12-18)

**Goal:** A self-contained floating garden with a procedural tree, plants, fireflies, orbiting camera, and a day/night cycle.

**Technology:** Three.js ES module from jsDelivr; procedural meshes in JavaScript.

**Current status:** First source version uploaded. Browser rendering has **not** been verified. Requires internet for the Three.js CDN.

**Next:** Test via Go Live, inspect the scene and browser console, then iterate based on observed behavior and performance.

**Visual iteration (2026-12-18):** Refined cliff silhouette with uneven terrain and hanging stones; added trailing vines, drifting petals, brighter stars and subtle atmospheric halo. Source updated; browser verification of these changes is pending.

**Tree-detail iteration (2026-12-18):** Replaced the nine large canopy blobs with tapered trunk segments, branching limbs and 1,700 instanced individual leaves. Leaves sway gently. Existing garden controls retained. Uploaded to GitHub; browser appearance and performance remain unverified.

**Glow and foliage refinement (2026-12-18):** Screenshot revealed a hard-edged rectangular glow caused by a sprite without a soft alpha texture. Replaced it with a generated radial-gradient CanvasTexture; reduced leaf size, brightened leaf variation, and added subtle emissive fill for night lighting. Changes pushed; browser validation pending.

**Terrain iteration (2026-12-18):** Replaced the flat grass disk with a radial indexed terrain mesh (24 rings × 78 segments), using a shared height function for the tree, grass, flowers and mushrooms. Lowered the underlying cliff slightly. GitHub source updated; browser appearance and edge intersections remain unverified. Next: inspect terrain and cliff seam from multiple angles.

**Cliff seam revision (2026-12-18):** Based on user day/night screenshots, replaced the separate cylinder cliff with a tapered radial cliff mesh whose top ring follows the exact terrain perimeter and height. Goal: eliminate the thick detached grass-plate silhouette while retaining low-poly character. Code committed; actual browser appearance, normals and performance still need visual verification from multiple angles.

**Garden UI alignment (2026-12-18):** Matched the experiment chrome to the InstantLab homepage's Consolas/Cascadia Mono font, charcoal background, muted green accents, thin borders and terminal-style labels. Moved time, wind, autoplay, orbit, reset and fullscreen controls into a toggleable panel; added Escape/close interactions and narrow-screen sizing. WebGL scene logic unchanged. Source updated; browser and mobile interaction testing still pending.

**Tree-root and branch-motion refinement (2026-12-18):** Replaced straight, star-like exposed roots with four-segment curved roots that follow terrain height and taper below the soil at their tips. Added individual weight and layered slow oscillation to outer-branch motion while retaining the existing leaf animation and wind control. Source committed; visual appearance and runtime remain unverified in a browser.

**Garden moon rim lighting (2026-12-18):** Added a dim blue directional backlight aimed at the tree, strongest at night and almost absent by day. Existing point moonlight and night atmosphere retained. Source-only change; browser appearance, leaf highlights and lighting balance still require screenshot review.

**Garden leaf variation (2026-12-18):** Added deterministic per-leaf width, length, and resting tilt to the existing 1,700 instanced leaves, keeping the same mesh count and animation controls. Intended to vary canopy silhouette without extra draw calls. Browser appearance and frame rate remain unverified.

**Garden grass variation (2026-12-18):** Repositioned the shared triangular grass-blade geometry so blades originate at ground level; introduced independent width/height variation and stronger resting tilt, preserving existing wind animation and 320-blade loop. Flower patches remain as previously implemented. Visual output and performance not yet browser-verified.

**Garden storytelling detail — bench (2026-12-18):** Added a small unoccupied, weathered wooden bench near the tree, assembled from simple low-poly plank and leg meshes. Its height follows the local terrain and it has a subtle tilt. No new dependencies or controls. Browser appearance, terrain contact and composition remain to be checked visually.

**Garden paired foliage experiment (2026-12-18):** Kept the existing trunk, branches, 1,700 instanced leaves and wind animation, but distributed leaves in 850 paired sprays around twig tips. Pairs share a center, offset laterally, and lean outward to reduce upright fruit-like silhouettes. Source updated; canopy appearance and animation remain unverified in browser. Compare day/night screenshots and revert via Git history if it becomes too regular.

**Garden firefly gatherings (2026-12-18):** Retained 35 fireflies and their original independent orbits. Twelve fireflies now form four trios that occasionally converge toward gently moving group centers, orbit briefly, and disperse through a smooth sinusoidal blend. No new dependencies or controls. Browser motion and visual composition remain unverified; review nighttime movement for excessive synchronization.

**Garden stepping-stone path (2026-12-18):** Added nine low-poly, irregular, slightly tilted stepping stones along a gently curving approach to the wooden bench. Each stone follows the procedural terrain and sits partly embedded; four muted stone materials keep the trail subdued. Existing tree, bench, lights and animation unchanged. Browser rendering, placement relative to the island edge and path readability remain to be visually verified.

**Garden golden hour (2026-12-18):** Introduced a brief warm sunset phase centered around time slider 0.735. A smooth localized envelope warms the directional sunlight and sky/fog, slightly boosts exposure, and adds a tiny flutter to fireflies. Existing daytime/nighttime settings and controls remain unchanged outside the transition. Source-only verification; check visually for overbright sky, sudden color shifts, and firefly movement near sunset.

**Golden hour lighting follow-up (2026-12-18):** User screenshot showed lavender sky but dim teal foliage/ground. Increased the warm directional sunlight contribution during the sunset envelope and raised its elevation only during golden hour, aiming to light the tree, bench and stepping stones while retaining the existing lavender backdrop. Needs browser screenshot review; no rendered verification yet.

**Golden hour amber fill (2026-12-18):** Added a warm directional fill light aimed at the tree and island, scaled by the existing sunset envelope so it fades completely outside golden hour. Designed to improve foliage, grass, bench and stepping-stone warmth without changing the lavender sky. Not yet visually tested; compare screenshots at ~74% time and during full day/night.

**Garden stream experiment (2026-12-18):** Carved a shallow, winding channel through the left side of the procedural terrain, away from the central tree, bench and stepping-stone path. Increased terrain tessellation for the channel; added a translucent, gently rippling water ribbon, and excluded grass blades from the cut. Existing day/night lighting and controls preserved. Not browser-render verified; check channel visibility, grass overlap, water depth and terrain seams in screenshots.

**Creek bank pebbles (2026-12-18):** Added 34 small, deterministic low-poly pebbles on both sides of the stream, with varied subdued stone colors, flattened profiles, and partial burial following the carved terrain. Kept water and existing scenery unchanged. Pending visual browser review for pebble density, intersections, and visibility.

**Astral Archive shafts and dust (2026-12-18):** Added a conservative shader-only effect: three ray samples per pixel estimate soft vertical blue-cyan light shafts beside the corridor and rare, slowly drifting dust flecks. Samples stop at the first raymarched surface and reuse existing glow and animation time; no new textures, dependencies, or UI controls. This is an approximation rather than physically correct volumetric lighting. Browser rendering, shader compilation and GPU cost have not been independently measured; review the live scene, especially light leaking and mobile performance.

**Astral Archive crystal downlight follow-up (2026-12-19):** Based on screenshot feedback that prior shafts were barely visible, narrowed the existing three-sample beam mask around each suspended crystal and limited its vertical extent from lantern height toward the floor. Raised cyan scattering and dust tint moderately while retaining the dark corridor, shader structure and controls. Not yet verified in a rendered browser; compare visibility and artifacts around the crystals.

**Astral Archive cone downlights (2026-12-19):** Changed the crystal shaft mask from fixed-width columns to soft cone profiles that widen toward the floor. Retained the existing three samples, light colors, dust, and controls. Shader source updated; no live WebGL rendering or GPU profiling performed. Inspect for visible cone shape, aliasing and light bleeding through geometry.

**Astral Archive drifting star motes (2026-12-19):** Reworked the existing sparse dust term into tiny, slowly rising 3D cell-local motes near crystal light cones. A high hash threshold keeps particles rare, with gentle twinkle and cyan-white coloring; retained the same three ray samples and previous cone lighting. Added hash and distance calculations per sample, so GPU impact remains unmeasured. Shader compilation and actual particle visibility have not yet been checked in a browser; inspect at high quality and during camera movement.

**Astral Archive visibility fix (2026-12-19):** User screenshot showed floor glow but no discernible cone beams or star motes (quality set to economy). Diagnosed insufficient sampling (only three depth samples per pixel) and a very rare, very small dust mask. Increased depth samples from 3 to 8, broadened the cone slightly, and made dust flecks larger/brighter with a less restrictive hash threshold. This raises fragment shader cost; browser WebGL rendering and FPS remain unverified, so check visual visibility and performance at both quality settings before further tuning.

**Astral Archive cone sampling isolation (2026-12-19):** In response to floor-only glow, changed only the shaft sampling: each pixel now checks the closest approach of its viewing ray to the actual repeating crystal column axes (x ±2.15, z 1+10n), with soft widening cones, surface-distance occlusion, and an approximate traversal-thickness factor. Left star-mote calculations and floor/other lighting unchanged so the cone can be assessed independently. Browser/WebGL rendering and frame-rate verification pending; review possible overbright cones and ray grazing artifacts.

**Astral Archive world-anchored star motes (2026-12-19):** Following successful screenshot confirmation of cone beams, replaced only the dust calculation. Instead of sparse depth-sampled 3D noise (which appeared as floor spots), each fragment tests its viewing ray against two deterministic 3D particle positions per crystal, drifting upward and gently twinkling. Particle visibility is clipped by the raymarched surface distance. Existing beam, floor glow, controls and architecture remain unchanged. Shader compile, appearance and FPS have not been independently browser-tested; inspect floating motes and performance on high/economy quality.

**Astral Archive engraved pillars (2026-12-23):** Added procedural face-local vertical grooves, recessed diamond-and-stem glyph shading, subtle bevel highlights and slow cyan glyph pulses on the pillar shafts. This is simulated engraving in surface color, not physical geometry; the scene distance function, existing beam/mote code and controls are unchanged. Checked source replacement boundaries and brace balance. Live shader compilation, rendered appearance and FPS remain unverified.

**Astral Archive obsidian floor (2026-12-24):** Added floor-only dark blue mineral shading, subtle grain and seams, and a blurred virtual crystal reflection using a reflected viewing ray intersecting lantern height. Applied to upward-facing floor and walkway only; no secondary raymarch or geometry changes. Existing effects and controls remain byte-for-byte unchanged outside the insertion. Checked insertion boundaries and brace balance. Reflection is approximate and does not account for occlusion by pillars; live shader compilation, visual appearance and FPS remain unverified.

**Astral Archive orbital bands (2026-12-24):** Preserved the original crystal ring and added two nested thin bands with distinct tilted axes, opposite angular velocities, and subdued blue materials. A bounding-sphere guard skips detailed band distance calculations when they cannot beat the current scene distance. Existing light shafts, star motes, engraved pillars, floor and controls remain unchanged. Checked source replacement boundaries and brace balance; live shader compilation, visual appearance and FPS are unverified. Inspect ring visibility, grazing-angle artifacts and performance in both quality modes.

**Astral Archive distant sky (2026-12-24):** Added direction-anchored procedural stars with varied brightness and subtle twinkle, plus a faint blue-violet nebula on unobstructed background rays only. Kept original surface fog, geometry, orbital bands, floor, shafts, motes and controls unchanged. No additional raymarch or external textures. Checked insertion boundary and brace balance; actual sky visibility, shader compilation and FPS remain unverified. Owner confirmed the preceding orbital bands appeared after reloading.

**Astral Archive living tablets (2026-12-24):** Added shared per-tablet vertical bobbing for frame and inscription, distinct frame material, simulated engraved borders, three procedural geometric glyph families and a descending row illumination wave with per-tablet phase. Widened inscription panel slightly for readability. Existing other effects and controls unchanged. No new objects or raymarch loops; added tablet motion evaluation and surface shading. Checked replacement boundaries and brace balance; live shader compilation, glyph legibility and FPS unverified. Owner confirmed preceding sky and orbital bands visible in screenshot.

**Astral Archive monumental gateways (2026-12-24):** Added a stone semicircular arch with jambs, footings and imposts every 60 world units, centered halfway between existing 10-unit bays. The central opening is 4.46 units wide at jambs and the arch top is 3.22, below the ceiling. Added a separate material with simulated joints, engraved bands and subtle cyan glyphs. A depth bound skips detailed gateway distances when possible; no extra raymarch loops. Existing scene features and controls unchanged outside the two insertions. Checked source replacement boundaries and brace balance; live shader compilation, rendered appearance and FPS remain unverified. Owner screenshot confirmed preceding tablet detail visible.

**Astral Archive mote continuity fix (2026-12-24):** Owner reported abrupt particle jumps. Replaced camera-relative loop-index seed with world-cell seed, added continuous sinusoidal lateral drift, fully invisible lifetime reset intervals, and near-camera/distant-window fades. Preserved particle count, loop bounds and all other effects. Verified same world-cell seed across adjacent camera cells, source isolation and brace balance. Live shader compilation, motion continuity and FPS remain unverified; added minor arithmetic/trigonometric cost.

**2026-12-24 — Astral Archive developer capture:** Added opt-in `?debug=1` panel, single PNG and six-frame contact sheet at nominal 500 ms intervals, with actual timestamps and settings. Copies canvas immediately after draw; shader unchanged. JavaScript syntax parsed successfully before commit `d3ef6cd0`. Browser rendering and PNG output not yet verified; user test pending. No shared module or automatic upload yet.

**2026-12-24 — Developer capture presets and performance:** User supplied successful six-frame contact sheet (1363×838 source, actual span 2.53s). Added 100/500/2000 ms interval presets and separate five-second requestAnimationFrame pacing benchmark (average FPS, mean/max interval; not GPU timing). Cancels benchmark when tab hidden; no concurrent capture. JS syntax and unchanged fragment shader verified. New browser behavior pending user test. Commit `1b4f6e97`.

**2026-12-24 — GPU timer benchmark:** User screenshot confirmed prior pacing benchmark 60.0 FPS, mean 16.7 ms, max 16.8 ms. Added optional WebGL1 EXT_disjoint_timer_query benchmark around drawArrays, asynchronous polling with eight outstanding queries maximum, five-second sampling and bounded drain, unsupported/disjoint/hidden-tab handling. No simultaneous capture or pacing benchmark. JS syntax and unchanged fragment shader verified; actual GPU extension availability and results pending browser test. Commit `f4eca0b5`.

**2026-12-24 — Clipboard export:** User GPU screenshot confirmed avg 6.46 ms, max 16.64 ms, 301 samples. Added Screenshot & Copy and Sequence & Copy using a promise-backed PNG ClipboardItem initiated by click, manual Copy Image fallback and retained Save PNG. Copy Diagnostics exports current settings/resolution and separately labeled last benchmark results. Hidden-tab capture cancellation added. JS syntax and unchanged fragment shader verified; clipboard permissions and actual paste pending user test. Commit `ccc1278c`.

**2026-12-24 — Console and GPU graph:** User supplied six-frame PNG and copied diagnostics (60.0 FPS, max interval 17.0 ms; GPU avg 6.27 ms, max 6.46 ms, n=301), confirming clipboard delivery. Added debug-only collapsible monitor before WebGL initialization, last 50 log entries, warnings/errors/rejections/context loss and copy; GPU graph plots actual query submission time and results, refreshes at most every 250 ms, reports p95 and count above 16.67 ms, clears invalid runs. Diagnostics include logs and GPU statistics. JS syntax checked and shader unchanged; browser behavior pending user test. Commit `8edbe853`.

**2026-12-24 — DevKit shortcut:** Ctrl+Shift+L toggles both developer panels without changing the URL or resetting the scene. Normal visits lazily initialize panels, console hooks and GPU extension on first open; bounded explicit startup logs retained. `?debug=1` opens immediately. Closing hides panels but retains state and lets active measurements finish. JS syntax checked, shader unchanged; browser shortcut conflicts and actual operation pending user test. Shared module and 002 integration deferred. Commit `4bd4e853`.

**2026-12-24 — Dock console:** User confirmed shortcut and capture, GPU avg 6.44 ms, p95 6.50 ms, 0/301 above 16.67 ms, 60 FPS. Moved collapsible console into right developer panel, with bounded width and scrolling, retained standalone top-right fallback on WebGL initialization failure. Error count reflects retained logs. Syntax checked, shader unchanged; visual layout pending browser confirmation. Commit `530b840d`.

**2026-12-24 — Scene and device inspector:** Added collapsible scene state (elapsed, travel, camera origin derived from shader, mouse, cell, pause, settings) and device info (WebGL renderer/vendor with masked fallback, API, GLSL, timer support, browser UA, DPR, viewport and render dimensions). Refresh at most 4 Hz only when visible and expanded, suspended during capture and benchmarks; device identifiers queried on demand and cached locally. Copy Diagnostics includes both current states; no network transmission added. JS syntax checked, shader unchanged; browser verification pending. Frame pacing graph and snapshot restore deferred. Commit `7f58cecf`.

**2026-12-24 — Frame pacing graph:** User confirmed scene/device diagnostics and screenshot layout; DPR 0.9 explained by 90% browser zoom. Added collapsed pacing graph reusing existing plot helper, recording actual rAF intervals during Performance (5s), plotting after measurement to avoid graph overhead, reporting p50/p95/p99 and counts above 25/50 ms in diagnostics. Hidden-tab cancellation discards incomplete data. 16.67 ms is a 60 FPS reference, not a universal refresh target. Existing scrollbar/layout retained per user. JS syntax checked, shader unchanged; browser test pending. Commit `85aeea8b`.

**2026-12-24 — Scene snapshot:** User confirmed pacing diagnostics (60 FPS, p95 16.80 ms, p99 16.90 ms, 0/300 above 25 ms). Added collapsed snapshot section with in-memory save, restore, JSON copy/import, resume. Versioned experiment-specific schema validates finite ranges and slider steps before applying; restores time, travel, mouse and settings, freezes animation and pointer view until resume/reset. Resolution recorded but not forced. No persistence or network transfer; copy JSON before reload. JS syntax checked, shader unchanged; actual restore and image comparison pending browser test. Commit `907630b0`.

**2026-12-24 — Diagnostics export and layout:** User confirmed snapshot save/copy; restoration still unverified. Added JSON download with current scene/device, valid completed raw pacing/GPU samples, measurement-start scene/resolution/time, summaries, saved snapshot and logs. Grouped Capture (open), Performance and Diagnostics (collapsed), kept Snapshot separate; thinner scrollbar and border-box panel. Export local only, blocked during active tests. Syntax checked and shader unchanged; browser verification pending. Shared module and 002 integration deferred to preserve independent experiments until layout/export verified. Commit `7074bfda`.

**2026-12-24 — Compact status:** Moved visual status into Diagnostics summary, right aligned with short colored labels and full message tooltip. Retained visually hidden live status element. Syntax checked, shader unchanged; browser layout pending. Commit `809e6bb9`.

**2026-12-24 — Compact header:** User screenshot confirmed inline Ready status. Moved shortcut to right of developer heading, removed redundant toggle label, retained tooltip and narrow-width wrapping. Syntax checked, shader unchanged; browser layout pending. Commit `200ce1c8`.

**2026-12-24 — Shared DevKit first extraction:** User confirmed JSON export and requested retaining file export. Added `shared/devkit.js` with renderer-independent section/group/graph/status helpers and integrated 001 via relative script path; no cross-experiment imports or external dependency. Scene-specific capture, timing and snapshot orchestration remain inline. Syntax checked both scripts, shader unchanged. Browser regression and 002 integration pending; not full modularization. Commits `cbdc68fb`, `2196f6d3`.

**2026-12-24 — Experiment 003: The Event Horizon.** Created a monochrome procedural ASCII black hole with Canvas 2D, cached glyph atlas, rotating disk filaments, artistic lensing arcs and stars. Added controls, README and laboratory index entry. No external dependencies; existing experiments unchanged. JavaScript syntax checked; browser visuals and performance not yet observed. Shared DevKit integration deferred until baseline validation. Commits `d6d0e050`, `4735739b`, `1efb436c`.

**2026-12-24 — 003 background lensing:** User screenshot confirmed initial ASCII scene renders and user liked it. Added cached radial displacement of background stars and faint tangential arcs near the lens; central shadow masking and disk unchanged. Artistic approximation, not relativistic ray tracing. Syntax checked; new visual result pending. User requested common DevKit baseline across experiments; integration remains follow-up. Commit `26c70492`.

**2026-12-24 — 003 differential rotation and inflow:** User screenshot confirmed previous scene renders. Added Kepler-inspired radial angular speed, inward-moving spiral phase and 36 sparse fading matter parcels. Removed rotation phase wrap to avoid discontinuity with radius-dependent speed. Artistic approximation, not GRMHD; disk silhouette retained. Syntax checked; motion and performance require browser observation. Commit `81eb41eb`.

**2026-12-24 — 003 blank canvas regression:** User screenshot showed blank canvas after differential rotation update. Found undefined `c` in render loop, restored cell binding. Syntax and two simulated animation frames with mocked Canvas passed (14011 drawImage calls total); actual browser confirmation pending. Commit `27a90136`.

**2026-12-24 — 003 plasma turbulence:** User screenshot confirmed blank canvas fix. Added continuous multiscale angular distortion and transient luminous knots to disk emissivity, preserving shadow, lensing, stars and controls. Procedural artistic approximation, not physical plasma simulation. Syntax and 12 mocked animation frames passed with finite draw coordinates (83719 draw calls); browser visual and performance validation pending. Commit `9fc8dc72`.

**2026-12-24 — 003 shared DevKit baseline:** Extended shared module with attach API, screenshot/contact sheet clipboard and PNG fallback, 5-second rAF pacing graph, console monitoring, scene/device inspection on expansion, diagnostics copy and JSON export. Connected 003 after render; 001 existing helper API preserved, 002 unchanged. No GPU timing or snapshot restore for Canvas 2D baseline. Both scripts syntax checked; browser UI, clipboard and timing not yet tested. Commits `cb19b69d`, `29522682`.

**2026-12-24 — 003 inclination:** User supplied two screenshots and 5s pacing summary (59.8 FPS, p95 16.90 ms, one >25 ms, no recorded errors), confirming diagnostics copy and measurement. Added inclination-dependent artistic lens arc shape/strength and Doppler contrast, plus optional 80-second automatic inclination cycle, manual override and reset. Syntax and mocked rendering/control test passed (113202 draw calls); actual browser visuals, full cycle and performance pending. Commit `62e4668f`.

**2026-12-24 — 003 natural color:** User approved inclination update and requested monochrome plus natural color instead of arbitrary themes. Added cached eight-row glyph palette, radial disk/parcel colors, warm-white lens emission and deterministic star colors shared by lensed arcs. Default/reset monochrome; diagnostics include color mode. Visible-light-inspired artistic approximation, not spectral simulation. Syntax and mock toggle/reset/atlas bounds tests passed (27914 draw calls, 13958 colored); actual color appearance and performance pending. Commit `046beee5`.

**2026-12-24 — Responsive controls:** User screenshot confirmed natural color rendering and showed 003 footer wrapping; user also reported 002 mobile control wrapping. 003 now uses a single horizontally scrollable control row with narrow-screen hint hidden; 002 keeps button labels intact, hides footer subtitle on mobile and constrains panel action grid. CSS-only layout changes plus accessible scroll region in 003; browser/mobile verification pending. Commits `8143e236`, `5c317bf3`.

**2026-12-24 — 003 Phase II Doppler color:** User supplied single and six-frame capture confirming image output. Added approximate special-relativistic frequency ratio to disk and parcel palette selection, with illustrative radial orbital speed and inclination projection; existing brightness, lens colors and monochrome unchanged. Syntax, nine radius/inclination comparisons and 12 mocked frames passed (83724 draws). Browser color/performance pending. Commit `b6810b65`.

**2026-12-24 — 003 Phase II stellar lensing:** Replaced single radial star displacement with point-mass thin-lens primary/secondary images, magnification-inspired brightness and capped tangential arcs. Einstein radius .96 and shadow mask .72 are illustrative; not strong-field ray tracing. Cached on grid resize, unchanged disk and controls. Syntax and 14 mock frames including natural color and narrow viewport resize passed (94713 draws); real browser appearance/performance pending. Commit `32f26886`.

**2026-12-24 — Capture UI:** Grouped Copy Again and Save PNG side by side under Last Capture, hidden until a successful PNG encoding. Shared attach API only; legacy 001 UI unchanged. Syntax checked; browser interaction pending. Commit `7781fca9`.

**2026-12-24 — 003 Phase II plasma flare:** User screenshot confirmed stellar lens appearance. Added deterministic orbiting hot spots, one per 18 scene-second cycle with 3–7s onset and 4–7s duration, smooth envelope, radial spreading and Doppler-weighted emission. Diagnostics include active flare state. Syntax and 420 mock frames plus reset passed (120 active, 300 inactive, 754444 draws including reset). Artistic approximation; actual browser visuals and performance pending. Commit `da8db1dd`.

**2026-12-24 — 003 Phase II dynamic celestial sphere:** Replaced grid-seeded background with 1800 deterministic distant directions, perspective projection rotated with inclination and existing paired thin-lens mapping. Reuses buffers and caches unchanged inclination; automatic view updates projection each rendered frame. Syntax and mocked manual angle change/return, auto view and mobile resize passed (184614 draw calls). Discrete glyph snapping and illustrative lens/focal parameters remain; real browser appearance and performance pending. Commit `cdc7bf7f`.

**2026-12-24 — 003 Phase II physical consistency:** Extracted shared material emission function for direct disk and approximate upper/lower lens arcs, including turbulence, Doppler palette and flare contribution. Arc geometry responds across full inclination range. Flare radius drifts inward based on current inflow setting and event age; changing setting mid-event can shift radius. Lens samples a representative radius 1.48, not full ray tracing, so not all flares appear equally in arcs. Photon ring and parcels unchanged. Syntax and 421 mock frames across three inclinations, color toggle and reset passed (1026578 draws). Actual browser appearance and performance pending. Commit `ac58633a`.
