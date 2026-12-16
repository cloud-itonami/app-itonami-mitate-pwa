export const REPO_FULL_NAME = "cloud-itonami/app-itonami-mitate-pwa" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-mitate-pwa-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mitatepwaselfcareadvisory" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMitatePwa" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mitate Self-Care Advisory Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the mitate-pwa chronic nasal congestion triage advisory PWA, covering advisory sessions, disclaimer artifacts, emergency bypass rules, pricing tiers, congestion conditions, and p" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "mitatePwaSelfCareAdvisoryToRepositoryAnchor",
    "fromObject": "MitateAdvisorySession",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "mitatePwaSelfCareAdvisoryToCanonicalParent",
    "fromObject": "MitateAdvisorySession",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/mitate-pwa-self-care-advisory-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MitateAdvisorySession": "entityId",
  "DisclaimerArtifact": "entityId",
  "EmergencyBypassRule": "entityId",
  "PricingTier": "entityId",
  "CongestionCondition": "entityId",
  "PhaseGateAttestation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "activate-disclaimer-version": {
    "objectType": "DisclaimerArtifact",
    "primaryKey": "entityId"
  },
  "flag-emergency-keyword": {
    "objectType": "EmergencyBypassRule",
    "primaryKey": "entityId"
  },
  "initiate-advisory-session": {
    "objectType": "MitateAdvisorySession",
    "primaryKey": "entityId"
  },
  "record-phase-gate-attestation": {
    "objectType": "PhaseGateAttestation",
    "primaryKey": "entityId"
  },
  "update-congestion-condition-severity": {
    "objectType": "CongestionCondition",
    "primaryKey": "entityId"
  },
  "deactivate-pricing-tier": {
    "objectType": "PricingTier",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
