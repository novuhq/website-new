import { useEffect, useState, type RefObject } from "react"
import { useInView, useReducedMotion } from "motion/react"

export type TEntranceState = "static" | "hidden" | "shown"

interface IBelowFoldEntranceOptions {
  /** How much of the element must be in view before it is "shown". */
  amount?: "some" | "all" | number
}

/**
 * Entrance state for content that renders visible on the server.
 *
 * It stays "static" when the element hydrates in or above the viewport, or
 * when the user prefers reduced motion, so a reload mid-page never blanks
 * anything. Otherwise it is "hidden" until the element first scrolls into
 * view, then "shown".
 */
export function useBelowFoldEntrance(
  ref: RefObject<Element | null>,
  { amount = "some" }: IBelowFoldEntranceOptions = {}
): TEntranceState {
  const prefersReducedMotion = useReducedMotion()
  const [isArmed, setIsArmed] = useState(false)
  const hasEntered = useInView(ref, {
    once: true,
    amount,
    // The huge top margin counts anything already scrolled past as seen, so
    // an element that jumps over the viewport (fast scroll, anchor link)
    // can't stay hidden.
    margin: "100000px 0px -10% 0px",
  })

  useEffect(() => {
    const element = ref.current
    if (!element || prefersReducedMotion) return

    if (element.getBoundingClientRect().top > window.innerHeight) {
      setIsArmed(true)
    }
  }, [ref, prefersReducedMotion])

  if (!isArmed) return "static"

  return hasEntered ? "shown" : "hidden"
}
