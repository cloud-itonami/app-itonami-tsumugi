import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-tsumugi under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objInstitutionalPower = defineObject({
  apiName: "InstitutionalPower",
  displayName: "Institutional Power",
  pluralDisplayName: "Institutional Powers",
  description: "A public institution or organizational structure whose power position is tracked in the observatory.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    institutionName: str(),
    institutionType: str(),
    powerLevel: int(),
    activeSince: ts(),
    isCurrentlyActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInfluenceHistory = defineObject({
  apiName: "InfluenceHistory",
  displayName: "Influence History",
  pluralDisplayName: "Influence Historys",
  description: "A record of influence events or patterns associated with institutional actors over time.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    influenceSource: str(),
    influenceTarget: str(),
    influenceWeight: dbl(),
    occurredAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScaleObservation = defineObject({
  apiName: "ScaleObservation",
  displayName: "Scale Observation",
  pluralDisplayName: "Scale Observations",
  description: "A measurement of scale metrics for institutional structures or information networks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    observedEntityId: str(),
    scaleMetric: str(),
    scaleValue: dbl(),
    observedAt: ts(),
    isAnomalous: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeclaredBanner = defineObject({
  apiName: "DeclaredBanner",
  displayName: "Declared Banner",
  pluralDisplayName: "Declared Banners",
  description: "A publicly declared banner or statement of position by an institution or actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bannerText: str(),
    declaringEntityId: str(),
    declaredAt: ts(),
    isRetracted: bool(),
    bannerCategory: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A social media post tracked through the state machine for influence analysis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postContent: str(),
    authorEntityId: str(),
    postedAt: ts(),
    engagementScore: dbl(),
    isFlagged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageReport = defineObject({
  apiName: "CoverageReport",
  displayName: "Coverage Report",
  pluralDisplayName: "Coverage Reports",
  description: "An aggregated coverage report summarizing observatory findings across institutions and influence patterns.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportTitle: str(),
    generatedAt: ts(),
    institutionCount: int(),
    influenceEventCount: int(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkInstitutionHasInfluenceHistory = defineLink({
  apiName: "institutionHasInfluenceHistory",
  one: {
    object: objInstitutionalPower,
    metadata: {
      apiName: "influenceHistoryRecords",
      displayName: "influenceHistoryRecords",
      pluralDisplayName: "influenceHistoryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInfluenceHistory,
    metadata: {
      apiName: "sourceInstitution",
      displayName: "sourceInstitution",
      pluralDisplayName: "sourceInstitution",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInstitutionHasScaleObservation = defineLink({
  apiName: "institutionHasScaleObservation",
  one: {
    object: objInstitutionalPower,
    metadata: {
      apiName: "scaleObservations",
      displayName: "scaleObservations",
      pluralDisplayName: "scaleObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScaleObservation,
    metadata: {
      apiName: "observedInstitution",
      displayName: "observedInstitution",
      pluralDisplayName: "observedInstitution",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInstitutionDeclaredBanner = defineLink({
  apiName: "institutionDeclaredBanner",
  one: {
    object: objInstitutionalPower,
    metadata: {
      apiName: "declaredBanners",
      displayName: "declaredBanners",
      pluralDisplayName: "declaredBanners",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeclaredBanner,
    metadata: {
      apiName: "declaringInstitution",
      displayName: "declaringInstitution",
      pluralDisplayName: "declaringInstitution",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSocialPostAuthoredByInstitution = defineLink({
  apiName: "socialPostAuthoredByInstitution",
  one: {
    object: objInstitutionalPower,
    metadata: {
      apiName: "authoredPosts",
      displayName: "authoredPosts",
      pluralDisplayName: "authoredPosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPost,
    metadata: {
      apiName: "authorInstitution",
      displayName: "authorInstitution",
      pluralDisplayName: "authorInstitution",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoverageReportCoversInstitution = defineLink({
  apiName: "coverageReportCoversInstitution",
  one: {
    object: objCoverageReport,
    metadata: {
      apiName: "coveredInstitutions",
      displayName: "coveredInstitutions",
      pluralDisplayName: "coveredInstitutions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInstitutionalPower,
    metadata: {
      apiName: "coveringReport",
      displayName: "coveringReport",
      pluralDisplayName: "coveringReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIngestInfluenceEvent = defineCreateObjectAction({
  objectType: objInfluenceHistory,
  apiName: "ingest-influence-event",
  displayName: "Ingest Influence Event",
  description: "Ingest a new influence event record from an external data source into the observatory.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    influenceSource: reqStr(),
    influenceTarget: reqStr(),
    influenceWeight: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAnalyzeScaleMetrics = defineCreateObjectAction({
  objectType: objScaleObservation,
  apiName: "analyze-scale-metrics",
  displayName: "Analyze Scale Metrics",
  description: "Run scale analysis on observed entities and produce updated scale observation records.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    observedEntityId: reqStr(),
    scaleMetric: reqStr(),
    scaleValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishDeclaredBanner = defineCreateObjectAction({
  objectType: objDeclaredBanner,
  apiName: "publish-declared-banner",
  displayName: "Publish Declared Banner",
  description: "Publish a newly declared banner to the observatory record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bannerText: reqStr(),
    declaringEntityId: reqStr(),
    declaredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateCoverageReport = defineCreateObjectAction({
  objectType: objCoverageReport,
  apiName: "generate-coverage-report",
  displayName: "Generate Coverage Report",
  description: "Aggregate current observatory data into a new coverage report.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportTitle: reqStr(),
    generatedAt: reqTs(),
    institutionCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSocialPost = defineCreateObjectAction({
  objectType: objSocialPost,
  apiName: "flag-social-post",
  displayName: "Flag Social Post",
  description: "Flag a social post for further review based on influence analysis signals.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postContent: reqStr(),
    authorEntityId: reqStr(),
    postedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
