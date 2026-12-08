"use client"

import { useRef, type KeyboardEvent } from "react"
import type { TBillingPeriod } from "@/data/pages/pricing/plans"
import { motion, useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"
import { useBillingPeriod } from "@/components/pages/pricing/billing-period"

const PERIODS: readonly TBillingPeriod[] = ["monthly", "annually"]

interface IBillingToggleProps {
  className?: string
  label: string
  monthly: string
  annually: string
  annualBadge: string
}

/**
 * Monthly / annual segmented control. Radio semantics: one tab stop, arrow
 * keys move and select, like a native radio group.
 */
function BillingToggle({
  className,
  label,
  monthly,
  annually,
  annualBadge,
}: IBillingToggleProps) {
  const { period, setPeriod } = useBillingPeriod()
  const prefersReducedMotion = useReducedMotion()
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([])
  const labels: Record<TBillingPeriod, string> = { monthly, annually }

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[
      event.key
    ]
    if (!step) return

    event.preventDefault()
    const index = PERIODS.indexOf(period)
    const next = (index + step + PERIODS.length) % PERIODS.length
    setPeriod(PERIODS[next])
    optionRefs.current[next]?.focus()
  }

  return (
    <div
      className={cn(
        "flex w-fit gap-0.5 rounded-lg border border-gray-20/50 bg-gray-05 p-0.5",
        className
      )}
      role="radiogroup"
      aria-label={label}
    >
      {PERIODS.map((option, index) => {
        const isActive = option === period

        return (
          <button
            key={option}
            ref={(node) => {
              optionRefs.current[index] = node
            }}
            className={cn(
              "relative flex h-8 items-center gap-2 rounded-md px-3.5 text-sm leading-none font-medium transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-blue-3/70 pointer-coarse:h-11",
              isActive ? "text-foreground" : "text-gray-60 hover:text-gray-80"
            )}
            type="button"
            role="radio"
            aria-checked={isActive}
            tabIndex={isActive ? 0 : -1}
            onClick={() => setPeriod(option)}
            onKeyDown={handleKeyDown}
          >
            {/* One pill shared between the options, so it slides across. */}
            {isActive && (
              <motion.span
                className="absolute inset-0 rounded-md bg-[#1e1f25]"
                layoutId="pricing-billing-pill"
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 420, damping: 36 }
                }
                aria-hidden
              />
            )}
            <span className="relative">{labels[option]}</span>
            {option === "annually" && (
              <span className="relative rounded bg-blue-3/16 px-1.5 py-0.5 text-xs leading-[1.25] font-medium text-[#7c9cff]">
                {annualBadge}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}

export default BillingToggle
