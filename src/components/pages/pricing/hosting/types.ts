import type { IPricingHeroSpec } from "@/data/pages/pricing/hero"

import type { HOST_ICONS, HOST_MARKS } from "./host-card"

export type THostIcon = keyof typeof HOST_ICONS
export type THostMark = keyof typeof HOST_MARKS

export interface IHostFeature {
  label: string
  /** Small brand marks after the label. */
  marks?: readonly THostMark[]
}

export interface IHostLink {
  label: string
  href: string
  clickText: string
}

export type THostCta = {
  label: string
  /** One primary action per section; the rest are secondary. */
  variant: "primary" | "secondary"
  clickText: string
} & (
  | { kind: "link"; href: string }
  // Opens the sales scheduling modal instead of navigating.
  | { kind: "scheduling"; source: string }
)

interface IHostBase {
  /** Also keys the heading and its analytics location. */
  id: string
  icon: THostIcon
  eyebrow: string
  title: string
  description: string
}

export interface IHostOption extends IHostBase {
  /** Heading above the list when it builds on another option. */
  featuresLabel?: string
  features: readonly IHostFeature[]
  cta: THostCta
}

/** The compact option: no feature list, one outbound link. */
export interface IHostRowOption extends IHostBase {
  link: IHostLink
}

export interface IHostingProps {
  className?: string
  title: string
  subtitle: string
  description: string
  /** Novu runs it. */
  cloud: { label: string; option: IHostOption }
  /** You run it: the paid self-hosted build and the open-source core. */
  own: {
    label: string
    /** Whose cloud "yours" can be, as in the hero's self-hosted panel. */
    runsOn: IPricingHeroSpec
    compare: IHostLink
    selfHosted: IHostOption
    openSource: IHostRowOption
  }
}
