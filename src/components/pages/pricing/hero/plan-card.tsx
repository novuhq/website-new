"use client"

import type { IPricingHeroPlan } from "@/data/pages/pricing/hero"
import { getPlanPrice, type IPlan } from "@/data/pages/pricing/plans"

import { cn } from "@/lib/utils"
import { useBillingPeriod } from "@/components/pages/pricing/billing-period"
import PlanCta from "@/components/pages/pricing/plan-cta"

import IncludesList from "./includes-list"
import PlanPrice from "./plan-price"
import RunsMeter from "./runs-meter"

const DIVIDER = "h-px shrink-0 bg-gray-20"
// Opts the card into MagicBento's cursor line glow.
const GLOW_CELL = "magic-bento-card"

interface IPlanCardProps {
  className?: string
  plan: IPlan
  content: IPricingHeroPlan
  meterSegments: number
  perMonth: string
  recommendedLabel: string
  onPriceSpin?: () => void
  priceSpinLabel?: string
}

/** One plan: price and action, included runs, and what it adds. */
function PlanCard({
  className,
  plan,
  content,
  meterSegments,
  perMonth,
  recommendedLabel,
  onPriceSpin,
  priceSpinLabel,
}: IPlanCardProps) {
  const { period } = useBillingPeriod()
  const headingId = `pricing-plan-${plan.id}`

  return (
    <article
      className={cn("flex flex-col", className)}
      aria-labelledby={headingId}
    >
      {plan.isRecommended && (
        <p className="flex h-7.5 shrink-0 items-center justify-center rounded-t-xl bg-blue-3 text-[0.8125rem] leading-none font-medium text-white">
          {recommendedLabel}
        </p>
      )}
      <div
        className={cn(
          "pricing-hero-card flex grow flex-col overflow-hidden border",
          GLOW_CELL,
          plan.isRecommended ? "rounded-b-xl" : "rounded-xl"
        )}
        data-recommended={plan.isRecommended}
      >
        <div className="flex flex-col gap-6 p-6">
          <div className="flex flex-col gap-5">
            <h2
              id={headingId}
              className="text-xl leading-[1.2] font-medium tracking-[-0.01em] text-foreground"
            >
              {plan.name}
            </h2>
            <div className="flex flex-col gap-1">
              <PlanPrice
                price={getPlanPrice(plan, period)}
                customLabel={plan.customPriceLabel}
                perMonth={perMonth}
                onSpin={onPriceSpin}
                spinLabel={priceSpinLabel}
              />
              <p className="text-sm leading-[1.25] text-gray-50">{plan.note}</p>
            </div>
          </div>
          <PlanCta plan={plan} clickLocation="pricing_hero" />
        </div>

        <div className={DIVIDER} />

        <div className="flex flex-col gap-3 p-6">
          <p className="text-[0.9375rem] leading-[1.25] font-medium tracking-[-0.01em] text-foreground">
            {content.runsLabel}
          </p>
          <RunsMeter filled={content.meterFilled} segments={meterSegments} />
        </div>

        <div className={DIVIDER} />

        <IncludesList
          className="p-6"
          heading={content.includesHeading}
          items={content.includes}
        />
      </div>
    </article>
  )
}

export default PlanCard
