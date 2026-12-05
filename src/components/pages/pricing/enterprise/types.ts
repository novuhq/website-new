import type {
  IComplianceFeature,
  IComplianceRegions,
  TCertification,
} from "@/components/pages/home/compliance/types"

export interface IEnterpriseCallAction {
  label: string
  clickLocation: string
  clickText: string
  /** Passed to the scheduling modal as the lead source. */
  source: string
}

export interface IEnterpriseProps {
  className?: string
  eyebrow: string
  title: string
  description: string
  certifications: readonly TCertification[]
  regions: IComplianceRegions
  /** Four cells, laid out two by two. */
  features: readonly IComplianceFeature[]
  callAction: IEnterpriseCallAction
}
