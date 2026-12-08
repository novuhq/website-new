"use client"

import {
  getPlanPrice,
  getPriceFormat,
  type IPlan,
} from "@/data/pages/pricing/plans"
import NumberFlow from "@number-flow/react"

import { useBillingPeriod } from "@/components/pages/pricing/billing-period"

/**
 * "$30 / month", rolling to the annual per-month price when the billing
 * period changes. The column is wider than either price, so only this line
 * moves.
 */
function PlanPrice({ plan }: { plan: IPlan }) {
  const { period } = useBillingPeriod()
  const price = getPlanPrice(plan, period)

  if (price === null) {
    return <>{plan.customPriceLabel ?? "Custom"}</>
  }

  return (
    <>
      <NumberFlow
        className="tabular-nums"
        value={price}
        format={getPriceFormat(price)}
        locales="en-US"
      />{" "}
      / month
    </>
  )
}

export default PlanPrice
