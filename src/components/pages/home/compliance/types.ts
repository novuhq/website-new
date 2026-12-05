import type {
  CERTIFICATION_SEALS,
  DEPLOYMENT_ICONS,
  FEATURE_ICONS,
  REGION_FLAGS,
} from "./constants"

export type TComplianceFeatureKey = keyof typeof FEATURE_ICONS
export type TComplianceDeploymentKey = keyof typeof DEPLOYMENT_ICONS
export type TCertification = keyof typeof CERTIFICATION_SEALS
export type TRegionCode = keyof typeof REGION_FLAGS

export interface IComplianceFeature {
  /** Also links the cell to the trust core's glyph on hover. */
  icon: TComplianceFeatureKey
  title: string
  description: string
}

export interface IComplianceDeployment {
  key: TComplianceDeploymentKey
  title: string
  summary: string
}

export interface IComplianceStat {
  value: number
  decimals: number
  suffix: string
  label: string
}

export interface IComplianceRegion {
  code: TRegionCode
  name: string
}

export interface IComplianceRegions {
  everyPlan: readonly IComplianceRegion[]
  enterprise: readonly IComplianceRegion[]
}

export interface IComplianceProps {
  className?: string
  eyebrow: string
  title: string
  description: string
  certifications: readonly TCertification[]
  regions: IComplianceRegions
  features: readonly IComplianceFeature[]
  deployments: readonly IComplianceDeployment[]
  stats: {
    messages: IComplianceStat
    stars: { label: string }
    contributors: IComplianceStat
  }
  githubStars: number
}
