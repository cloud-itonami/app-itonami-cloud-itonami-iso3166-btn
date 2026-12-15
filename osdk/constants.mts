export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-btn" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.btnmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Btn" as const;
export const ONTOLOGY_DISPLAY_NAME = "Bhutan Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Kingdom of Bhutan (BTN) public-sector market-entry and procurement compliance governance, covering operator registration, filing lifecycle, jurisdiction assessment, and audit-ledger commi" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/btn-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OperatorEntity": "entityId",
  "FilingRecord": "filingId",
  "JurisdictionAssessment": "assessmentId",
  "AuditLedgerEntry": "ledgerEntryId",
  "EngagementAgreement": "engagementId",
  "StatuteProvision": "provisionId"
} as const;
export const ACTION_BINDINGS = {
  "register-operator-entity": {
    "objectType": "OperatorEntity",
    "primaryKey": "entityId"
  },
  "submit-regulatory-filing": {
    "objectType": "FilingRecord",
    "primaryKey": "filingId"
  },
  "approve-held-filing": {
    "objectType": "FilingRecord",
    "primaryKey": "filingId"
  },
  "commit-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "verify-statute-provision": {
    "objectType": "StatuteProvision",
    "primaryKey": "provisionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
