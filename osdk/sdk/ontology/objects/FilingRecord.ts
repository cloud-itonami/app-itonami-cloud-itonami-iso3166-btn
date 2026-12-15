import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EngagementAgreement } from './EngagementAgreement.js';
import type { JurisdictionAssessment } from './JurisdictionAssessment.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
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

export namespace FilingRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'engagementId'
    | 'executionMode'
    | 'feeAmount'
    | 'filingId'
    | 'filingType'
    | 'governanceStatus'
    | 'requiresApproval'
    | 'status'
    | 'submissionDate'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditLedgerEntries: AuditLedgerEntry.ObjectSet;
    readonly engagement: $SingleLinkAccessor<EngagementAgreement>;
    readonly jurisdictionAssessments: JurisdictionAssessment.ObjectSet;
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
     *   display name: 'EngagementId'
     */
    readonly engagementId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FeeAmount'
     */
    readonly feeAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FilingId'
     */
    readonly filingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'FilingType'
     */
    readonly filingType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresApproval'
     */
    readonly requiresApproval: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmissionDate'
     */
    readonly submissionDate: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FilingRecord, FilingRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FilingRecord.Props = keyof FilingRecord.Props,
  > = $Osdk.Instance<FilingRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FilingRecord.Props = keyof FilingRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FilingRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FilingRecord';
  primaryKeyApiName: 'filingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FilingRecord.ObjectSet;
    props: FilingRecord.Props;
    linksType: FilingRecord.Links;
    strictProps: FilingRecord.StrictProps;
    requiredProps: 'filingId';
    apiName: 'FilingRecord';
    description: 'A single regulatory filing (procurement registration, business/tax registration, or FDI application) submitted to a Bhutan government authority.';
    displayName: 'Regulatory Filing';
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
      auditLedgerEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
      engagement: $ObjectMetadata.Link<EngagementAgreement, false>;
      jurisdictionAssessments: $ObjectMetadata.Link<JurisdictionAssessment, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'filingId';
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
       *   display name: 'EngagementId'
       */
      engagementId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FeeAmount'
       */
      feeAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FilingId'
       */
      filingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FilingType'
       */
      filingType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresApproval'
       */
      requiresApproval: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmissionDate'
       */
      submissionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.FilingRecord';
    status: 'ACTIVE';
    titleProperty: 'filingId';
    type: 'object';
    visibility: undefined;
  };
}

export const FilingRecord = {
  type: 'object',
  apiName: 'FilingRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'filingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FilingRecord',
  },
} satisfies FilingRecord & { internalDoNotUseMetadata: { rid: string } } as FilingRecord;
