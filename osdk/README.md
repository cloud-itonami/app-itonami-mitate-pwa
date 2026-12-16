<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-mitate-pwa — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-mitate-pwa-v1`
- **Display Name**: Mitate Self-Care Advisory Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `mitatePwaSelfCareAdvisoryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `mitatePwaSelfCareAdvisoryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `MitateAdvisorySession` (PK: `entityId`) — A patient-facing triage advisory session for chronic nasal congestion 5-condition routing.
- `DisclaimerArtifact` (PK: `entityId`) — Versioned medical disclaimer artifact governing patient-facing advisory content.
- `EmergencyBypassRule` (PK: `entityId`) — Rule governing emergency keyword detection and bypass activation for patient safety.
- `PricingTier` (PK: `entityId`) — Advisory pricing tier definition for the mitate self-care advisory service.
- `CongestionCondition` (PK: `entityId`) — One of the five chronic nasal congestion triage conditions tracked by the advisory system.
- `PhaseGateAttestation` (PK: `entityId`) — Council-level multisig attestation required to unlock a deployment phase gate.
