import ArrowUpRightIcon from "@/svgs/pages/pricing/hosting/arrow-up-right.inline.svg"
import CheckIcon from "@/svgs/pages/pricing/hosting/check.inline.svg"
import GithubTileIcon from "@/svgs/pages/pricing/hosting/github-tile.inline.svg"
import HelmMark from "@/svgs/pages/pricing/hosting/logo-helm.inline.svg"
import K8sMark from "@/svgs/pages/pricing/hosting/logo-k8s.inline.svg"
import NovuMark from "@/svgs/pages/pricing/hosting/novu-mark.inline.svg"
import ShieldIcon from "@/svgs/pages/pricing/hosting/shield.inline.svg"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import BookADemoSchedulingButton from "@/components/pages/book-a-demo/scheduling-button"

import type {
  IHostFeature,
  IHostLink,
  IHostOption,
  IHostRowOption,
  THostIcon,
} from "./types"

/** Card icons, sized to their Figma exports so nothing is stretched. */
export const HOST_ICONS = {
  novu: <NovuMark className="h-4.5 w-4.5" aria-hidden />,
  github: <GithubTileIcon className="h-[1.4632rem] w-6" aria-hidden />,
  shield: <ShieldIcon className="h-[1.2344rem] w-[1.0781rem]" aria-hidden />,
} as const

/** Brand marks that follow a feature label. */
export const HOST_MARKS = {
  k8s: { label: "Kubernetes", Icon: K8sMark },
  helm: { label: "Helm", Icon: HelmMark },
} as const

const CLICK_LOCATION = "pricing_hosting"
const CARD =
  "group/card rounded-xl border border-gray-20 transition-colors duration-200 hover:border-gray-30"
const EYEBROW =
  "font-geist-mono text-xs leading-none tracking-wider text-gray-50 uppercase"

function IconTile({ icon }: { icon: THostIcon }) {
  return (
    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-gray-20 bg-[#111216] transition-transform duration-200 ease-out group-hover/card:-translate-y-px motion-reduce:transition-none">
      {HOST_ICONS[icon]}
    </div>
  )
}

function Feature({ label, marks }: IHostFeature) {
  return (
    <li className="flex items-start gap-2.5">
      <CheckIcon
        className="mt-[0.1875rem] size-3.5 shrink-0 text-foreground"
        aria-hidden
      />
      <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
        {label}
        {marks && marks.length > 0 && (
          <span className="flex items-center gap-1.5">
            {marks.map((mark) => {
              const { label: markLabel, Icon } = HOST_MARKS[mark]
              return (
                <Icon
                  key={mark}
                  className="size-3.25"
                  role="img"
                  aria-label={markLabel}
                />
              )
            })}
          </span>
        )}
      </span>
    </li>
  )
}

function HostCta({
  className,
  option,
}: {
  className?: string
  option: IHostOption
}) {
  const { cta } = option
  const location = `${CLICK_LOCATION}_${option.id}`

  if (cta.kind === "scheduling") {
    return (
      <BookADemoSchedulingButton
        className={className}
        variant={cta.variant}
        size="lg"
        clickLocation={location}
        clickText={cta.clickText}
        source={cta.source}
      >
        {cta.label}
      </BookADemoSchedulingButton>
    )
  }

  return (
    <Button className={className} variant={cta.variant} size="lg" asChild>
      <a
        href={cta.href}
        data-click-location={location}
        data-click-text={cta.clickText}
      >
        {cta.label}
      </a>
    </Button>
  )
}

/** Text link that leaves the site, marked with the arrow-up-right. */
export function HostLink({
  className,
  link,
  clickLocation = CLICK_LOCATION,
}: {
  className?: string
  link: IHostLink
  clickLocation?: string
}) {
  return (
    <a
      className={cn(
        "group/link inline-flex items-center gap-2 rounded-sm text-sm leading-5 font-medium whitespace-nowrap text-gray-80 transition-colors duration-200 hover:text-foreground",
        className
      )}
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      data-click-location={clickLocation}
      data-click-text={link.clickText}
    >
      {link.label}
      <ArrowUpRightIcon
        className="size-3.5 shrink-0 text-gray-60 transition-transform duration-200 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 motion-reduce:transition-none"
        aria-hidden
      />
    </a>
  )
}

/**
 * One way to run Novu, with what it gives you and its action.
 *
 * `stacked` reads top to bottom. `split` moves the list into a second column
 * from `md` up, for an option that is described as an add-on to another.
 */
export function HostCard({
  className,
  option,
  layout = "stacked",
}: {
  className?: string
  option: IHostOption
  layout?: "stacked" | "split"
}) {
  const headingId = `pricing-hosting-${option.id}`
  const isSplit = layout === "split"

  return (
    <article
      className={cn(
        CARD,
        "grid h-full grid-rows-[auto_auto_1fr] bg-gray-05 p-6 sm:p-8",
        isSplit &&
          "md:min-h-82.5 md:grid-cols-[minmax(0,1fr)_18.75rem] md:grid-rows-[1fr_auto] md:gap-x-12",
        className
      )}
      aria-labelledby={headingId}
    >
      <div>
        <IconTile icon={option.icon} />
        <p className={cn(EYEBROW, "mt-6")}>{option.eyebrow}</p>
        <h3
          id={headingId}
          className="mt-3 text-xl leading-snug font-medium tracking-tight text-foreground"
        >
          {option.title}
        </h3>
        <p className="mt-2 text-[0.9375rem] leading-normal text-gray-60">
          {option.description}
        </p>
      </div>
      <div className={cn("mt-6", isSplit && "md:row-span-2 md:mt-0 md:pt-16")}>
        {option.featuresLabel && (
          <p className={cn(EYEBROW, "mb-4")}>{option.featuresLabel}</p>
        )}
        <ul className="flex flex-col gap-3 text-sm leading-5 text-gray-80">
          {option.features.map((feature) => (
            <Feature key={feature.label} {...feature} />
          ))}
        </ul>
      </div>
      <HostCta
        className={cn(
          "mt-8 w-full self-end",
          isSplit && "md:col-start-1 md:row-start-2 md:w-55"
        )}
        option={option}
      />
    </article>
  )
}

/** The compact option: a single row that links out. */
export function HostRow({
  className,
  option,
}: {
  className?: string
  option: IHostRowOption
}) {
  const headingId = `pricing-hosting-${option.id}`

  return (
    <article
      className={cn(
        CARD,
        "flex flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:px-8",
        className
      )}
      aria-labelledby={headingId}
    >
      <IconTile icon={option.icon} />
      <div className="min-w-0 flex-1">
        <p className="flex items-baseline gap-2.5">
          <span
            id={headingId}
            role="heading"
            aria-level={3}
            className="text-base leading-snug font-medium tracking-tight text-foreground"
          >
            {option.title}
          </span>
          <span className={EYEBROW}>{option.eyebrow}</span>
        </p>
        <p className="mt-1 text-sm leading-5 text-gray-60">
          {option.description}
        </p>
      </div>
      <HostLink
        link={option.link}
        clickLocation={`${CLICK_LOCATION}_${option.id}`}
      />
    </article>
  )
}
