import type { ReactNode } from "react"
import Image from "next/image"
import type { IMultiTenancyFeature } from "@/data/pages/usecase-multi-tenancy"

import { cn } from "@/lib/utils"

import {
  ActionButton,
  CONTAINER,
  DESCRIPTION,
  HEADING,
  TitleLines,
} from "./shared"

/**
 * A 480px copy column and a 736px illustration, 64px apart, used by the
 * Inbox, preferences, branding, providers, and monitoring sections
 * (`82956-942` to `82957-1065`). The columns keep their 1280px ratios below
 * xl; phones and tablets stack the copy over the illustration.
 */
export function FeatureSplit({
  feature,
  illustrationSlot,
}: {
  feature: IMultiTenancyFeature
  /** Live mockup in place of the static illustration. */
  illustrationSlot?: ReactNode
}) {
  const { id, illustration } = feature
  const caption = illustration?.caption ?? feature.caption
  const titleId = `multi-tenancy-${id}-title`

  return (
    <section aria-labelledby={titleId}>
      <div
        className={cn(
          CONTAINER,
          "flex flex-col gap-10 md:gap-12 lg:items-start lg:justify-between lg:gap-0",
          feature.illustrationSide === "left"
            ? "lg:flex-row-reverse"
            : "lg:flex-row"
        )}
      >
        <div className="flex flex-col items-start lg:w-[37.5%] lg:shrink-0">
          {/* Figma lets the longest lines run past the 480px column. */}
          <h2 id={titleId} className={cn(HEADING, "xl:whitespace-nowrap")}>
            <TitleLines lines={feature.titleLines} breakFrom="xl" />
          </h2>
          <p className={cn(DESCRIPTION, "mt-5 lg:max-w-117.5")}>
            {feature.description}
          </p>

          {feature.action && (
            <ActionButton
              action={feature.action}
              className="mt-8 md:mt-10"
              section={id}
              variant="secondary"
            />
          )}

          {feature.rows && (
            <ul className="mt-8 flex w-full flex-col md:mt-10" role="list">
              {feature.rows.map((row, index) => (
                <li
                  key={row.title}
                  className={cn(
                    "flex items-start gap-4 md:gap-5",
                    index > 0 && "mt-3.5 border-t border-gray-20 pt-3.25"
                  )}
                >
                  <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/6">
                    <Image
                      alt=""
                      aria-hidden
                      className="size-5"
                      src={row.icon}
                    />
                  </span>
                  <p className="pt-1.5 text-lg leading-[1.4] tracking-tighter text-gray-60 md:max-w-103 md:text-xl">
                    <span className="font-medium text-white">{row.title}</span>{" "}
                    {row.description}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <figure className="w-full lg:w-[57.5%]">
          {illustrationSlot ??
            (illustration && (
              <Image
                alt={illustration.alt}
                className="h-auto w-full"
                src={illustration.src}
                unoptimized
              />
            ))}
          {caption && (
            <figcaption className="mt-4 text-sm leading-[1.4] tracking-tighter text-gray-50">
              {caption}
            </figcaption>
          )}
        </figure>
      </div>
    </section>
  )
}
