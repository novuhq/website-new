import {
  FAQ_KEY_FACT_ITEMS,
  FAQ_KEY_FACTS,
  type TFaqKeyFactIcon,
} from "@/data/pages/faq"
import ActivityIcon from "@/svgs/pages/faq/icons/activity.inline.svg"
import CodeIcon from "@/svgs/pages/faq/icons/code.inline.svg"
import GlobeIcon from "@/svgs/pages/faq/icons/globe.inline.svg"
import GridLayoutIcon from "@/svgs/pages/faq/icons/grid-layout.inline.svg"
import HourglassIcon from "@/svgs/pages/faq/icons/hourglass.inline.svg"
import InboxIcon from "@/svgs/pages/faq/icons/inbox.inline.svg"
import RadioIcon from "@/svgs/pages/faq/icons/radio.inline.svg"
import ShieldCheckIcon from "@/svgs/pages/faq/icons/shield-check.inline.svg"
import SlidersIcon from "@/svgs/pages/faq/icons/sliders.inline.svg"
import WebhookIcon from "@/svgs/pages/faq/icons/webhook.inline.svg"

import { cn } from "@/lib/utils"
import { PRICING_CONTAINER } from "@/components/pages/pricing/container"
import FeatureGrid, {
  type IFeatureGridItem,
} from "@/components/pages/pricing/feature-grid"
import SectionHeader from "@/components/pages/pricing/section-header"

const ICONS = {
  inbox: InboxIcon,
  preferences: SlidersIcon,
  digest: HourglassIcon,
  code: CodeIcon,
  connect: RadioIcon,
  mcp: WebhookIcon,
  "workflow-runs": GridLayoutIcon,
  compliance: ShieldCheckIcon,
  regions: GlobeIcon,
  uptime: ActivityIcon,
} satisfies Record<TFaqKeyFactIcon, IFeatureGridItem["Icon"]>

const HEADING_ID = "faq-key-facts-heading"

/** Ten one-line facts; the topics below hold the detail. */
function KeyFacts({ className }: { className?: string }) {
  return (
    <section
      className={cn(PRICING_CONTAINER, className)}
      aria-labelledby={HEADING_ID}
    >
      <SectionHeader headingId={HEADING_ID} title={FAQ_KEY_FACTS.title} />
      <FeatureGrid
        className="mt-10 lg:mt-14"
        iconClassName="text-gray-80"
        items={FAQ_KEY_FACT_ITEMS.map(({ title, description, icon }) => ({
          title,
          description,
          Icon: ICONS[icon],
        }))}
      />
    </section>
  )
}

export default KeyFacts
