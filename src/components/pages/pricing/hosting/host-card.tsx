"use client"

import { useRef } from "react"
import ArrowUpRightIcon from "@/svgs/pages/pricing/hosting/arrow-up-right.inline.svg"
import CheckIcon from "@/svgs/pages/pricing/hosting/check.inline.svg"
import GithubTileIcon from "@/svgs/pages/pricing/hosting/github-tile.inline.svg"
import DiscordMark from "@/svgs/pages/pricing/hosting/logo-discord.inline.svg"
import GithubMark from "@/svgs/pages/pricing/hosting/logo-github.inline.svg"
import HelmMark from "@/svgs/pages/pricing/hosting/logo-helm.inline.svg"
import K8sMark from "@/svgs/pages/pricing/hosting/logo-k8s.inline.svg"
import NovuMark from "@/svgs/pages/pricing/hosting/novu-mark.inline.svg"
import ShieldIcon from "@/svgs/pages/pricing/hosting/shield.inline.svg"

import { cn } from "@/lib/utils"
import { useBelowFoldEntrance } from "@/hooks/use-below-fold-entrance"
import { Button } from "@/components/ui/button"
import BookADemoSchedulingButton from "@/components/pages/book-a-demo/scheduling-button"

import type { IHostFeature, IHostOption } from "./types"

/** Card icons, sized to their Figma exports so nothing is stretched. */
export const HOST_ICONS = {
  novu: <NovuMark className="h-4.5 w-4.5" aria-hidden />,
  github: <GithubTileIcon className="h-[1.4632rem] w-6" aria-hidden />,
  shield: <ShieldIcon className="h-[1.2344rem] w-[1.0781rem]" aria-hidden />,
} as const

/** Brand marks that follow a feature label. */
export const HOST_MARKS = {
  github: { label: "GitHub", Icon: GithubMark },
  discord: { label: "Discord", Icon: DiscordMark },
  k8s: { label: "Kubernetes", Icon: K8sMark },
  helm: { label: "Helm", Icon: HelmMark },
} as const

const CLICK_LOCATION = "pricing_hosting"

function AccentLabel({ children }: { children: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const entrance = useBelowFoldEntrance(ref, { amount: "all" })

  return (
    <span ref={ref} className="relative">
      {children}
      <span
        className={cn(
          "absolute inset-x-0 -bottom-1 h-[1.5px] origin-left bg-linear-to-r from-blue-3/90 to-transparent",
          entrance !== "static" &&
            "transition-transform delay-300 duration-700 ease-out",
          entrance === "hidden" && "scale-x-0"
        )}
        aria-hidden
      />
    </span>
  )
}

function Feature({ label, marks, isAccent }: IHostFeature) {
  return (
    <li className="flex items-start gap-2.5">
      <CheckIcon
        className="mt-[0.1875rem] size-3.5 shrink-0 text-foreground"
        aria-hidden
      />
      <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {isAccent ? <AccentLabel>{label}</AccentLabel> : label}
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

function HostCta({ option }: { option: IHostOption }) {
  const { cta } = option
  const location = `${CLICK_LOCATION}_${option.id}`

  if (cta.kind === "scheduling") {
    return (
      <BookADemoSchedulingButton
        className="w-full"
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
    <Button
      className="group/cta w-full [&_svg]:size-3.5"
      variant={cta.variant}
      size="lg"
      asChild
    >
      <a
        href={cta.href}
        {...(cta.isExternal && {
          target: "_blank",
          rel: "noopener noreferrer",
        })}
        data-click-location={location}
        data-click-text={cta.clickText}
      >
        {cta.label}
        {cta.isExternal && (
          <ArrowUpRightIcon
            className="text-gray-60 transition-transform duration-200 ease-out group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5 motion-reduce:transition-none"
            aria-hidden
          />
        )}
      </a>
    </Button>
  )
}

/** One way to run Novu: cloud, open source or self-hosted. */
function HostCard({
  className,
  option,
}: {
  className?: string
  option: IHostOption
}) {
  const headingId = `pricing-hosting-${option.id}`

  return (
    <article
      className={cn(
        "group/card flex h-full flex-col rounded-xl border border-gray-20 bg-gray-05 p-8 transition-colors duration-200 hover:border-gray-30",
        className
      )}
      aria-labelledby={headingId}
    >
      <div className="flex size-10 items-center justify-center rounded-lg border border-gray-20 bg-[#111216] transition-transform duration-200 ease-out group-hover/card:-translate-y-px motion-reduce:transition-none">
        {HOST_ICONS[option.icon]}
      </div>
      <p className="mt-6 font-geist-mono text-xs leading-none tracking-wider text-gray-50 uppercase">
        {option.eyebrow}
      </p>
      <h3
        id={headingId}
        className="mt-3 text-xl leading-snug font-medium tracking-tight text-foreground"
      >
        {option.title}
      </h3>
      <p className="mt-2 text-base leading-normal text-gray-60">
        {option.description}
      </p>
      <ul className="mt-6 mb-8 flex flex-col gap-3 text-sm leading-5 text-gray-80">
        {option.features.map((feature) => (
          <Feature key={feature.label} {...feature} />
        ))}
      </ul>
      <div className="mt-auto">
        <HostCta option={option} />
      </div>
    </article>
  )
}

export default HostCard
