export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tsumugi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tsumugi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tsumugiobservatory" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTsumugi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tsumugi Observatory" as const;
export const ONTOLOGY_SUMMARY = "Ontology for institutional power, influence-history, scale, and declared-banner observatory mapping public structures and information flow." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tsumugi-observatory-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "InstitutionalPower": "entityId",
  "InfluenceHistory": "entityId",
  "ScaleObservation": "entityId",
  "DeclaredBanner": "entityId",
  "SocialPost": "entityId",
  "CoverageReport": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-influence-event": {
    "objectType": "InfluenceHistory",
    "primaryKey": "entityId"
  },
  "analyze-scale-metrics": {
    "objectType": "ScaleObservation",
    "primaryKey": "entityId"
  },
  "publish-declared-banner": {
    "objectType": "DeclaredBanner",
    "primaryKey": "entityId"
  },
  "generate-coverage-report": {
    "objectType": "CoverageReport",
    "primaryKey": "entityId"
  },
  "flag-social-post": {
    "objectType": "SocialPost",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
