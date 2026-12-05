import {
  INCLUDED,
  INCLUDED_FEATURES,
  type TIncludedIcon,
} from "@/data/pages/pricing/included"
import {
  Activity,
  CodeXml,
  Earth,
  Hourglass,
  Inbox,
  LayoutGrid,
  Radio,
  ShieldCheck,
  SlidersHorizontal,
  Webhook,
  type LucideIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Reveal } from "@/components/ui/reveal"
import Annotation from "@/components/pages/pricing/annotation"
import BrandMarks from "@/components/pages/pricing/brand-marks"
import { PRICING_CONTAINER } from "@/components/pages/pricing/container"
import SectionHeader from "@/components/pages/pricing/section-header"

const ICONS = {
  inbox: Inbox,
  preferences: SlidersHorizontal,
  digest: Hourglass,
  code: CodeXml,
  topics: Radio,
  http: Webhook,
  "email-editor": LayoutGrid,
  auth: ShieldCheck,
  regions: Earth,
  uptime: Activity,
} satisfies Record<TIncludedIcon, LucideIcon>

const HEADING_ID = "pricing-included-heading"

/** "Everything included. Even on Free." Ten features every plan gets. */
function Included({ className }: { className?: string }) {
  const [noteLine1, noteLine2] = INCLUDED.annotation

  return (
    <section
      className={cn(PRICING_CONTAINER, "relative", className)}
      aria-labelledby={HEADING_ID}
    >
      <SectionHeader
        headingId={HEADING_ID}
        title={INCLUDED.title}
        subtitle={INCLUDED.subtitle}
        description={INCLUDED.description}
      />

      <ul className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:mt-14 lg:grid-cols-5">
        {INCLUDED_FEATURES.map(({ title, description, icon, marks }, index) => {
          const Icon = ICONS[icon]

          return (
            <li
              key={title}
              className="py-6 pr-4 lg:px-6 lg:py-7 lg:[&:nth-child(5n+1)]:pl-0"
            >
              <Reveal
                className="group flex flex-col gap-4"
                delay={(index % 5) * 60}
              >
                <Icon
                  className="size-5 text-gray-60 transition-colors duration-300 group-hover:text-foreground"
                  strokeWidth={1.2}
                  aria-hidden
                />
                <div className="flex flex-col gap-1.5">
                  <h3 className="flex flex-wrap items-center gap-2 text-sm font-medium tracking-[-0.01em] text-foreground">
                    {title}
                    {marks && <BrandMarks marks={marks} />}
                  </h3>
                  <p className="text-[0.8125rem] leading-normal text-gray-60">
                    {description}
                  </p>
                </div>
              </Reveal>
            </li>
          )
        })}
      </ul>

      <Annotation side="right" className="top-51">
        {noteLine1}
        <br />
        {noteLine2}
      </Annotation>
    </section>
  )
}

export default Included
