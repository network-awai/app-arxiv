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
  description: "Common governed interface for network-awai/app-arxiv under ADR-2608130100 and ADR-0093.",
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

export const objResearchPaper = defineObject({
  apiName: "ResearchPaper",
  displayName: "Research Paper",
  pluralDisplayName: "Research Papers",
  description: "A TeX/LaTeX research paper manuscript tracked in the arXiv repository.",
  primaryKeyPropertyApiName: "paperId",
  titlePropertyApiName: "paperId",
  implementsInterfaces: interfaceMapping,
  properties: {
    paperId: str(),
    title: str(),
    abstract: str(),
    submissionDate: ts(),
    isPublished: bool(),
    texSourcePath: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValidationRun = defineObject({
  apiName: "ValidationRun",
  displayName: "Validation Run",
  pluralDisplayName: "Validation Runs",
  description: "A single execution of the arxiv-validate pipeline against a paper.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    errorCount: int(),
    parityScore: dbl(),
    paperId: str(),
    jobId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAiueosArtifact = defineObject({
  apiName: "AiueosArtifact",
  displayName: "AIUEOS Artifact",
  pluralDisplayName: "AIUEOS Artifacts",
  description: "A compiled or published AIUEOS artifact such as a WASM module or EDN provenance record.",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "artifactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    artifactType: str(),
    filePath: str(),
    buildTimestamp: ts(),
    isPublic: bool(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSubmissionJob = defineObject({
  apiName: "SubmissionJob",
  displayName: "Submission Job",
  pluralDisplayName: "Submission Jobs",
  description: "A job that submits a validated paper to arXiv via the submit-arxiv script.",
  primaryKeyPropertyApiName: "jobId",
  titlePropertyApiName: "jobId",
  implementsInterfaces: interfaceMapping,
  properties: {
    jobId: str(),
    targetCategory: str(),
    submittedAt: ts(),
    isSuccessful: bool(),
    retryCount: int(),
    paperId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "A record tracking schema or data migration steps within the repository.",
  primaryKeyPropertyApiName: "migrationId",
  titlePropertyApiName: "migrationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    migrationId: str(),
    migrationName: str(),
    appliedAt: ts(),
    isReversible: bool(),
    affectedEntityCount: int(),
    artifactId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPaperHasValidationRun = defineLink({
  apiName: "paperHasValidationRun",
  one: {
    object: objResearchPaper,
    metadata: {
      apiName: "validationRuns",
      displayName: "validationRuns",
      pluralDisplayName: "validationRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValidationRun,
    metadata: {
      apiName: "validatedPaper",
      displayName: "validatedPaper",
      pluralDisplayName: "validatedPaper",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "paperId",
});

export const linkValidationRunProducedArtifact = defineLink({
  apiName: "validationRunProducedArtifact",
  one: {
    object: objValidationRun,
    metadata: {
      apiName: "producedArtifacts",
      displayName: "producedArtifacts",
      pluralDisplayName: "producedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAiueosArtifact,
    metadata: {
      apiName: "producingRun",
      displayName: "producingRun",
      pluralDisplayName: "producingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkPaperHasSubmissionJob = defineLink({
  apiName: "paperHasSubmissionJob",
  one: {
    object: objResearchPaper,
    metadata: {
      apiName: "submissionJobs",
      displayName: "submissionJobs",
      pluralDisplayName: "submissionJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubmissionJob,
    metadata: {
      apiName: "submittedPaper",
      displayName: "submittedPaper",
      pluralDisplayName: "submittedPaper",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "paperId",
});

export const linkArtifactBelongsToMigration = defineLink({
  apiName: "artifactBelongsToMigration",
  one: {
    object: objAiueosArtifact,
    metadata: {
      apiName: "relatedMigrations",
      displayName: "relatedMigrations",
      pluralDisplayName: "relatedMigrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMigrationRecord,
    metadata: {
      apiName: "migratedArtifact",
      displayName: "migratedArtifact",
      pluralDisplayName: "migratedArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "artifactId",
});

export const linkSubmissionJobTriggeredValidation = defineLink({
  apiName: "submissionJobTriggeredValidation",
  one: {
    object: objSubmissionJob,
    metadata: {
      apiName: "triggeredRuns",
      displayName: "triggeredRuns",
      pluralDisplayName: "triggeredRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValidationRun,
    metadata: {
      apiName: "triggeringJob",
      displayName: "triggeringJob",
      pluralDisplayName: "triggeringJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jobId",
});

export const actionSubmitPaperToArxiv = defineCreateObjectAction({
  objectType: objSubmissionJob,
  apiName: "submit-paper-to-arxiv",
  displayName: "Submit Paper to arXiv",
  description: "Creates a new submission job for a validated research paper targeting arXiv.",
  status: "active",
  parameterConfiguration: {
    jobId: reqStr(),
    targetCategory: reqStr(),
    submittedAt: reqTs(),
    isSuccessful: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunValidationPipeline = defineCreateObjectAction({
  objectType: objValidationRun,
  apiName: "run-validation-pipeline",
  displayName: "Run Validation Pipeline",
  description: "Initiates a new validation run against a research paper using the arxiv-validate pipeline.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishAiueosArtifact = defineCreateObjectAction({
  objectType: objAiueosArtifact,
  apiName: "publish-aiueos-artifact",
  displayName: "Publish AIUEOS Artifact",
  description: "Marks an AIUEOS artifact as published and records its publication timestamp.",
  status: "active",
  parameterConfiguration: {
    artifactId: reqStr(),
    artifactType: reqStr(),
    filePath: reqStr(),
    buildTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyMigration = defineCreateObjectAction({
  objectType: objMigrationRecord,
  apiName: "apply-migration",
  displayName: "Apply Migration",
  description: "Records the application of a schema or data migration to the repository.",
  status: "active",
  parameterConfiguration: {
    migrationId: reqStr(),
    migrationName: reqStr(),
    appliedAt: reqTs(),
    isReversible: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMarkPaperPublished = defineCreateObjectAction({
  objectType: objResearchPaper,
  apiName: "mark-paper-published",
  displayName: "Mark Paper Published",
  description: "Updates a research paper's publication status to true after successful arXiv submission.",
  status: "active",
  parameterConfiguration: {
    paperId: reqStr(),
    title: reqStr(),
    abstract: reqStr(),
    submissionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
