"use client"

import Link from "next/link"
import logoBitmex from "@/images/pages/pricing/logos/bitmex.svg"
import logoHemnet from "@/images/pages/pricing/logos/hemnet.svg"
import logoMongodb from "@/images/pages/pricing/logos/mongodb.svg"
import logoSinch from "@/images/pages/pricing/logos/sinch.svg"
import logoUnity from "@/images/pages/pricing/logos/unity.svg"

import { cn } from "@/lib/utils"
import Logos from "@/components/ui/logos"

const HERO_LOGOS = [
  { title: "MongoDB", image: logoMongodb },
  { title: "Unity", image: logoUnity },
  { title: "Sinch", image: logoSinch },
  { title: "Hemnet", image: logoHemnet },
  { title: "Bitmex", image: logoBitmex },
].map(({ title, image }) => ({
  src: image.src,
  alt: title,
  width: image.width,
  height: image.height,
  wrapperClassName: "h-7 w-auto",
  imageClassName: "h-auto w-auto max-h-7 object-contain object-left",
}))

function IntegrationsHeroTrustedBy() {
  return (
    <div className="flex w-full flex-col items-start gap-6">
      <p
        className={cn(
          "text-left text-sm leading-normal font-normal tracking-tight text-gray-7"
        )}
      >
        Trusted by top industry leaders
      </p>
      <Link href="/customers" tabIndex={-1} className="w-full cursor-pointer">
        <div
          className={cn(
            "overflow-hidden",
            "[-webkit-mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]",
            "[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
          )}
        >
          <Logos
            logos={HERO_LOGOS}
            className="mx-0 p-0"
            trackClassName="w-max lg:w-max lg:animate-[logos_15s_linear_infinite] lg:will-change-transform"
            listClassName="gap-12 pr-12 lg:w-max lg:justify-start lg:gap-12 lg:pr-12"
            duplicateListClassName="gap-12 pr-12 lg:flex lg:gap-12 lg:pr-12"
          />
        </div>
      </Link>
    </div>
  )
}

export default IntegrationsHeroTrustedBy
