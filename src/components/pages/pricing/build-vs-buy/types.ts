import type { JOB_ICONS } from "./constants"

export type TBuildVsBuyJobIcon = keyof typeof JOB_ICONS

export interface IBuildVsBuyRow {
  /** Also keys the row. */
  icon: TBuildVsBuyJobIcon
  job: string
  /** What a team builds and maintains without Novu. */
  build: string
  /** What Novu gives instead. */
  novu: string
  /** Shows the channel marks after the Novu copy. */
  hasChannelLogos?: boolean
}

export interface IBuildVsBuyColumns {
  job: string
  build: string
  novu: string
}

export interface IBuildVsBuyProps {
  className?: string
  title: string
  subtitle: string
  description: string
  /** Margin note beside the first row, one entry per line. */
  annotation: readonly string[]
  columns: IBuildVsBuyColumns
  /** Visually hidden context for the x and check marks. */
  srLabels: { build: string; novu: string }
  rows: readonly IBuildVsBuyRow[]
  /** The tally under the table; the count is the number of rows. */
  tallyLabel: string
}
