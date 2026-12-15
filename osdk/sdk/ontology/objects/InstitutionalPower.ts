import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { InfluenceHistory } from './InfluenceHistory.js';
import type { ScaleObservation } from './ScaleObservation.js';
import type { DeclaredBanner } from './DeclaredBanner.js';
import type { SocialPost } from './SocialPost.js';
import type { CoverageReport } from './CoverageReport.js';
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

export namespace InstitutionalPower {
  export type PropertyKeys =
    | 'activeSince'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'institutionName'
    | 'institutionType'
    | 'isCurrentlyActive'
    | 'powerLevel'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly authoredPosts: SocialPost.ObjectSet;
    readonly coveringReport: $SingleLinkAccessor<CoverageReport>;
    readonly declaredBanners: DeclaredBanner.ObjectSet;
    readonly influenceHistoryRecords: InfluenceHistory.ObjectSet;
    readonly scaleObservations: ScaleObservation.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActiveSince'
     */
    readonly activeSince: $PropType['timestamp'] | undefined;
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
     *   display name: 'InstitutionName'
     */
    readonly institutionName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InstitutionType'
     */
    readonly institutionType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCurrentlyActive'
     */
    readonly isCurrentlyActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PowerLevel'
     */
    readonly powerLevel: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<InstitutionalPower, InstitutionalPower.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InstitutionalPower.Props = keyof InstitutionalPower.Props,
  > = $Osdk.Instance<InstitutionalPower, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InstitutionalPower.Props = keyof InstitutionalPower.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface InstitutionalPower extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'InstitutionalPower';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: InstitutionalPower.ObjectSet;
    props: InstitutionalPower.Props;
    linksType: InstitutionalPower.Links;
    strictProps: InstitutionalPower.StrictProps;
    requiredProps: 'entityId';
    apiName: 'InstitutionalPower';
    description: 'A public institution or organizational structure whose power position is tracked in the observatory.';
    displayName: 'Institutional Power';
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
      authoredPosts: $ObjectMetadata.Link<SocialPost, true>;
      coveringReport: $ObjectMetadata.Link<CoverageReport, false>;
      declaredBanners: $ObjectMetadata.Link<DeclaredBanner, true>;
      influenceHistoryRecords: $ObjectMetadata.Link<InfluenceHistory, true>;
      scaleObservations: $ObjectMetadata.Link<ScaleObservation, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActiveSince'
       */
      activeSince: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'InstitutionName'
       */
      institutionName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InstitutionType'
       */
      institutionType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCurrentlyActive'
       */
      isCurrentlyActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PowerLevel'
       */
      powerLevel: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.InstitutionalPower';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const InstitutionalPower = {
  type: 'object',
  apiName: 'InstitutionalPower',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.InstitutionalPower',
  },
} satisfies InstitutionalPower & { internalDoNotUseMetadata: { rid: string } } as InstitutionalPower;
