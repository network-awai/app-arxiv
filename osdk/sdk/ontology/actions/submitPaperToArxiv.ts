import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitPaperToArxiv {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isSuccessful: {
      displayName: 'IsSuccessful';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    jobId: {
      displayName: 'JobId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    paperId: {
      displayName: 'PaperId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    retryCount: {
      displayName: 'RetryCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    targetCategory: {
      displayName: 'TargetCategory';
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
   * Creates a new submission job for a validated research paper targeting arXiv.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSuccessful: ActionParam.PrimitiveType<'boolean'>;

    readonly jobId: ActionParam.PrimitiveType<'string'>;

    readonly paperId?: ActionParam.PrimitiveType<'string'> | null;

    readonly retryCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly submittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly targetCategory: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new submission job for a validated research paper targeting arXiv.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitPaperToArxiv.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitPaperToArxiv.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new submission job for a validated research paper targeting arXiv.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isSuccessful
 * @param {ActionParam.PrimitiveType<"string">} jobId
 * @param {ActionParam.PrimitiveType<"string">} [paperId]
 * @param {ActionParam.PrimitiveType<"integer">} [retryCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} submittedAt
 * @param {ActionParam.PrimitiveType<"string">} targetCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitPaperToArxiv extends ActionDefinition<submitPaperToArxiv.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitPaperToArxiv';
    description: 'Creates a new submission job for a validated research paper targeting arXiv.';
    displayName: 'Submit Paper to arXiv';
    modifiedEntities: {
      SubmissionJob: {
        created: true;
        modified: false;
      };
    };
    parameters: submitPaperToArxiv.ParamsDefinition;
    rid: 'ri.action.submit-paper-to-arxiv';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-paper-to-arxiv';

    signatures: submitPaperToArxiv.Signatures;
  };
  apiName: 'submitPaperToArxiv';
  type: 'action';
  unsanitizedApiName: 'submit-paper-to-arxiv';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitPaperToArxiv: submitPaperToArxiv = {
  apiName: 'submitPaperToArxiv',
  type: 'action',
  unsanitizedApiName: 'submit-paper-to-arxiv',
  osdkMetadata: $osdkMetadata,
};
