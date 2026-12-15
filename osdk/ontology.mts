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
  description: "Common governed interface for cloud-itonami/app-itonami-mitate-pwa under ADR-2608130100 and ADR-0093.",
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

export const objMitateAdvisorySession = defineObject({
  apiName: "MitateAdvisorySession",
  displayName: "Advisory Session",
  pluralDisplayName: "Advisory Sessions",
  description: "A single patient-facing triage session through the mitate PWA for chronic nasal congestion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionTimestamp: ts(),
    symptomDurationDays: int(),
    triageResult: str(),
    advisoryTier: str(),
    isEmergencyFlagged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCongestionCondition = defineObject({
  apiName: "CongestionCondition",
  displayName: "Congestion Condition",
  pluralDisplayName: "Congestion Conditions",
  description: "One of the five chronic nasal congestion conditions in the mitate triage taxonomy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    conditionCode: str(),
    conditionLabelJa: str(),
    severityRange: str(),
    isSelfCareEligible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhaseGateAttestation = defineObject({
  apiName: "PhaseGateAttestation",
  displayName: "Phase Gate Attestation",
  pluralDisplayName: "Phase Gate Attestations",
  description: "A formal attestation required to unlock the R1 deployment phase gate for the mitate PWA.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateKey: str(),
    attestedAt: ts(),
    requiredMultisigCount: int(),
    currentAttestationCount: int(),
    isSatisfied: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDisclaimerArtifact = defineObject({
  apiName: "DisclaimerArtifact",
  displayName: "Disclaimer Artifact",
  pluralDisplayName: "Disclaimer Artifacts",
  description: "A versioned disclaimer document or text block used in the mitate PWA advisory flow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactType: str(),
    contentHash: str(),
    mdCoSignCount: int(),
    lastModifiedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEmergencyBypassRule = defineObject({
  apiName: "EmergencyBypassRule",
  displayName: "Emergency Bypass Rule",
  pluralDisplayName: "Emergency Bypass Rules",
  description: "A rule governing emergency keyword detection and mandatory bypass behavior in the advisory flow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    keywordPattern: str(),
    bypassAction: str(),
    isImmutable: bool(),
    specialistAttestationCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPricingTier = defineObject({
  apiName: "PricingTier",
  displayName: "Pricing Tier",
  pluralDisplayName: "Pricing Tiers",
  description: "A pricing configuration record for the mitate advisory service tiers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tierName: str(),
    monthlyAmount: dbl(),
    isFreeTier: bool(),
    effectiveFrom: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSessionTriageCondition = defineLink({
  apiName: "sessionTriageCondition",
  one: {
    object: objMitateAdvisorySession,
    metadata: {
      apiName: "triageConditions",
      displayName: "triageConditions",
      pluralDisplayName: "triageConditions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCongestionCondition,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionDisclaimerShown = defineLink({
  apiName: "sessionDisclaimerShown",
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
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConditionEmergencyRule = defineLink({
  apiName: "conditionEmergencyRule",
  one: {
    object: objCongestionCondition,
    metadata: {
      apiName: "bypassRules",
      displayName: "bypassRules",
      pluralDisplayName: "bypassRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmergencyBypassRule,
    metadata: {
      apiName: "conditions",
      displayName: "conditions",
      pluralDisplayName: "conditions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseGateDisclaimer = defineLink({
  apiName: "phaseGateDisclaimer",
  one: {
    object: objPhaseGateAttestation,
    metadata: {
      apiName: "gatedDisclaimerArtifacts",
      displayName: "gatedDisclaimerArtifacts",
      pluralDisplayName: "gatedDisclaimerArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisclaimerArtifact,
    metadata: {
      apiName: "phaseGates",
      displayName: "phaseGates",
      pluralDisplayName: "phaseGates",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionPricingTier = defineLink({
  apiName: "sessionPricingTier",
  one: {
    object: objMitateAdvisorySession,
    metadata: {
      apiName: "pricingTiers",
      displayName: "pricingTiers",
      pluralDisplayName: "pricingTiers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPricingTier,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionInitiateAdvisorySession = defineCreateObjectAction({
  objectType: objMitateAdvisorySession,
  apiName: "initiate-advisory-session",
  displayName: "Initiate Advisory Session",
  description: "Creates a new advisory session record when a patient begins the nasal congestion triage flow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionTimestamp: reqTs(),
    symptomDurationDays: reqInt(),
    triageResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagEmergencyKeyword = defineCreateObjectAction({
  objectType: objMitateAdvisorySession,
  apiName: "flag-emergency-keyword",
  displayName: "Flag Emergency Keyword",
  description: "Marks a session as emergency-flagged when emergency keywords are detected, triggering mandatory bypass.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionTimestamp: reqTs(),
    symptomDurationDays: reqInt(),
    triageResult: reqStr(),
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
  description: "Logs a multisig attestation against a specific R1 phase gate requirement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateKey: reqStr(),
    attestedAt: reqTs(),
    requiredMultisigCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateDisclaimerVersion = defineCreateObjectAction({
  objectType: objDisclaimerArtifact,
  apiName: "activate-disclaimer-version",
  displayName: "Activate Disclaimer Version",
  description: "Marks a disclaimer artifact as the currently active version for advisory display.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactType: reqStr(),
    contentHash: reqStr(),
    mdCoSignCount: reqInt(),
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
  description: "Updates the severity band classification for a nasal congestion condition entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    conditionCode: reqStr(),
    conditionLabelJa: reqStr(),
    severityRange: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
