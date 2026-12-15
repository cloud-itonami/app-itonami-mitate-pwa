import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateCongestionConditionSeverity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    conditionCode: {
      displayName: 'ConditionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    conditionLabelJa: {
      displayName: 'ConditionLabelJa';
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
    isSelfCareEligible: {
      displayName: 'IsSelfCareEligible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    severityRange: {
      displayName: 'SeverityRange';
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
   * Updates the severity band classification for a nasal congestion condition entry.
   */
  export interface Params {
    readonly conditionCode: ActionParam.PrimitiveType<'string'>;

    readonly conditionLabelJa: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSelfCareEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly severityRange: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the severity band classification for a nasal congestion condition entry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateCongestionConditionSeverity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateCongestionConditionSeverity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the severity band classification for a nasal congestion condition entry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} conditionCode
 * @param {ActionParam.PrimitiveType<"string">} conditionLabelJa
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSelfCareEligible]
 * @param {ActionParam.PrimitiveType<"string">} severityRange
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateCongestionConditionSeverity extends ActionDefinition<updateCongestionConditionSeverity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateCongestionConditionSeverity';
    description: 'Updates the severity band classification for a nasal congestion condition entry.';
    displayName: 'Update Congestion Condition Severity';
    modifiedEntities: {
      CongestionCondition: {
        created: true;
        modified: false;
      };
    };
    parameters: updateCongestionConditionSeverity.ParamsDefinition;
    rid: 'ri.action.update-congestion-condition-severity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-congestion-condition-severity';

    signatures: updateCongestionConditionSeverity.Signatures;
  };
  apiName: 'updateCongestionConditionSeverity';
  type: 'action';
  unsanitizedApiName: 'update-congestion-condition-severity';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateCongestionConditionSeverity: updateCongestionConditionSeverity = {
  apiName: 'updateCongestionConditionSeverity',
  type: 'action',
  unsanitizedApiName: 'update-congestion-condition-severity',
  osdkMetadata: $osdkMetadata,
};
