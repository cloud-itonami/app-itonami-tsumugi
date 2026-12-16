import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objInstitutionalPowerNode = defineObject({
  apiName: "InstitutionalPowerNode",
  displayName: "Institutional Power Node",
  pluralDisplayName: "Institutional Power Nodes",
  description: "A node in the institutional power graph representing an organization, agency, or structural entity within the itonami observatory scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    institutionName: str(),
    institutionType: str(),
    influenceWeight: dbl(),
    scaleTier: str(),
    lastObservedAt: ts(),
    isActive: bool(),
    reportId: str(),
    postId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInfluenceEvent = defineObject({
  apiName: "InfluenceEvent",
  displayName: "Influence Event",
  pluralDisplayName: "Influence Events",
  description: "A discrete event in the influence-history stream capturing a change in information flow or institutional interaction.",
  primaryKeyPropertyApiName: "eventId",
  titlePropertyApiName: "eventId",
  implementsInterfaces: interfaceMapping,
  properties: {
    eventId: str(),
    sourceNodeId: str(),
    targetNodeId: str(),
    eventCategory: str(),
    magnitude: dbl(),
    occurredAt: ts(),
    isVerified: bool(),
    entityId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScaleMetric = defineObject({
  apiName: "ScaleMetric",
  displayName: "Scale Metric",
  pluralDisplayName: "Scale Metrics",
  description: "A computed metric representing the scale and reach of an institutional power node or influence pathway.",
  primaryKeyPropertyApiName: "metricId",
  titlePropertyApiName: "metricId",
  implementsInterfaces: interfaceMapping,
  properties: {
    metricId: str(),
    nodeId: str(),
    reachCount: int(),
    depthLevel: int(),
    coverageRatio: dbl(),
    computedAt: ts(),
    isStale: bool(),
    entityId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeclaredBanner = defineObject({
  apiName: "DeclaredBanner",
  displayName: "Declared Banner",
  pluralDisplayName: "Declared Banners",
  description: "A published banner declaration within the tsumugi observatory, representing a formal statement or disclosure.",
  primaryKeyPropertyApiName: "bannerId",
  titlePropertyApiName: "bannerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bannerId: str(),
    bannerText: str(),
    declaringNodeId: str(),
    publishedAt: ts(),
    isActive: bool(),
    entityId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageReport = defineObject({
  apiName: "CoverageReport",
  displayName: "Coverage Report",
  pluralDisplayName: "Coverage Reports",
  description: "An aggregated report summarizing institutional coverage and information flow across the observatory scope.",
  primaryKeyPropertyApiName: "reportId",
  titlePropertyApiName: "reportId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reportId: str(),
    reportTitle: str(),
    totalNodesObserved: int(),
    totalInfluenceEvents: int(),
    aggregateCoverageRatio: dbl(),
    generatedAt: ts(),
    isPublished: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A social media post ingested from ATProto institutional feeds for influence analysis.",
  primaryKeyPropertyApiName: "postId",
  titlePropertyApiName: "postId",
  implementsInterfaces: interfaceMapping,
  properties: {
    postId: str(),
    postContent: str(),
    authorNodeId: str(),
    postedAt: ts(),
    isFlagged: bool(),
    flagReason: str(),
    ingestedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkInstitutionalPowerNodeHasInfluenceEvent = defineLink({
  apiName: "institutionalPowerNodeHasInfluenceEvent",
  one: {
    object: objInstitutionalPowerNode,
    metadata: {
      apiName: "influenceEvents",
      displayName: "influenceEvents",
      pluralDisplayName: "influenceEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInfluenceEvent,
    metadata: {
      apiName: "sourceNode",
      displayName: "sourceNode",
      pluralDisplayName: "sourceNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInstitutionalPowerNodeHasScaleMetric = defineLink({
  apiName: "institutionalPowerNodeHasScaleMetric",
  one: {
    object: objInstitutionalPowerNode,
    metadata: {
      apiName: "scaleMetrics",
      displayName: "scaleMetrics",
      pluralDisplayName: "scaleMetrics",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScaleMetric,
    metadata: {
      apiName: "node",
      displayName: "node",
      pluralDisplayName: "node",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInstitutionalPowerNodeDeclaredBanner = defineLink({
  apiName: "institutionalPowerNodeDeclaredBanner",
  one: {
    object: objInstitutionalPowerNode,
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
      apiName: "declaringNode",
      displayName: "declaringNode",
      pluralDisplayName: "declaringNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoverageReportCoversInstitutionalPowerNode = defineLink({
  apiName: "coverageReportCoversInstitutionalPowerNode",
  one: {
    object: objCoverageReport,
    metadata: {
      apiName: "coveredNodes",
      displayName: "coveredNodes",
      pluralDisplayName: "coveredNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInstitutionalPowerNode,
    metadata: {
      apiName: "report",
      displayName: "report",
      pluralDisplayName: "report",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "reportId",
});

export const linkSocialPostAuthoredByInstitutionalPowerNode = defineLink({
  apiName: "socialPostAuthoredByInstitutionalPowerNode",
  one: {
    object: objSocialPost,
    metadata: {
      apiName: "authoredPosts",
      displayName: "authoredPosts",
      pluralDisplayName: "authoredPosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInstitutionalPowerNode,
    metadata: {
      apiName: "authorNode",
      displayName: "authorNode",
      pluralDisplayName: "authorNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "postId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "tsumugiInfluenceObservatoryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "tsumugiInfluenceObservatoryGovernedRecords",
      displayName: "tsumugiInfluenceObservatoryGovernedRecords",
      pluralDisplayName: "tsumugiInfluenceObservatoryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInstitutionalPowerNode,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "tsumugiInfluenceObservatoryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "tsumugiInfluenceObservatoryDomainItems",
      displayName: "tsumugiInfluenceObservatoryDomainItems",
      pluralDisplayName: "tsumugiInfluenceObservatoryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInstitutionalPowerNode,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIngestInfluenceEvent = defineCreateObjectAction({
  objectType: objInfluenceEvent,
  apiName: "ingest-influence-event",
  displayName: "Ingest Influence Event",
  description: "Ingest a new influence event from the ATProto institutional feed into the observatory.",
  status: "active",
  parameterConfiguration: {
    eventId: reqStr(),
    sourceNodeId: reqStr(),
    targetNodeId: reqStr(),
    eventCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAnalyzeScaleMetrics = defineCreateObjectAction({
  objectType: objScaleMetric,
  apiName: "analyze-scale-metrics",
  displayName: "Analyze Scale Metrics",
  description: "Recompute scale metrics for an institutional power node based on current influence graph state.",
  status: "active",
  parameterConfiguration: {
    metricId: reqStr(),
    nodeId: reqStr(),
    reachCount: reqInt(),
    depthLevel: reqInt(),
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
  description: "Publish a declared banner after validation digest verification passes.",
  status: "active",
  parameterConfiguration: {
    bannerId: reqStr(),
    bannerText: reqStr(),
    declaringNodeId: reqStr(),
    publishedAt: reqTs(),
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
  description: "Generate an aggregated coverage report across all observed institutional power nodes.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    reportTitle: reqStr(),
    totalNodesObserved: reqInt(),
    totalInfluenceEvents: reqInt(),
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
  description: "Flag a social post for review based on institutional influence analysis criteria.",
  status: "active",
  parameterConfiguration: {
    postId: reqStr(),
    postContent: reqStr(),
    authorNodeId: reqStr(),
    postedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
