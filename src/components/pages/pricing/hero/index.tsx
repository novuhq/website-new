import type { IPricingHero } from "@/data/pages/pricing/hero"
import CheckIcon from "@/svgs/pages/pricing/hero/check.inline.svg"

import { cn } from "@/lib/utils"
import { Reveal } from "@/components/ui/reveal"
import CustomerLogos from "@/components/customer-logos"
import MagicBento from "@/components/pages/home/magic-bento"
import { PRICING_CONTAINER } from "@/components/pages/pricing/container"

import BillingToggle from "./billing-toggle"
import ChannelBadges from "./channel-badges"
import Plans from "./plans"
import SelfHostedPanel from "./self-hosted-panel"

import "@/styles/pricing-hero.css"

interface IHeroProps extends IPricingHero {
  className?: string
}

/** Pricing page hero: the pitch, the four plans, self-hosting and logos. */
function Hero({ className, ...content }: IHeroProps) {
  const {
    title,
    titleMuted,
    description,
    perks,
    billing,
    selfHosted,
    brandsLabel,
  } = content

  return (
    <section
      className={cn("pt-12 font-inter md:pt-16 lg:pt-20 xl:pt-24", className)}
      aria-labelledby="pricing-hero-heading"
    >
      <div className={PRICING_CONTAINER}>
        <header className="flex flex-col items-center text-center">
          <ChannelBadges />
          <h1
            id="pricing-hero-heading"
            className="mt-6 text-[2.25rem] leading-[1.2] font-normal tracking-plus-tight text-balance text-foreground md:text-5xl md:leading-[1.2] xl:text-[3.75rem] xl:leading-[1.2]"
          >
            {title} <span className="block text-gray-50">{titleMuted}</span>
          </h1>
          <p className="mt-5 max-w-112 text-base leading-normal tracking-tight text-pretty text-gray-70 md:text-lg md:leading-normal">
            {description}
          </p>
        </header>

        <div className="mt-12 flex flex-col items-center gap-6 md:mt-16 lg:flex-row lg:justify-between lg:gap-9">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 lg:justify-start">
            {perks.map((perk) => (
              <li
                key={perk}
                className="flex items-center gap-2 text-sm leading-[1.25] text-gray-60"
              >
                <CheckIcon className="shrink-0 text-foreground" aria-hidden />
                {perk}
              </li>
            ))}
          </ul>
          <BillingToggle
            className="shrink-0"
            label={billing.label}
            monthly={billing.monthly}
            annually={billing.annually}
            annualBadge={billing.annualBadge}
          />
        </div>

        {/* Line glow along the card borders, as on the home compliance panel. */}
        <MagicBento
          className="mt-6 flex flex-col gap-6"
          particles={false}
          spotlight={false}
        >
          <Plans content={content} />
          <SelfHostedPanel content={selfHosted} />
        </MagicBento>
      </div>

      <Reveal className="mt-16 flex flex-col items-center gap-3 md:mt-22.5">
        <p className="font-geist-mono text-xs leading-[1.25] text-gray-50 uppercase">
          {brandsLabel}
        </p>
        {/* The design drops the shared strip's rules and fill. */}
        <CustomerLogos className="w-full border-y-0 bg-transparent" />
      </Reveal>
    </section>
  )
}

export default Hero
