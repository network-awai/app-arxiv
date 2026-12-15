export const REPO_FULL_NAME = "network-awai/app-arxiv" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-arxiv-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.arxivpaperpipeline" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppArxiv" as const;
export const ONTOLOGY_DISPLAY_NAME = "ArXiv Paper Pipeline Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing arXiv paper submissions, validation pipelines, and AIUEOS artifact provenance tracking." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/arxiv-paper-pipeline-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ResearchPaper": "paperId",
  "ValidationRun": "runId",
  "AiueosArtifact": "artifactId",
  "SubmissionJob": "jobId",
  "MigrationRecord": "migrationId"
} as const;
export const ACTION_BINDINGS = {
  "submit-paper-to-arxiv": {
    "objectType": "SubmissionJob",
    "primaryKey": "jobId"
  },
  "run-validation-pipeline": {
    "objectType": "ValidationRun",
    "primaryKey": "runId"
  },
  "publish-aiueos-artifact": {
    "objectType": "AiueosArtifact",
    "primaryKey": "artifactId"
  },
  "apply-migration": {
    "objectType": "MigrationRecord",
    "primaryKey": "migrationId"
  },
  "mark-paper-published": {
    "objectType": "ResearchPaper",
    "primaryKey": "paperId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
