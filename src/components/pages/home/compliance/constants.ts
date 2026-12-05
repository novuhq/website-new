import type { CSSProperties } from "react"
import type { StaticImageData } from "next/image"
// Flags from country-flag-icons (MIT), copied in as static files.
import auFlag from "@/images/flags/au.svg"
import euFlag from "@/images/flags/eu.svg"
import gbFlag from "@/images/flags/gb.svg"
import jpFlag from "@/images/flags/jp.svg"
import krFlag from "@/images/flags/kr.svg"
import sgFlag from "@/images/flags/sg.svg"
import usFlag from "@/images/flags/us.svg"
import aicpaSeal from "@/images/pages/book-a-demo/enterprise-ready/aicpa.svg"
import gdprSeal from "@/images/pages/book-a-demo/enterprise-ready/gdpr.svg"
import hipaaSeal from "@/images/pages/book-a-demo/enterprise-ready/hipaa.svg"
import isoSeal from "@/images/pages/book-a-demo/enterprise-ready/iso.svg"
import {
  Cloud,
  CodeXml,
  Globe,
  KeyRound,
  ScrollText,
  Server,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react"

/** Feature icons, shared by the feature cells and the trust core's glyph swap. */
export const FEATURE_ICONS = {
  certified: ShieldCheck,
  residency: Globe,
  access: KeyRound,
  audit: ScrollText,
} satisfies Record<string, LucideIcon>

/** Seals for the certifications in HOME_COMPLIANCE, keyed by their label. */
export const CERTIFICATION_SEALS = {
  "SOC 2": aicpaSeal,
  "ISO 27001": isoSeal,
  GDPR: gdprSeal,
  HIPAA: hipaaSeal,
} satisfies Record<string, StaticImageData>

/** Flags for the Novu Cloud regions in HOME_COMPLIANCE, keyed by code. */
export const REGION_FLAGS = {
  US: usFlag,
  EU: euFlag,
  UK: gbFlag,
  SG: sgFlag,
  AU: auFlag,
  JP: jpFlag,
  KR: krFlag,
} satisfies Record<string, StaticImageData>

export const DEPLOYMENT_ICONS = {
  cloud: Cloud,
  hybrid: CodeXml,
  "self-hosted": Server,
} satisfies Record<string, LucideIcon>

export const CELL_PADDING = "p-6 md:p-8"

/** Joins the panel's cursor line glow (see MagicBento and compliance.css). */
export const GLOW_CELL = "magic-bento-card"

/**
 * Joins the panel's entrance: the cell's copy rises in after the trust core
 * switches on, in this order (see compliance.css).
 */
export function revealProps(order: number) {
  return {
    "data-reveal-cell": true,
    style: { "--reveal-order": order } as CSSProperties,
  }
}
