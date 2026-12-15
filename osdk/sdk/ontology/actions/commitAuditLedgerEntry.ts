import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace commitAuditLedgerEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkpointId: {
      displayName: 'CheckpointId';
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
    decisionType: {
      displayName: 'DecisionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    filingId: {
      displayName: 'FilingId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ledgerEntryId: {
      displayName: 'LedgerEntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    superstepPhase: {
      displayName: 'SuperstepPhase';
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
   * Durably appends a commit or hold decision to the audit ledger from the StateGraph :commit or :hold terminal phase.
   */
  export interface Params {
    readonly checkpointId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ledgerEntryId: ActionParam.PrimitiveType<'string'>;

    readonly recordedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly superstepPhase: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Durably appends a commit or hold decision to the audit ledger from the StateGraph :commit or :hold terminal phase.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: commitAuditLedgerEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<commitAuditLedgerEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Durably appends a commit or hold decision to the audit ledger from the StateGraph :commit or :hold terminal phase.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [checkpointId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [filingId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} ledgerEntryId
 * @param {ActionParam.PrimitiveType<"timestamp">} recordedAt
 * @param {ActionParam.PrimitiveType<"string">} superstepPhase
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface commitAuditLedgerEntry extends ActionDefinition<commitAuditLedgerEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commitAuditLedgerEntry';
    description: 'Durably appends a commit or hold decision to the audit ledger from the StateGraph :commit or :hold terminal phase.';
    displayName: 'Commit Audit Ledger Entry';
    modifiedEntities: {
      AuditLedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: commitAuditLedgerEntry.ParamsDefinition;
    rid: 'ri.action.commit-audit-ledger-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'commit-audit-ledger-entry';

    signatures: commitAuditLedgerEntry.Signatures;
  };
  apiName: 'commitAuditLedgerEntry';
  type: 'action';
  unsanitizedApiName: 'commit-audit-ledger-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const commitAuditLedgerEntry: commitAuditLedgerEntry = {
  apiName: 'commitAuditLedgerEntry',
  type: 'action',
  unsanitizedApiName: 'commit-audit-ledger-entry',
  osdkMetadata: $osdkMetadata,
};
