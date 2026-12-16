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
    bypassEnabled: {
      displayName: 'BypassEnabled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    falseNegativeTestCount: {
      displayName: 'FalseNegativeTestCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    keywordPattern: {
      displayName: 'KeywordPattern';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastAttestedAt: {
      displayName: 'LastAttestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    specialistRequired: {
      displayName: 'SpecialistRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Flag an emergency keyword pattern for immediate bypass activation review.
   */
  export interface Params {
    readonly bypassEnabled: ActionParam.PrimitiveType<'boolean'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly falseNegativeTestCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly keywordPattern: ActionParam.PrimitiveType<'string'>;

    readonly lastAttestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly specialistRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flag an emergency keyword pattern for immediate bypass activation review.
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
 * Flag an emergency keyword pattern for immediate bypass activation review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} bypassEnabled
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [falseNegativeTestCount]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} keywordPattern
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAttestedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"boolean">} specialistRequired
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagEmergencyKeyword extends ActionDefinition<flagEmergencyKeyword.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagEmergencyKeyword';
    description: 'Flag an emergency keyword pattern for immediate bypass activation review.';
    displayName: 'Flag Emergency Keyword';
    modifiedEntities: {
      EmergencyBypassRule: {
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
