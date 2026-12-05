"use client"

import {
  isValidElement,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
} from "react"
import { Slot } from "@radix-ui/react-slot"

import { useBelowFoldEntrance } from "@/hooks/use-below-fold-entrance"

/** Matches the transition duration on [data-scroll-reveal] in globals.css. */
const REVEAL_DURATION_MS = 700

interface IRevealProps extends HTMLAttributes<HTMLDivElement> {
  /** Merge onto the single child instead of adding a wrapper div. */
  asChild?: boolean
  /** Extra delay in ms, for staggering siblings that enter together. */
  delay?: number
}

/**
 * Subtle fade-up when a block first scrolls into view.
 *
 * Content renders visible on the server and stays visible when it hydrates
 * in or above the viewport; it only hides for the entrance when it starts
 * below the fold. Reduced motion skips the entrance entirely.
 */
function Reveal({
  asChild = false,
  delay = 0,
  className,
  style,
  ...props
}: IRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const entrance = useBelowFoldEntrance(ref)
  const [hasSettled, setHasSettled] = useState(false)

  // Once the entrance has played, drop back to "static" so the element's own
  // transitions (hover shadows, colors) apply again.
  useEffect(() => {
    if (entrance !== "shown") return
    const timeout = window.setTimeout(
      () => setHasSettled(true),
      delay + REVEAL_DURATION_MS
    )
    return () => window.clearTimeout(timeout)
  }, [entrance, delay])

  // Slot renders nothing when its child is not a plain element yet, which
  // happens to server-rendered children that are still streaming in. Showing
  // the child without the entrance beats dropping it.
  if (asChild && !isValidElement(props.children)) return props.children

  const Comp = asChild ? Slot : "div"

  return (
    <Comp
      ref={ref}
      data-scroll-reveal={hasSettled ? "static" : entrance}
      className={className}
      style={
        delay
          ? ({ ...style, "--reveal-delay": `${delay}ms` } as CSSProperties)
          : style
      }
      {...props}
    />
  )
}

export { Reveal }
