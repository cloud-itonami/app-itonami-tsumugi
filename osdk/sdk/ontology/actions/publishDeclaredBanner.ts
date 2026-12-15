import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishDeclaredBanner {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bannerCategory: {
      displayName: 'BannerCategory';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    bannerText: {
      displayName: 'BannerText';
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
    declaredAt: {
      displayName: 'DeclaredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    declaringEntityId: {
      displayName: 'DeclaringEntityId';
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
    isRetracted: {
      displayName: 'IsRetracted';
      multiplicity: false;
      nullable: true;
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
   * Publish a newly declared banner to the observatory record.
   */
  export interface Params {
    readonly bannerCategory?: ActionParam.PrimitiveType<'string'> | null;

    readonly bannerText: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly declaredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly declaringEntityId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRetracted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publish a newly declared banner to the observatory record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishDeclaredBanner.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishDeclaredBanner.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publish a newly declared banner to the observatory record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [bannerCategory]
 * @param {ActionParam.PrimitiveType<"string">} bannerText
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} declaredAt
 * @param {ActionParam.PrimitiveType<"string">} declaringEntityId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRetracted]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishDeclaredBanner extends ActionDefinition<publishDeclaredBanner.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishDeclaredBanner';
    description: 'Publish a newly declared banner to the observatory record.';
    displayName: 'Publish Declared Banner';
    modifiedEntities: {
      DeclaredBanner: {
        created: true;
        modified: false;
      };
    };
    parameters: publishDeclaredBanner.ParamsDefinition;
    rid: 'ri.action.publish-declared-banner';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-declared-banner';

    signatures: publishDeclaredBanner.Signatures;
  };
  apiName: 'publishDeclaredBanner';
  type: 'action';
  unsanitizedApiName: 'publish-declared-banner';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishDeclaredBanner: publishDeclaredBanner = {
  apiName: 'publishDeclaredBanner',
  type: 'action',
  unsanitizedApiName: 'publish-declared-banner',
  osdkMetadata: $osdkMetadata,
};
