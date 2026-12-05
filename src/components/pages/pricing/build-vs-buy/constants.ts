import JobComplianceIcon from "@/svgs/pages/pricing/build-vs-buy/job-compliance.inline.svg"
import JobCostIcon from "@/svgs/pages/pricing/build-vs-buy/job-cost.inline.svg"
import JobDelaysIcon from "@/svgs/pages/pricing/build-vs-buy/job-delays.inline.svg"
import JobInboxIcon from "@/svgs/pages/pricing/build-vs-buy/job-inbox.inline.svg"
import JobLogsIcon from "@/svgs/pages/pricing/build-vs-buy/job-logs.inline.svg"
import JobPreferencesIcon from "@/svgs/pages/pricing/build-vs-buy/job-preferences.inline.svg"
import JobProvidersIcon from "@/svgs/pages/pricing/build-vs-buy/job-providers.inline.svg"
import JobTranslationsIcon from "@/svgs/pages/pricing/build-vs-buy/job-translations.inline.svg"

/** One glyph per job, keyed from the data so it can cross to the client. */
export const JOB_ICONS = {
  providers: JobProvidersIcon,
  delays: JobDelaysIcon,
  inbox: JobInboxIcon,
  preferences: JobPreferencesIcon,
  translations: JobTranslationsIcon,
  logs: JobLogsIcon,
  compliance: JobComplianceIcon,
  cost: JobCostIcon,
} as const

/** The Figma export of the thumb points down; the design flips it upright. */
export const FLIPPED_JOB_ICONS: ReadonlySet<string> = new Set(["cost"])

/** Per-row delay of the first-view entrance, in ms. */
export const ROW_STAGGER_MS = 70
