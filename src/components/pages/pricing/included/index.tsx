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
import Annotation from "@/components/pages/pricing/annotation"
import BrandMarks from "@/components/pages/pricing/brand-marks"
import { PRICING_CONTAINER } from "@/components/pages/pricing/container"
import FeatureGrid from "@/components/pages/pricing/feature-grid"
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

      <FeatureGrid
        className="mt-10 lg:mt-14"
        items={INCLUDED_FEATURES.map(({ title, description, icon, marks }) => ({
          title,
          description,
          Icon: ICONS[icon],
          titleSuffix: marks && <BrandMarks marks={marks} />,
        }))}
      />

      <Annotation side="right" className="top-51">
        {noteLine1}
        <br />
        {noteLine2}
      </Annotation>
    </section>
  )
}

export default Included
