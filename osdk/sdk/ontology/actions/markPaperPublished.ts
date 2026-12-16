import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace markPaperPublished {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    abstract: {
      displayName: 'Abstract';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    authors: {
      displayName: 'Authors';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    primaryCategory: {
      displayName: 'PrimaryCategory';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submissionStatus: {
      displayName: 'SubmissionStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    texSourcePath: {
      displayName: 'TexSourcePath';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    title: {
      displayName: 'Title';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Updates a ResearchPaper's submissionStatus to PUBLISHED once arXiv confirms acceptance.
   */
  export interface Params {
    readonly abstract: ActionParam.PrimitiveType<'string'>;

    readonly authors: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly primaryCategory?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly submissionStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly texSourcePath?: ActionParam.PrimitiveType<'string'> | null;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates a ResearchPaper's submissionStatus to PUBLISHED once arXiv confirms acceptance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: markPaperPublished.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<markPaperPublished.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates a ResearchPaper's submissionStatus to PUBLISHED once arXiv confirms acceptance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} abstract
 * @param {ActionParam.PrimitiveType<"string">} authors
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [primaryCategory]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [submissionStatus]
 * @param {ActionParam.PrimitiveType<"string">} [texSourcePath]
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface markPaperPublished extends ActionDefinition<markPaperPublished.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'markPaperPublished';
    description: "Updates a ResearchPaper's submissionStatus to PUBLISHED once arXiv confirms acceptance.";
    displayName: 'Mark Paper Published';
    modifiedEntities: {
      ResearchPaper: {
        created: true;
        modified: false;
      };
    };
    parameters: markPaperPublished.ParamsDefinition;
    rid: 'ri.action.mark-paper-published';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'mark-paper-published';

    signatures: markPaperPublished.Signatures;
  };
  apiName: 'markPaperPublished';
  type: 'action';
  unsanitizedApiName: 'mark-paper-published';
  osdkMetadata: typeof $osdkMetadata;
}

export const markPaperPublished: markPaperPublished = {
  apiName: 'markPaperPublished',
  type: 'action',
  unsanitizedApiName: 'mark-paper-published',
  osdkMetadata: $osdkMetadata,
};
