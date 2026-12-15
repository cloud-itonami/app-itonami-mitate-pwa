import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagEmergencyKeyword {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    advisoryTier: {
      displayName: 'AdvisoryTier';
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
    isEmergencyFlagged: {
      displayName: 'IsEmergencyFlagged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sessionTimestamp: {
      displayName: 'SessionTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    symptomDurationDays: {
      displayName: 'SymptomDurationDays';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    triageResult: {
      displayName: 'TriageResult';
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
   * Marks a session as emergency-flagged when emergency keywords are detected, triggering mandatory bypass.
   */
  export interface Params {
    readonly advisoryTier?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEmergencyFlagged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sessionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly symptomDurationDays: ActionParam.PrimitiveType<'integer'>;

    readonly triageResult: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a session as emergency-flagged when emergency keywords are detected, triggering mandatory bypass.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagEmergencyKeyword.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagEmergencyKeyword.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a session as emergency-flagged when emergency keywords are detected, triggering mandatory bypass.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [advisoryTier]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEmergencyFlagged]
 * @param {ActionParam.PrimitiveType<"timestamp">} sessionTimestamp
 * @param {ActionParam.PrimitiveType<"integer">} symptomDurationDays
 * @param {ActionParam.PrimitiveType<"string">} triageResult
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagEmergencyKeyword extends ActionDefinition<flagEmergencyKeyword.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagEmergencyKeyword';
    description: 'Marks a session as emergency-flagged when emergency keywords are detected, triggering mandatory bypass.';
    displayName: 'Flag Emergency Keyword';
    modifiedEntities: {
      MitateAdvisorySession: {
        created: true;
        modified: false;
      };
    };
    parameters: flagEmergencyKeyword.ParamsDefinition;
    rid: 'ri.action.flag-emergency-keyword';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-emergency-keyword';

    signatures: flagEmergencyKeyword.Signatures;
  };
  apiName: 'flagEmergencyKeyword';
  type: 'action';
  unsanitizedApiName: 'flag-emergency-keyword';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagEmergencyKeyword: flagEmergencyKeyword = {
  apiName: 'flagEmergencyKeyword',
  type: 'action',
  unsanitizedApiName: 'flag-emergency-keyword',
  osdkMetadata: $osdkMetadata,
};
