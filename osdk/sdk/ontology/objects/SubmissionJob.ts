import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ResearchPaper } from './ResearchPaper.js';
import type { ValidationRun } from './ValidationRun.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SubmissionJob {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isSuccessful'
    | 'jobId'
    | 'paperId'
    | 'retryCount'
    | 'submittedAt'
    | 'targetCategory'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly submittedPaper: $SingleLinkAccessor<ResearchPaper>;
    readonly triggeredRuns: ValidationRun.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsSuccessful'
     */
    readonly isSuccessful: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JobId'
     */
    readonly jobId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PaperId'
     */
    readonly paperId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RetryCount'
     */
    readonly retryCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmittedAt'
     */
    readonly submittedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetCategory'
     */
    readonly targetCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SubmissionJob, SubmissionJob.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SubmissionJob.Props = keyof SubmissionJob.Props,
  > = $Osdk.Instance<SubmissionJob, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SubmissionJob.Props = keyof SubmissionJob.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SubmissionJob extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SubmissionJob';
  primaryKeyApiName: 'jobId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SubmissionJob.ObjectSet;
    props: SubmissionJob.Props;
    linksType: SubmissionJob.Links;
    strictProps: SubmissionJob.StrictProps;
    requiredProps: 'jobId';
    apiName: 'SubmissionJob';
    description: 'A job that submits a validated paper to arXiv via the submit-arxiv script.';
    displayName: 'Submission Job';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      submittedPaper: $ObjectMetadata.Link<ResearchPaper, false>;
      triggeredRuns: $ObjectMetadata.Link<ValidationRun, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'jobId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsSuccessful'
       */
      isSuccessful: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JobId'
       */
      jobId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PaperId'
       */
      paperId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RetryCount'
       */
      retryCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmittedAt'
       */
      submittedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetCategory'
       */
      targetCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SubmissionJob';
    status: 'ACTIVE';
    titleProperty: 'jobId';
    type: 'object';
    visibility: undefined;
  };
}

export const SubmissionJob = {
  type: 'object',
  apiName: 'SubmissionJob',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'jobId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SubmissionJob',
  },
} satisfies SubmissionJob & { internalDoNotUseMetadata: { rid: string } } as SubmissionJob;
