import { useEffect, useRef, useState } from 'react'
import { useProgress } from '@react-three/drei'

// Fullscreen loading mask: reads Three.js LoadingManager progress (useProgress),
// fades out and unmounts once models/textures finish loading (progress reaches 100), ensuring scene is ready on entry.
// Purely visual UI: rotating ring filled by actual progress, no text.
// Uses CSS transitions + setTimeout for fade-out/unmount (rAF-independent, reliable even in background tabs).
export default function LoadingScreen() {
  const { progress } = useProgress()
  // reached: whether progress has hit 100% (one-way false->true to avoid jitter from batched loading)
  const [reached, setReached] = useState(false)
  const [hiding, setHiding] = useState(false) // Fade-out started
  const [removed, setRemoved] = useState(false) // Unmounted completely
  // Track peak progress so the ring never shrinks when new assets register in batches
  const peak = useRef(0)
  peak.current = Math.max(peak.current, Math.min(Math.max(progress, 0), 100))

  useEffect(() => {
    if (progress >= 100) setReached(true)
  }, [progress])

  // After reaching 100%: pause briefly -> fade out -> unmount (one-shot, unaffected by later progress updates)
  useEffect(() => {
    if (!reached) return
    const t1 = setTimeout(() => setHiding(true), 400)
    const t2 = setTimeout(() => setRemoved(true), 1100)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [reached])

  if (removed) return null

  const R = 34
  const C = 2 * Math.PI * R
  const offset = C * (1 - peak.current / 100)

  return (
    <div className={`loading-screen${hiding ? ' is-hidden' : ''}`} aria-hidden="true">
      <div className="loading-ring">
        <svg viewBox="0 0 80 80">
          <circle className="lr-track" cx="40" cy="40" r={R} />
          <circle
            className="lr-arc"
            cx="40"
            cy="40"
            r={R}
            style={{ strokeDasharray: C, strokeDashoffset: offset }}
          />
        </svg>
      </div>
    </div>
  )
}
