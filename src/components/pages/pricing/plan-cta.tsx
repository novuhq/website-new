import type { IPlan } from "@/data/pages/pricing/plans"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import BookADemoSchedulingButton from "@/components/pages/book-a-demo/scheduling-button"

interface IPlanCtaProps {
  className?: string
  plan: IPlan
  /** Where on the page the action sits, e.g. `pricing_hero`. */
  clickLocation: string
}

/** A plan's action: a sign-up link, or the sales scheduling modal. */
function PlanCta({ className, plan, clickLocation }: IPlanCtaProps) {
  const { cta } = plan
  const location = `${clickLocation}_${plan.id}`
  const classes = cn("w-full", className)

  if (cta.kind === "scheduling") {
    return (
      <BookADemoSchedulingButton
        className={classes}
        variant={cta.variant}
        size="lg"
        clickLocation={location}
        clickText={cta.clickText}
        source={location}
      >
        {cta.label}
      </BookADemoSchedulingButton>
    )
  }

  return (
    <Button className={classes} variant={cta.variant} size="lg" asChild>
      <a
        href={cta.href}
        target="_blank"
        rel="noopener noreferrer"
        data-click-location={location}
        data-click-text={cta.clickText}
      >
        {cta.label}
      </a>
    </Button>
  )
}

export default PlanCta
