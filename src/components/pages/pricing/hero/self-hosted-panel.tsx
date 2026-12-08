import type {
  IPricingHeroSelfHosted,
  IPricingHeroSpec,
} from "@/data/pages/pricing/hero"
import AwsLogo from "@/svgs/pages/pricing/hero/aws.inline.svg"
import AzureLogo from "@/svgs/pages/pricing/hero/azure.inline.svg"
import GcpLogo from "@/svgs/pages/pricing/hero/gcp.inline.svg"
import HelmLogo from "@/svgs/pages/pricing/hero/helm.inline.svg"
import K8sLogo from "@/svgs/pages/pricing/hero/k8s.inline.svg"
import OnPremIcon from "@/svgs/pages/pricing/hero/on-prem.inline.svg"
import TopologyIcon from "@/svgs/pages/pricing/hero/topology.inline.svg"
import YourDataIcon from "@/svgs/pages/pricing/hero/your-data.inline.svg"

import { cn } from "@/lib/utils"
import BookADemoSchedulingButton from "@/components/pages/book-a-demo/scheduling-button"

export const SPEC_ICONS: Record<
  IPricingHeroSpec["values"][number]["icon"],
  typeof AwsLogo
> = {
  aws: AwsLogo,
  gcp: GcpLogo,
  azure: AzureLogo,
  "on-prem": OnPremIcon,
  k8s: K8sLogo,
  helm: HelmLogo,
  topology: TopologyIcon,
  "your-data": YourDataIcon,
}

// Logos sit in a 16px slot, line icons in a 14px one, as in the design.
export const LINE_ICONS = new Set<string>(["on-prem", "topology", "your-data"])

// Inner rules are a step quieter than the panel's outer line.
const SPEC_LINE = "border-[#1c1d22]"

interface ISelfHostedPanelProps {
  className?: string
  content: IPricingHeroSelfHosted
}

/** Enterprise on your own infrastructure, with the facts that decide it. */
function SelfHostedPanel({ className, content }: ISelfHostedPanelProps) {
  const { eyebrow, title, titleMuted, cta, specs } = content

  return (
    <section
      className={cn(
        "pricing-hero-card magic-bento-card flex flex-col overflow-hidden rounded-xl border xl:flex-row",
        className
      )}
      aria-labelledby="pricing-self-hosted-heading"
    >
      <div className="flex flex-col items-start gap-8 px-6 py-8 md:pl-9 xl:h-56 xl:flex-1 xl:justify-between xl:gap-0">
        <div className="flex flex-col gap-3">
          <p className="font-geist-mono text-xs leading-[1.25] text-gray-50 uppercase">
            {eyebrow}
          </p>
          <h2
            id="pricing-self-hosted-heading"
            className="text-2xl leading-[1.15] font-normal tracking-[-0.03em] text-foreground md:text-[1.75rem]"
          >
            {title}
            <span className="block text-gray-50">{titleMuted}</span>
          </h2>
        </div>
        <BookADemoSchedulingButton
          variant="secondary"
          size="lg"
          clickLocation="pricing_self_hosted"
          clickText="book_a_meeting"
          source="pricing_self_hosted"
        >
          {cta}
        </BookADemoSchedulingButton>
      </div>

      <dl
        className={cn(
          "grid border-t md:grid-cols-2 xl:w-165 xl:shrink-0 xl:grid-cols-[25rem_16.25rem] xl:border-t-0",
          SPEC_LINE
        )}
      >
        {specs.map((spec, index) => (
          <div
            key={spec.label}
            className={cn(
              "flex flex-col justify-center gap-2.5 py-5.5 pr-4 pl-6 md:min-h-28",
              SPEC_LINE,
              // Rules between cells: stacked on mobile, a 2x2 grid from md.
              index > 0 && "border-t",
              index % 2 === 1 && "md:border-l",
              index < 2 && "md:border-t-0",
              "xl:border-l"
            )}
          >
            <dt className="font-geist-mono text-[0.6875rem] leading-[1.25] tracking-[0.055em] text-gray-50 uppercase">
              {spec.label}
            </dt>
            <dd className="flex flex-wrap items-center gap-x-3 gap-y-2">
              {spec.values.map(({ label, icon }) => {
                const Icon = SPEC_ICONS[icon]

                return (
                  <span
                    key={label}
                    className="flex items-center gap-2 text-[0.8125rem] leading-[1.25] text-[#e4e4e7]"
                  >
                    <span
                      className={cn(
                        "flex shrink-0 items-center justify-center",
                        LINE_ICONS.has(icon) ? "size-3.5" : "size-4"
                      )}
                    >
                      <Icon aria-hidden />
                    </span>
                    {label}
                  </span>
                )
              })}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default SelfHostedPanel
