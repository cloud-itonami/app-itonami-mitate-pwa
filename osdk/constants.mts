export const REPO_FULL_NAME = "cloud-itonami/app-itonami-mitate-pwa" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-mitate-pwa-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mitateselfcareadvisory" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMitatePwa" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mitate Self-Care Advisory Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a religious-corp self-care advisory PWA that triages chronic nasal congestion across five conditions with strict disclaimer, emergency-bypass, and phase-gate governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mitate-self-care-advisory-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MitateAdvisorySession": "entityId",
  "CongestionCondition": "entityId",
  "PhaseGateAttestation": "entityId",
  "DisclaimerArtifact": "entityId",
  "EmergencyBypassRule": "entityId",
  "PricingTier": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-advisory-session": {
    "objectType": "MitateAdvisorySession",
    "primaryKey": "entityId"
  },
  "flag-emergency-keyword": {
    "objectType": "MitateAdvisorySession",
    "primaryKey": "entityId"
  },
  "record-phase-gate-attestation": {
    "objectType": "PhaseGateAttestation",
    "primaryKey": "entityId"
  },
  "activate-disclaimer-version": {
    "objectType": "DisclaimerArtifact",
    "primaryKey": "entityId"
  },
  "update-congestion-condition-severity": {
    "objectType": "CongestionCondition",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
