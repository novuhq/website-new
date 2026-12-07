"use client"

import { useEffect, useState } from "react"
import type { IPricingHero } from "@/data/pages/pricing/hero"
import { PLANS } from "@/data/pages/pricing/plans"

import { cn } from "@/lib/utils"
import Annotation from "@/components/pages/pricing/annotation"

import PlanCard from "./plan-card"

/** How long the Free note says "Still $0." after the price is spun. */
const EASTER_EGG_MS = 2000

const RECOMMENDED_INDEX = PLANS.findIndex((plan) => plan.isRecommended)

/**
 * The recommended card carries a 30px tab above it. Cards sharing its row
 * get a matching spacer so every card's top edge lines up: in the 2x2 grid
 * that's its pair, in the 4-column grid it's all of them.
 */
function getTabSpacer(index: number) {
  if (index === RECOMMENDED_INDEX) return null
  const sharesPairRow =
    Math.floor(index / 2) === Math.floor(RECOMMENDED_INDEX / 2)

  return sharesPairRow ? "hidden md:block" : "hidden xl:block"
}

/** Two texts in one grid cell: the box never resizes when they swap. */
function SwapText({
  isAlt,
  text,
  alt,
}: {
  isAlt: boolean
  text: string
  alt: string
}) {
  return (
    <>
      <span className="grid" aria-hidden>
        <span
          className={cn(
            "col-start-1 row-start-1 transition-opacity duration-300",
            isAlt && "opacity-0"
          )}
        >
          {text}
        </span>
        <span
          className={cn(
            "col-start-1 row-start-1 transition-opacity duration-300",
            !isAlt && "opacity-0"
          )}
        >
          {alt}
        </span>
      </span>
      <span className="sr-only" aria-live="polite">
        {isAlt ? alt : text}
      </span>
    </>
  )
}

interface IPlansProps {
  className?: string
  content: Pick<
    IPricingHero,
    | "plans"
    | "meterSegments"
    | "perMonth"
    | "recommended"
    | "annotations"
    | "freePriceLabel"
  >
}

/** The four plan cards, with the margin notes beside the outer two. */
function Plans({ className, content }: IPlansProps) {
  const [isStillFree, setIsStillFree] = useState(false)

  useEffect(() => {
    if (!isStillFree) return
    const timeout = window.setTimeout(
      () => setIsStillFree(false),
      EASTER_EGG_MS
    )
    return () => window.clearTimeout(timeout)
  }, [isStillFree])

  return (
    <div className={cn("relative", className)}>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {PLANS.map((plan, index) => {
          const spacer = getTabSpacer(index)
          const isFree = plan.id === "free"

          return (
            <div key={plan.id} className="flex flex-col">
              {spacer && <div className={cn("h-7.5 shrink-0", spacer)} />}
              <PlanCard
                className="grow"
                plan={plan}
                content={content.plans[plan.id]}
                meterSegments={content.meterSegments}
                perMonth={content.perMonth}
                recommendedLabel={content.recommended}
                onPriceSpin={isFree ? () => setIsStillFree(true) : undefined}
                priceSpinLabel={isFree ? content.freePriceLabel : undefined}
              />
            </div>
          )
        })}
      </div>

      {/* Fixed text widths so each note breaks onto two lines, as designed. */}
      <Annotation className="top-28" side="left">
        <span className="block w-19.5 whitespace-normal">
          <SwapText
            isAlt={isStillFree}
            text={content.annotations.free}
            alt={content.annotations.freeEasterEgg}
          />
        </span>
      </Annotation>
      <Annotation className="top-29.75" side="right">
        <span className="block w-36 whitespace-normal">
          {content.annotations.enterprise}
        </span>
      </Annotation>
    </div>
  )
}

export default Plans
