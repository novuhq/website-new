import type { HOST_ICONS, HOST_MARKS } from "./host-card"

export type THostIcon = keyof typeof HOST_ICONS
export type THostMark = keyof typeof HOST_MARKS

export interface IHostFeature {
  label: string
  /** Small brand marks after the label. */
  marks?: readonly THostMark[]
  /** Underlines the label in blue: the point the card is making. */
  isAccent?: boolean
}

export type THostCta = {
  label: string
  /** One primary action per section; the rest are secondary. */
  variant: "primary" | "secondary"
  clickText: string
} & (
  | {
      kind: "link"
      href: string
      /** Leaves for another site: shows the arrow-up-right. */
      isExternal?: boolean
    }
  // Opens the sales scheduling modal instead of navigating.
  | { kind: "scheduling"; source: string }
)

export interface IHostOption {
  /** Also keys the card and its analytics location. */
  id: string
  icon: THostIcon
  eyebrow: string
  title: string
  description: string
  features: readonly IHostFeature[]
  cta: THostCta
}

export interface IHostingProps {
  className?: string
  title: string
  subtitle: string
  description: string
  /** Margin note beside the cards, one entry per line. */
  annotation: readonly string[]
  options: readonly IHostOption[]
}
