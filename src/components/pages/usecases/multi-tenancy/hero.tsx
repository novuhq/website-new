import Image from "next/image"
import { HERO } from "@/data/pages/usecase-multi-tenancy"

import CustomerLogos from "@/components/customer-logos"

import { ActionButton, CONTAINER, TitleLines } from "./shared"

/**
 * Hero `82955-907`. The 1280x480 plate `82955-924` sits 64px under the
 * buttons and 80px above the logo strip. The "One Novu project" pill is live
 * text centred on the plate at y352. Phones swap in a vertical
 * recomposition of the same layers.
 */
export function MultiTenancyHero() {
  const { illustration } = HERO

  return (
    <section
      aria-labelledby="multi-tenancy-hero-title"
      className="pt-12 md:pt-16 lg:pt-27"
    >
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-5 text-center md:px-8 lg:max-w-261">
        <h1
          id="multi-tenancy-hero-title"
          className="text-4xl leading-[1.04] font-normal tracking-plus-tight text-white md:text-5xl lg:text-[3.5rem] xl:text-[4rem]"
        >
          <TitleLines lines={HERO.titleLines} />
        </h1>
        <p className="mt-4.5 max-w-180 text-base leading-normal tracking-tighter text-white/80 md:mt-6 md:text-lg">
          {HERO.description}
        </p>
        <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row md:mt-10">
          <ActionButton
            action={HERO.primaryAction}
            section="hero"
            variant="primary"
          />
          <ActionButton
            action={HERO.secondaryAction}
            section="hero"
            variant="secondary"
          />
        </div>
      </div>

      <div className={CONTAINER}>
        <div className="relative mx-auto mt-10 aspect-[1120/1720] w-full max-w-104 md:mt-16 md:aspect-[1280/480] md:max-w-none">
          <picture className="absolute inset-0 block size-full">
            <source
              media="(width < 48rem)"
              srcSet={illustration.mobile.src}
              width={illustration.mobile.width}
              height={illustration.mobile.height}
            />
            <Image
              alt={illustration.alt}
              className="object-cover"
              fill
              loading="eager"
              unoptimized
              src={illustration.src}
            />
          </picture>
          {/* Sits under the sphere: y352 of 480 on the plate, just above the tenant cards
              on the phone recomposition. */}
          <p
            aria-hidden
            className="absolute top-[56.5%] left-1/2 -translate-x-1/2 scale-70 rounded-lg border border-white/16 bg-gray-1 px-5 py-2.5 text-[15px] leading-[1.2] font-medium tracking-[-0.01em] whitespace-nowrap text-white md:top-[73.33%] md:scale-75 lg:scale-100"
          >
            {HERO.pill}
          </p>
        </div>
      </div>

      <CustomerLogos className="mt-12 md:mt-16 xl:mt-20" />
    </section>
  )
}
