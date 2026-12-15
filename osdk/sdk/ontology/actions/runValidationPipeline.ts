import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runValidationPipeline {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    errorCount: {
      displayName: 'ErrorCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    jobId: {
      displayName: 'JobId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    paperId: {
      displayName: 'PaperId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    parityScore: {
      displayName: 'ParityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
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
   * Initiates a new validation run against a research paper using the arxiv-validate pipeline.
   */
  export interface Params {
    readonly completedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly errorCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jobId?: ActionParam.PrimitiveType<'string'> | null;

    readonly paperId?: ActionParam.PrimitiveType<'string'> | null;

    readonly parityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly runId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a new validation run against a research paper using the arxiv-validate pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runValidationPipeline.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runValidationPipeline.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a new validation run against a research paper using the arxiv-validate pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} completedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} [errorCount]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [jobId]
 * @param {ActionParam.PrimitiveType<"string">} [paperId]
 * @param {ActionParam.PrimitiveType<"double">} [parityScore]
 * @param {ActionParam.PrimitiveType<"string">} runId
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runValidationPipeline extends ActionDefinition<runValidationPipeline.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runValidationPipeline';
    description: 'Initiates a new validation run against a research paper using the arxiv-validate pipeline.';
    displayName: 'Run Validation Pipeline';
    modifiedEntities: {
      ValidationRun: {
        created: true;
        modified: false;
      };
    };
    parameters: runValidationPipeline.ParamsDefinition;
    rid: 'ri.action.run-validation-pipeline';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-validation-pipeline';

    signatures: runValidationPipeline.Signatures;
  };
  apiName: 'runValidationPipeline';
  type: 'action';
  unsanitizedApiName: 'run-validation-pipeline';
  osdkMetadata: typeof $osdkMetadata;
}

export const runValidationPipeline: runValidationPipeline = {
  apiName: 'runValidationPipeline',
  type: 'action',
  unsanitizedApiName: 'run-validation-pipeline',
  osdkMetadata: $osdkMetadata,
};
