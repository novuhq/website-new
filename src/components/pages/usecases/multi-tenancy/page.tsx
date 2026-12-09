import {
  BUILT_FOR,
  CTA,
  FAQ_SECTION,
  FEATURES,
  INTRO,
  MONITORING,
} from "@/data/pages/usecase-multi-tenancy"

import { cn } from "@/lib/utils"
import FAQ from "@/components/pages/faq"
import Cta from "@/components/pages/home/cta"

import { RichText } from "../multi-channel/shared"
import { MultiTenancyApi } from "./api"
import { CardGrid } from "./card-grid"
import { FeatureSplit } from "./feature-split"
import { MultiTenancyHero } from "./hero"
import { InboxDemo } from "./inbox-demo"
import { geistMono } from "./shared"

// Follow the multi-channel page's mobile/tablet/laptop rhythm; keep Figma's
// wide-screen gaps (`82955-864`): 200px under the logos, 240px between
// sections.
const GAP = {
  intro: "mt-24 md:mt-28 lg:mt-32 xl:mt-50",
  section: "mt-24 md:mt-28 lg:mt-32 xl:mt-60",
  cta: "mt-24 md:mt-28 lg:mt-32 xl:mt-50",
}

const CLICK_LOCATION = "usecase_multi_tenancy_cta"

function MultiTenancyPage() {
  return (
    <div
      className={cn("overflow-clip bg-black font-inter", geistMono.variable)}
    >
      <MultiTenancyHero />
      <div className={GAP.intro}>
        <CardGrid
          id="intro"
          titleLines={INTRO.titleLines}
          description={INTRO.description}
          cards={INTRO.cards}
          gridOffsetClassName="md:mt-10 lg:mt-16"
        />
      </div>
      {FEATURES.map((feature) => (
        <div key={feature.id} className={GAP.section}>
          <FeatureSplit
            feature={feature}
            illustrationSlot={
              feature.id === "inbox" ? <InboxDemo /> : undefined
            }
          />
        </div>
      ))}
      <div className={GAP.section}>
        <MultiTenancyApi />
      </div>
      <div className={GAP.section}>
        <CardGrid
          id="built-for"
          titleLines={BUILT_FOR.titleLines}
          description={BUILT_FOR.description}
          cards={BUILT_FOR.cards}
          gridOffsetClassName="md:mt-10 lg:mt-16"
        />
      </div>
      <div className={GAP.section}>
        <FeatureSplit feature={MONITORING} />
      </div>
      <FAQ
        id="multi-tenancy-faq"
        title={FAQ_SECTION.title}
        accordion={{
          items: FAQ_SECTION.items.map(({ question, answer }) => ({
            question,
            answer: <RichText text={answer} />,
          })),
        }}
        variant="minimal"
        defaultOpenFirst
        keepAnswersInHtml
        className={`${GAP.section} pt-0 pb-0 sm:pb-0 md:pt-0 md:pb-0 lg:pb-0`}
        titleClassName="font-normal tracking-(--tracking-plus-tight) md:text-5xl"
        // Figma: 896px column, a rule under the title, 82px collapsed rows.
        containerClassName="max-w-240 gap-y-4.5 md:gap-y-11.5 md:[&>[data-slot=accordion]]:border-t md:[&>[data-slot=accordion]]:border-gray-20 md:[&>[data-slot=accordion]]:pt-7"
        itemClassName="md:relative md:mb-14 md:border-b-0 md:after:pointer-events-none md:after:absolute md:after:inset-x-0 md:after:-bottom-7 md:after:h-px md:after:bg-gray-20 md:last:mb-7"
        triggerClassName="md:min-h-6.5 md:py-0.75 md:[&>svg]:size-3.5"
        contentClassName="md:max-w-190 md:pt-3 md:pr-0 md:pb-0 md:text-lg md:leading-normal md:text-gray-60"
      />
      <Cta
        // Figma's description is 648px wide; the shared CTA caps it at 606px.
        className={`${GAP.cta} lg:[&_h2]:whitespace-pre-line lg:[&_p]:max-w-162`}
        title={CTA.title}
        description={CTA.description}
        actions={[
          {
            kind: "primary-button",
            label: CTA.primaryAction.label,
            href: CTA.primaryAction.href,
            clickLocation: CLICK_LOCATION,
            clickText: CTA.primaryAction.clickText,
          },
          {
            kind: "secondary-button",
            label: CTA.secondaryAction.label,
            href: CTA.secondaryAction.href,
            clickLocation: CLICK_LOCATION,
            clickText: CTA.secondaryAction.clickText,
          },
        ]}
      />
    </div>
  )
}

export default MultiTenancyPage
