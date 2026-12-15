import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CongestionCondition } from './CongestionCondition.js';
import type { DisclaimerArtifact } from './DisclaimerArtifact.js';
import type { PricingTier } from './PricingTier.js';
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

export namespace MitateAdvisorySession {
  export type PropertyKeys =
    | 'advisoryTier'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isEmergencyFlagged'
    | 'sessionTimestamp'
    | 'symptomDurationDays'
    | 'triageResult'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly disclaimerArtifacts: DisclaimerArtifact.ObjectSet;
    readonly pricingTiers: PricingTier.ObjectSet;
    readonly triageConditions: CongestionCondition.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdvisoryTier'
     */
    readonly advisoryTier: $PropType['string'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'IsEmergencyFlagged'
     */
    readonly isEmergencyFlagged: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SessionTimestamp'
     */
    readonly sessionTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SymptomDurationDays'
     */
    readonly symptomDurationDays: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TriageResult'
     */
    readonly triageResult: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MitateAdvisorySession, MitateAdvisorySession.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MitateAdvisorySession.Props = keyof MitateAdvisorySession.Props,
  > = $Osdk.Instance<MitateAdvisorySession, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MitateAdvisorySession.Props = keyof MitateAdvisorySession.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MitateAdvisorySession extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MitateAdvisorySession';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MitateAdvisorySession.ObjectSet;
    props: MitateAdvisorySession.Props;
    linksType: MitateAdvisorySession.Links;
    strictProps: MitateAdvisorySession.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MitateAdvisorySession';
    description: 'A single patient-facing triage session through the mitate PWA for chronic nasal congestion.';
    displayName: 'Advisory Session';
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
      disclaimerArtifacts: $ObjectMetadata.Link<DisclaimerArtifact, true>;
      pricingTiers: $ObjectMetadata.Link<PricingTier, true>;
      triageConditions: $ObjectMetadata.Link<CongestionCondition, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdvisoryTier'
       */
      advisoryTier: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IsEmergencyFlagged'
       */
      isEmergencyFlagged: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionTimestamp'
       */
      sessionTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SymptomDurationDays'
       */
      symptomDurationDays: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TriageResult'
       */
      triageResult: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.MitateAdvisorySession';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MitateAdvisorySession = {
  type: 'object',
  apiName: 'MitateAdvisorySession',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MitateAdvisorySession',
  },
} satisfies MitateAdvisorySession & { internalDoNotUseMetadata: { rid: string } } as MitateAdvisorySession;
