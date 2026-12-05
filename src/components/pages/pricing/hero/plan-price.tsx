"use client"

import { useEffect, useState } from "react"
import { formatPrice, getPriceFormat } from "@/data/pages/pricing/plans"
import NumberFlow from "@number-flow/react"
import { useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"

type TSpin = "idle" | "up" | "back"

/** Where the digits stop before rolling on round to the real price. */
const SPIN_PEAK = 9
/** Releases the spin if the browser never reports the animation finishing. */
const SPIN_FALLBACK_MS = 2000

const ROLL_TIMING = { duration: 520, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }

interface IPlanPriceProps {
  className?: string
  /** USD per month, or `null` for custom pricing. */
  price: number | null
  customLabel?: string
  perMonth: string
  /**
   * Makes the number a button that spins the digits all the way round and
   * lands back on the price. Called on each spin.
   */
  onSpin?: () => void
  /** Accessible name for the spin button, e.g. "Free plan price". */
  spinLabel?: string
}

/** A plan's monthly price; the digits roll when the billing period changes. */
function PlanPrice({
  className,
  price,
  customLabel,
  perMonth,
  onSpin,
  spinLabel,
}: IPlanPriceProps) {
  const prefersReducedMotion = useReducedMotion()
  const [spin, setSpin] = useState<TSpin>("idle")

  useEffect(() => {
    if (spin === "idle") return
    const timeout = window.setTimeout(() => setSpin("idle"), SPIN_FALLBACK_MS)
    return () => window.clearTimeout(timeout)
  }, [spin])

  const numberClassName =
    "text-[2.75rem] leading-[1.21] font-normal tracking-plus-tight text-foreground tabular-nums sm:text-[3.25rem]"

  if (price === null) {
    return (
      <p className={cn("flex", className)}>
        <span className={numberClassName}>{customLabel}</span>
      </p>
    )
  }

  const value = spin === "up" ? SPIN_PEAK : price
  const formatted = formatPrice(price)

  const number = (
    <NumberFlow
      className={numberClassName}
      value={value}
      format={getPriceFormat(value)}
      locales="en-US"
      // Always roll upwards during the spin, so 9 wraps round to 0.
      trend={spin === "idle" ? undefined : 1}
      spinTiming={ROLL_TIMING}
      onAnimationsFinish={() =>
        setSpin((current) => (current === "up" ? "back" : "idle"))
      }
      aria-hidden
    />
  )

  const handleSpin = () => {
    if (spin !== "idle") return
    onSpin?.()
    // Without motion the digits can't roll; the note still answers.
    if (!prefersReducedMotion) setSpin("up")
  }

  return (
    <p className={cn("flex items-baseline gap-2 whitespace-nowrap", className)}>
      {onSpin ? (
        <button
          className="-mx-1 rounded-md px-1 outline-none focus-visible:ring-2 focus-visible:ring-blue-3/70"
          type="button"
          onClick={handleSpin}
          aria-label={`${spinLabel ?? ""} ${formatted} ${perMonth}`.trim()}
        >
          {number}
        </button>
      ) : (
        <>
          <span className="sr-only">{formatted}</span>
          {number}
        </>
      )}
      <span className="text-sm text-gray-50" aria-hidden={Boolean(onSpin)}>
        {perMonth}
      </span>
    </p>
  )
}

export default PlanPrice
