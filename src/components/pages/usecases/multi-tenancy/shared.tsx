import { Geist_Mono } from "next/font/google"

import { ActionButton as BaseActionButton } from "../multi-channel/shared"

// The multi-tenancy page reuses the multi-channel section frame, type scale,
// and Figma line breaks; only the analytics prefix differs.
export {
  CONTAINER,
  DESCRIPTION,
  HEADING,
  TitleLines,
} from "../multi-channel/shared"

/** Code in the API panel, read through `font-geist-mono`. */
export const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-geist-mono",
})

export function ActionButton(
  props: Omit<Parameters<typeof BaseActionButton>[0], "clickLocationPrefix">
) {
  return (
    <BaseActionButton {...props} clickLocationPrefix="usecase_multi_tenancy" />
  )
}

/** Section header: title on the left, copy in a 420px column on the right. */
export const SPLIT_HEADER =
  "flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between lg:gap-12"
