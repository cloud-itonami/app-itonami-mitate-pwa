import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivatePricingTier {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    effectiveFrom: {
      displayName: 'EffectiveFrom';
      multiplicity: false;
      nullable: true;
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
    isFreeTier: {
      displayName: 'IsFreeTier';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    maxSessionsPerDay: {
      displayName: 'MaxSessionsPerDay';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    monthlyPriceYen: {
      displayName: 'MonthlyPriceYen';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    tierName: {
      displayName: 'TierName';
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
   * Deactivate a pricing tier to prevent new advisory sessions from being created under it.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveFrom?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFreeTier: ActionParam.PrimitiveType<'boolean'>;

    readonly maxSessionsPerDay?: ActionParam.PrimitiveType<'integer'> | null;

    readonly monthlyPriceYen: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly tierName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deactivate a pricing tier to prevent new advisory sessions from being created under it.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivatePricingTier.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivatePricingTier.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deactivate a pricing tier to prevent new advisory sessions from being created under it.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveFrom]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isFreeTier
 * @param {ActionParam.PrimitiveType<"integer">} [maxSessionsPerDay]
 * @param {ActionParam.PrimitiveType<"double">} monthlyPriceYen
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} tierName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivatePricingTier extends ActionDefinition<deactivatePricingTier.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivatePricingTier';
    description: 'Deactivate a pricing tier to prevent new advisory sessions from being created under it.';
    displayName: 'Deactivate Pricing Tier';
    modifiedEntities: {
      PricingTier: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivatePricingTier.ParamsDefinition;
    rid: 'ri.action.deactivate-pricing-tier';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-pricing-tier';

    signatures: deactivatePricingTier.Signatures;
  };
  apiName: 'deactivatePricingTier';
  type: 'action';
  unsanitizedApiName: 'deactivate-pricing-tier';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivatePricingTier: deactivatePricingTier = {
  apiName: 'deactivatePricingTier',
  type: 'action',
  unsanitizedApiName: 'deactivate-pricing-tier',
  osdkMetadata: $osdkMetadata,
};
