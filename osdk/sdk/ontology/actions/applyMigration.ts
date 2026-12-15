import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace applyMigration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedEntityCount: {
      displayName: 'AffectedEntityCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    appliedAt: {
      displayName: 'AppliedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    artifactId: {
      displayName: 'ArtifactId';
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
    isReversible: {
      displayName: 'IsReversible';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    migrationId: {
      displayName: 'MigrationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    migrationName: {
      displayName: 'MigrationName';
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
   * Records the application of a schema or data migration to the repository.
   */
  export interface Params {
    readonly affectedEntityCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly appliedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly artifactId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReversible: ActionParam.PrimitiveType<'boolean'>;

    readonly migrationId: ActionParam.PrimitiveType<'string'>;

    readonly migrationName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the application of a schema or data migration to the repository.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: applyMigration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<applyMigration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the application of a schema or data migration to the repository.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [affectedEntityCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} appliedAt
 * @param {ActionParam.PrimitiveType<"string">} [artifactId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isReversible
 * @param {ActionParam.PrimitiveType<"string">} migrationId
 * @param {ActionParam.PrimitiveType<"string">} migrationName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface applyMigration extends ActionDefinition<applyMigration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'applyMigration';
    description: 'Records the application of a schema or data migration to the repository.';
    displayName: 'Apply Migration';
    modifiedEntities: {
      MigrationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: applyMigration.ParamsDefinition;
    rid: 'ri.action.apply-migration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'apply-migration';

    signatures: applyMigration.Signatures;
  };
  apiName: 'applyMigration';
  type: 'action';
  unsanitizedApiName: 'apply-migration';
  osdkMetadata: typeof $osdkMetadata;
}

export const applyMigration: applyMigration = {
  apiName: 'applyMigration',
  type: 'action',
  unsanitizedApiName: 'apply-migration',
  osdkMetadata: $osdkMetadata,
};
