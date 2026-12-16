import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { InstitutionalPowerNode } from './InstitutionalPowerNode.js';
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

export namespace InfluenceEvent {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'eventCategory'
    | 'eventId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isVerified'
    | 'magnitude'
    | 'occurredAt'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'sourceNodeId'
    | 'targetNodeId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceNode: $SingleLinkAccessor<InstitutionalPowerNode>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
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
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EventCategory'
     */
    readonly eventCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EventId'
     */
    readonly eventId: $PropType['string'];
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
     *   display name: 'IsVerified'
     */
    readonly isVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Magnitude'
     */
    readonly magnitude: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OccurredAt'
     */
    readonly occurredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceNodeId'
     */
    readonly sourceNodeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetNodeId'
     */
    readonly targetNodeId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<InfluenceEvent, InfluenceEvent.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InfluenceEvent.Props = keyof InfluenceEvent.Props,
  > = $Osdk.Instance<InfluenceEvent, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InfluenceEvent.Props = keyof InfluenceEvent.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface InfluenceEvent extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'InfluenceEvent';
  primaryKeyApiName: 'eventId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: InfluenceEvent.ObjectSet;
    props: InfluenceEvent.Props;
    linksType: InfluenceEvent.Links;
    strictProps: InfluenceEvent.StrictProps;
    requiredProps: 'eventId';
    apiName: 'InfluenceEvent';
    description: 'A discrete event in the influence-history stream capturing a change in information flow or institutional interaction.';
    displayName: 'Influence Event';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      sourceNode: $ObjectMetadata.Link<InstitutionalPowerNode, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'eventId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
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
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EventCategory'
       */
      eventCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EventId'
       */
      eventId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IsVerified'
       */
      isVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Magnitude'
       */
      magnitude: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OccurredAt'
       */
      occurredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceNodeId'
       */
      sourceNodeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetNodeId'
       */
      targetNodeId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.InfluenceEvent';
    status: 'ACTIVE';
    titleProperty: 'eventId';
    type: 'object';
    visibility: undefined;
  };
}

export const InfluenceEvent = {
  type: 'object',
  apiName: 'InfluenceEvent',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'eventId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.InfluenceEvent',
  },
} satisfies InfluenceEvent & { internalDoNotUseMetadata: { rid: string } } as InfluenceEvent;
