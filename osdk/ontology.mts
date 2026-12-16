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

export const objMitateAdvisorySession = defineObject({
  apiName: "MitateAdvisorySession",
  displayName: "Advisory Session",
  pluralDisplayName: "Advisory Sessions",
  description: "A patient-facing triage advisory session for chronic nasal congestion 5-condition routing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionStatus: str(),
    triageConditionCode: str(),
    advisoryTier: str(),
    startedAt: ts(),
    completedAt: ts(),
    isEmergencyEscalated: bool(),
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

export const objDisclaimerArtifact = defineObject({
  apiName: "DisclaimerArtifact",
  displayName: "Disclaimer Artifact",
  pluralDisplayName: "Disclaimer Artifacts",
  description: "Versioned medical disclaimer artifact governing patient-facing advisory content.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    versionLabel: str(),
    isActive: bool(),
    mdCoSignRequired: bool(),
    publishedAt: ts(),
    contentDigest: str(),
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

export const objEmergencyBypassRule = defineObject({
  apiName: "EmergencyBypassRule",
  displayName: "Emergency Bypass Rule",
  pluralDisplayName: "Emergency Bypass Rules",
  description: "Rule governing emergency keyword detection and bypass activation for patient safety.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    keywordPattern: str(),
    bypassEnabled: bool(),
    specialistRequired: bool(),
    lastAttestedAt: ts(),
    falseNegativeTestCount: int(),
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

export const objPricingTier = defineObject({
  apiName: "PricingTier",
  displayName: "Pricing Tier",
  pluralDisplayName: "Pricing Tiers",
  description: "Advisory pricing tier definition for the mitate self-care advisory service.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tierName: str(),
    monthlyPriceYen: dbl(),
    isFreeTier: bool(),
    maxSessionsPerDay: int(),
    effectiveFrom: ts(),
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

export const objCongestionCondition = defineObject({
  apiName: "CongestionCondition",
  displayName: "Congestion Condition",
  pluralDisplayName: "Congestion Conditions",
  description: "One of the five chronic nasal congestion triage conditions tracked by the advisory system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    conditionCode: str(),
    conditionLabelJa: str(),
    severityLevel: int(),
    isEmergencyFlagged: bool(),
    lastUpdatedAt: ts(),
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

export const objPhaseGateAttestation = defineObject({
  apiName: "PhaseGateAttestation",
  displayName: "Phase Gate Attestation",
  pluralDisplayName: "Phase Gate Attestations",
  description: "Council-level multisig attestation required to unlock a deployment phase gate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateName: str(),
    attestorLevel: int(),
    multisigCount: int(),
    isApproved: bool(),
    attestedAt: ts(),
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

export const linkSessionDisclaimer = defineLink({
  apiName: "sessionDisclaimer",
  one: {
    object: objMitateAdvisorySession,
    metadata: {
      apiName: "disclaimerArtifacts",
      displayName: "disclaimerArtifacts",
      pluralDisplayName: "disclaimerArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisclaimerArtifact,
    metadata: {
      apiName: "advisorySessions",
      displayName: "advisorySessions",
      pluralDisplayName: "advisorySessions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionCongestionCondition = defineLink({
  apiName: "sessionCongestionCondition",
  one: {
    object: objMitateAdvisorySession,
    metadata: {
      apiName: "congestionConditions",
      displayName: "congestionConditions",
      pluralDisplayName: "congestionConditions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCongestionCondition,
    metadata: {
      apiName: "advisorySessions",
      displayName: "advisorySessions",
      pluralDisplayName: "advisorySessions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCongestionConditionEmergencyRule = defineLink({
  apiName: "congestionConditionEmergencyRule",
  one: {
    object: objCongestionCondition,
    metadata: {
      apiName: "emergencyBypassRules",
      displayName: "emergencyBypassRules",
      pluralDisplayName: "emergencyBypassRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmergencyBypassRule,
    metadata: {
      apiName: "congestionConditions",
      displayName: "congestionConditions",
      pluralDisplayName: "congestionConditions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseGateAttestationDisclaimer = defineLink({
  apiName: "phaseGateAttestationDisclaimer",
  one: {
    object: objPhaseGateAttestation,
    metadata: {
      apiName: "disclaimerArtifacts",
      displayName: "disclaimerArtifacts",
      pluralDisplayName: "disclaimerArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisclaimerArtifact,
    metadata: {
      apiName: "phaseGateAttestations",
      displayName: "phaseGateAttestations",
      pluralDisplayName: "phaseGateAttestations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPricingTierSession = defineLink({
  apiName: "pricingTierSession",
  one: {
    object: objPricingTier,
    metadata: {
      apiName: "advisorySessions",
      displayName: "advisorySessions",
      pluralDisplayName: "advisorySessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMitateAdvisorySession,
    metadata: {
      apiName: "pricingTiers",
      displayName: "pricingTiers",
      pluralDisplayName: "pricingTiers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "mitatePwaSelfCareAdvisoryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "mitatePwaSelfCareAdvisoryGovernedRecords",
      displayName: "mitatePwaSelfCareAdvisoryGovernedRecords",
      pluralDisplayName: "mitatePwaSelfCareAdvisoryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMitateAdvisorySession,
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
  apiName: "mitatePwaSelfCareAdvisoryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "mitatePwaSelfCareAdvisoryDomainItems",
      displayName: "mitatePwaSelfCareAdvisoryDomainItems",
      pluralDisplayName: "mitatePwaSelfCareAdvisoryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMitateAdvisorySession,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionActivateDisclaimerVersion = defineCreateObjectAction({
  objectType: objDisclaimerArtifact,
  apiName: "activate-disclaimer-version",
  displayName: "Activate Disclaimer Version",
  description: "Activate a specific disclaimer artifact version, requiring MD co-sign if mandated.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    versionLabel: reqStr(),
    isActive: reqBool(),
    mdCoSignRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagEmergencyKeyword = defineCreateObjectAction({
  objectType: objEmergencyBypassRule,
  apiName: "flag-emergency-keyword",
  displayName: "Flag Emergency Keyword",
  description: "Flag an emergency keyword pattern for immediate bypass activation review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    keywordPattern: reqStr(),
    bypassEnabled: reqBool(),
    specialistRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateAdvisorySession = defineCreateObjectAction({
  objectType: objMitateAdvisorySession,
  apiName: "initiate-advisory-session",
  displayName: "Initiate Advisory Session",
  description: "Create and start a new patient-facing triage advisory session.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionStatus: reqStr(),
    triageConditionCode: reqStr(),
    advisoryTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordPhaseGateAttestation = defineCreateObjectAction({
  objectType: objPhaseGateAttestation,
  apiName: "record-phase-gate-attestation",
  displayName: "Record Phase Gate Attestation",
  description: "Record a Council-level multisig attestation for a deployment phase gate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateName: reqStr(),
    attestorLevel: reqInt(),
    multisigCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateCongestionConditionSeverity = defineCreateObjectAction({
  objectType: objCongestionCondition,
  apiName: "update-congestion-condition-severity",
  displayName: "Update Congestion Condition Severity",
  description: "Update the severity level of a chronic nasal congestion triage condition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    conditionCode: reqStr(),
    conditionLabelJa: reqStr(),
    severityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivatePricingTier = defineCreateObjectAction({
  objectType: objPricingTier,
  apiName: "deactivate-pricing-tier",
  displayName: "Deactivate Pricing Tier",
  description: "Deactivate a pricing tier to prevent new advisory sessions from being created under it.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tierName: reqStr(),
    monthlyPriceYen: reqDbl(),
    isFreeTier: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
