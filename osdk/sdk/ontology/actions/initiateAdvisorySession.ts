import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateAdvisorySession {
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
   * Creates a new advisory session record when a patient begins the nasal congestion triage flow.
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
     * Creates a new advisory session record when a patient begins the nasal congestion triage flow.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateAdvisorySession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateAdvisorySession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new advisory session record when a patient begins the nasal congestion triage flow.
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
export interface initiateAdvisorySession extends ActionDefinition<initiateAdvisorySession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateAdvisorySession';
    description: 'Creates a new advisory session record when a patient begins the nasal congestion triage flow.';
    displayName: 'Initiate Advisory Session';
    modifiedEntities: {
      MitateAdvisorySession: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateAdvisorySession.ParamsDefinition;
    rid: 'ri.action.initiate-advisory-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-advisory-session';

    signatures: initiateAdvisorySession.Signatures;
  };
  apiName: 'initiateAdvisorySession';
  type: 'action';
  unsanitizedApiName: 'initiate-advisory-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateAdvisorySession: initiateAdvisorySession = {
  apiName: 'initiateAdvisorySession',
  type: 'action',
  unsanitizedApiName: 'initiate-advisory-session',
  osdkMetadata: $osdkMetadata,
};
