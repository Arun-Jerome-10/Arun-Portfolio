// Timeline focus anchors: names of `focus-*` empty objects in the glb, ordered to match résumé entries (Resume.tsx).
// This is the single source of truth for "résumé entry count / camera stops" — both Scene.tsx and Resume.tsx read from here.
// When adding or removing résumé entries, only update this list + Resume.tsx entries; everything else (node count M, frame ranges) is derived automatically by Scene.tsx.
//
// Camera animation (CameraAction inside glb) frame convention:
//   Frame 0          → Hero camera (hero anchor: `focus-start` or `focus-0`, both names accepted)
//   Frame 50·k       → k-th timeline node (k = 1…M, corresponding to FOCUS_POINTS[k-1])
//   Last frame       → Works section camera (`focus-works`; if absent, reuses the last timeline node)
// That is, nodes are spaced FRAMES_PER_NODE frames apart; the span from the last node to the final frame is the "Works" segment,
// with length = total camera animation frames − 50·M, which can be any length (the current me.glb uses a 100-frame entrance + horizontal pan).
//
// Both naming styles are supported: the repo's glb uses descriptive slugs (or numbered names), while intro3d's one-click export uses uniform numbering
// `focus-0` (hero) + `focus-1…M` (timeline) — in that case, set the array below to ['focus-1','focus-2',…].
// ⚠️ Must match the timeline focus empty object names in the glb 1-to-1, and the count must equal Resume.tsx entries.
// Hero anchor focus-0 (or legacy focus-start) + works anchor focus-works are detected automatically by Scene.tsx and are not listed here.
// Currently configured for the uniformly named 5-node glb (focus-1…5). When changing entry count, update both this list and Resume.tsx entries.
export const FOCUS_POINTS = ['focus-1', 'focus-2', 'focus-3', 'focus-4', 'focus-5'] as const

// Number of frames allocated per timeline node in the camera animation (node k lands at frame k·FRAMES_PER_NODE).
export const FRAMES_PER_NODE = 50
