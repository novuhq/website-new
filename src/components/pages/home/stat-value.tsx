"use client"

import { useEffect, useRef, useState } from "react"
import { animate } from "motion/react"

import { useBelowFoldEntrance } from "@/hooks/use-below-fold-entrance"

/**
 * Counts up to `value` the first time it scrolls into view. Screen readers
 * get the final value, never the count.
 */
export function StatValue({
  decimals = 0,
  suffix = "",
  value,
}: {
  decimals?: number
  suffix?: string
  value: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const entrance = useBelowFoldEntrance(ref, { amount: 0.6 })
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    if (entrance === "static") return

    if (entrance === "hidden") {
      setDisplay(0)
      return
    }

    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: setDisplay,
    })

    return () => controls.stop()
  }, [entrance, value])

  return (
    <>
      <span className="sr-only">
        {value.toFixed(decimals)}
        {suffix}
      </span>
      <span ref={ref} className="tabular-nums" aria-hidden>
        {display.toFixed(decimals)}
        {suffix}
      </span>
    </>
  )
}
