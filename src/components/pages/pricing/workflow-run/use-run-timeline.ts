import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import type { RefObject } from "react"
import { useReducedMotion } from "motion/react"

import { useBelowFoldEntrance } from "@/hooks/use-below-fold-entrance"

// Timing, in ms. The per-step offsets inside a step (connector draw, dot pop,
// border, chip, check) are CSS transition delays in pricing-workflow-run.css;
// MESSAGE_OFFSET matches the chip's delay so the count ticks as it appears.
const LEAD_IN = 350
const STEP_INTERVAL = 560
const MESSAGE_OFFSET = 440
const EASTER_EGG_REPLAY = 3
const EASTER_EGG_DELAY = 500
const EASTER_EGG_HOLD = 2000
// A long frame (tab in the background, a jank spike) counts as one short
// frame, so the run pauses instead of skipping ahead.
const MAX_FRAME = 64

export interface IRunSnapshot {
  /** Steps that have run, from the left. */
  resolved: number
  messages: number
  isStillOneRun: boolean
}

interface IClock {
  elapsed: number
  withEasterEgg: boolean
  isActive: boolean
}

function getRunEnd(stepCount: number) {
  return LEAD_IN + (stepCount - 1) * STEP_INTERVAL + MESSAGE_OFFSET
}

function getDuration(stepCount: number, withEasterEgg: boolean) {
  return (
    getRunEnd(stepCount) +
    (withEasterEgg ? EASTER_EGG_DELAY + EASTER_EGG_HOLD : 0)
  )
}

/** The whole run is a pure function of elapsed time. */
function getSnapshot(
  elapsed: number,
  messageSteps: boolean[],
  withEasterEgg: boolean
): IRunSnapshot {
  let resolved = 0
  let messages = 0

  messageSteps.forEach((countsAsMessage, index) => {
    const start = LEAD_IN + index * STEP_INTERVAL
    if (elapsed >= start) resolved += 1
    if (countsAsMessage && elapsed >= start + MESSAGE_OFFSET) messages += 1
  })

  const easterEggStart = getRunEnd(messageSteps.length) + EASTER_EGG_DELAY

  return {
    resolved,
    messages,
    isStillOneRun:
      withEasterEgg &&
      elapsed >= easterEggStart &&
      elapsed < easterEggStart + EASTER_EGG_HOLD,
  }
}

function isSameSnapshot(a: IRunSnapshot, b: IRunSnapshot) {
  return (
    a.resolved === b.resolved &&
    a.messages === b.messages &&
    a.isStillOneRun === b.isStillOneRun
  )
}

/**
 * Drives the run with one clock. It renders settled (every step done) on the
 * server, without JS and for reduced motion; it clears offscreen when it
 * hydrates below the fold and plays once on first view. The clock only
 * advances while the strip is on screen and the tab is visible.
 */
export function useRunTimeline(
  ref: RefObject<HTMLElement | null>,
  messageSteps: boolean[]
) {
  const prefersReducedMotion = useReducedMotion()
  const entrance = useBelowFoldEntrance(ref, { amount: 0.6 })
  const settled = useMemo(
    () => getSnapshot(Infinity, messageSteps, false),
    [messageSteps]
  )
  const [snapshot, setSnapshot] = useState(settled)
  const [isPlaying, setIsPlaying] = useState(false)

  const messageStepsRef = useRef(messageSteps)
  const clockRef = useRef<IClock>({
    elapsed: 0,
    withEasterEgg: false,
    isActive: false,
  })
  const frameRef = useRef<number | null>(null)
  const isOnScreenRef = useRef(false)
  const replaysRef = useRef(0)

  useEffect(() => {
    messageStepsRef.current = messageSteps
  }, [messageSteps])

  const stop = useCallback(() => {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
    frameRef.current = null
  }, [])

  const start = useCallback(() => {
    if (
      frameRef.current !== null ||
      !clockRef.current.isActive ||
      !isOnScreenRef.current ||
      document.hidden
    ) {
      return
    }

    let last = performance.now()

    const tick = (now: number) => {
      const clock = clockRef.current
      const steps = messageStepsRef.current

      clock.elapsed += Math.min(now - last, MAX_FRAME)
      last = now

      const next = getSnapshot(clock.elapsed, steps, clock.withEasterEgg)
      setSnapshot((current) => (isSameSnapshot(current, next) ? current : next))

      if (clock.elapsed >= getDuration(steps.length, clock.withEasterEgg)) {
        clock.isActive = false
        frameRef.current = null
        setIsPlaying(false)
        return
      }

      frameRef.current = requestAnimationFrame(tick)
    }

    frameRef.current = requestAnimationFrame(tick)
  }, [])

  const play = useCallback(
    (elapsed: number, withEasterEgg: boolean) => {
      stop()
      clockRef.current = { elapsed, withEasterEgg, isActive: true }
      setIsPlaying(true)
      start()
    },
    [start, stop]
  )

  // Pause offscreen and in background tabs; resume where it left off.
  useEffect(() => {
    const element = ref.current
    if (!element) return

    const sync = () => {
      if (isOnScreenRef.current && !document.hidden) start()
      else stop()
    }

    const observer = new IntersectionObserver(([entry]) => {
      isOnScreenRef.current = entry.isIntersecting
      sync()
    })

    observer.observe(element)
    document.addEventListener("visibilitychange", sync)

    return () => {
      observer.disconnect()
      document.removeEventListener("visibilitychange", sync)
      stop()
    }
  }, [ref, start, stop])

  // First view: clear while still below the fold, then play once.
  useEffect(() => {
    if (entrance === "hidden") {
      setSnapshot(getSnapshot(0, messageStepsRef.current, false))
    } else if (entrance === "shown") {
      play(0, false)
    }
  }, [entrance, play])

  const replay = useCallback(() => {
    replaysRef.current += 1
    const withEasterEgg = replaysRef.current === EASTER_EGG_REPLAY

    if (!prefersReducedMotion) {
      play(0, withEasterEgg)
      return
    }

    // Reduced motion keeps the run settled; only the label swap plays.
    if (withEasterEgg) {
      play(getRunEnd(messageStepsRef.current.length), true)
    }
  }, [play, prefersReducedMotion])

  return { snapshot, settled, isPlaying, replay }
}
