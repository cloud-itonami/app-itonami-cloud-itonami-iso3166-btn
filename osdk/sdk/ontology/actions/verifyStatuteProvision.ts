import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyStatuteProvision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentId: {
      displayName: 'AssessmentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    complianceObligation: {
      displayName: 'ComplianceObligation';
      multiplicity: false;
      nullable: false;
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
    provisionId: {
      displayName: 'ProvisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sectionNumber: {
      displayName: 'SectionNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceAct: {
      displayName: 'SourceAct';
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
    verifiedAgainstPrimaryText: {
      displayName: 'VerifiedAgainstPrimaryText';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Marks a statute provision as curl-verified against the current primary legal text for the Kingdom of Bhutan.
   */
  export interface Params {
    readonly assessmentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly complianceObligation: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly provisionId: ActionParam.PrimitiveType<'string'>;

    readonly sectionNumber: ActionParam.PrimitiveType<'string'>;

    readonly sourceAct: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAgainstPrimaryText?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a statute provision as curl-verified against the current primary legal text for the Kingdom of Bhutan.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyStatuteProvision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyStatuteProvision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a statute provision as curl-verified against the current primary legal text for the Kingdom of Bhutan.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assessmentId]
 * @param {ActionParam.PrimitiveType<"string">} complianceObligation
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} provisionId
 * @param {ActionParam.PrimitiveType<"string">} sectionNumber
 * @param {ActionParam.PrimitiveType<"string">} sourceAct
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [verifiedAgainstPrimaryText]
 */
export interface verifyStatuteProvision extends ActionDefinition<verifyStatuteProvision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyStatuteProvision';
    description: 'Marks a statute provision as curl-verified against the current primary legal text for the Kingdom of Bhutan.';
    displayName: 'Verify Statute Provision';
    modifiedEntities: {
      StatuteProvision: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyStatuteProvision.ParamsDefinition;
    rid: 'ri.action.verify-statute-provision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-statute-provision';

    signatures: verifyStatuteProvision.Signatures;
  };
  apiName: 'verifyStatuteProvision';
  type: 'action';
  unsanitizedApiName: 'verify-statute-provision';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyStatuteProvision: verifyStatuteProvision = {
  apiName: 'verifyStatuteProvision',
  type: 'action',
  unsanitizedApiName: 'verify-statute-provision',
  osdkMetadata: $osdkMetadata,
};
