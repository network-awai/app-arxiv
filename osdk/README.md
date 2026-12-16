<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-arxiv — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-arxiv-v1`
- **Display Name**: ArXiv Research Pipeline Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `arxivResearchPipelineToRepositoryAnchor` -> `gov.RepositoryAnchor`, `arxivResearchPipelineToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `ResearchPaper` (PK: `entityId`) — A LaTeX research paper tracked through the arxiv-validate pipeline, from source TeX file to arXiv submission.
- `ValidationRun` (PK: `entityId`) — A single execution of the arxiv-validate pipeline against a research paper, producing a validation digest and pass/fail result.
- `SubmissionJob` (PK: `entityId`) — A job that submits a validated research paper to arXiv, tracking the submission lifecycle and API interactions.
- `AiueosArtifact` (PK: `entityId`) — A published AIUEOS artifact (WASM module, EDN spec, or provenance record) produced by the arxiv-validate pipeline.
- `MigrationRecord` (PK: `entityId`) — A record tracking schema or data migration steps applied to the ontology during pipeline evolution.
