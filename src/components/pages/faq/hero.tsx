import Image from "next/image"
import type { FAQ_HERO } from "@/data/pages/faq"
import mascot from "@/images/pages/faq/mascot.png"

import { cn } from "@/lib/utils"
import { Reveal } from "@/components/ui/reveal"
import { PRICING_CONTAINER } from "@/components/pages/pricing/container"

const HEADING_ID = "faq-hero-heading"

const UPDATED_FORMAT = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
})

type TFaqHeroProps = typeof FAQ_HERO & { className?: string }

/** Mascot, page title, one line on what is covered, and the review date. */
function Hero({ className, title, description, updatedAt }: TFaqHeroProps) {
  return (
    <section
      className={cn("pt-8 font-inter md:pt-12 lg:pt-21.5", className)}
      aria-labelledby={HEADING_ID}
    >
      <Reveal
        className={cn(
          PRICING_CONTAINER,
          "flex flex-col items-center text-center"
        )}
      >
        <Image
          className="h-auto w-24"
          src={mascot}
          alt=""
          width={96}
          height={109}
          quality={90}
          priority
        />
        <h1
          id={HEADING_ID}
          className="mt-4.5 text-[2.5rem] leading-[1.2] font-normal tracking-plus-tight text-foreground md:text-5xl md:leading-[1.2] lg:text-6xl lg:leading-[1.2]"
        >
          {title}
        </h1>
        <p className="mt-6 text-base leading-normal tracking-tight text-pretty text-gray-70 md:text-lg md:leading-normal">
          {description}
        </p>
        <p className="mt-6 font-geist-mono text-xs leading-[1.4] text-gray-50 uppercase">
          Updated{" "}
          <time dateTime={updatedAt}>
            {UPDATED_FORMAT.format(new Date(updatedAt))}
          </time>
        </p>
      </Reveal>
    </section>
  )
}

export default Hero
