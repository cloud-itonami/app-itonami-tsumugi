import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagSocialPost {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authorNodeId: {
      displayName: 'AuthorNodeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    flagReason: {
      displayName: 'FlagReason';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ingestedAt: {
      displayName: 'IngestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isFlagged: {
      displayName: 'IsFlagged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    postContent: {
      displayName: 'PostContent';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    postedAt: {
      displayName: 'PostedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    postId: {
      displayName: 'PostId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Flag a social post for review based on institutional influence analysis criteria.
   */
  export interface Params {
    readonly authorNodeId: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flagReason?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isFlagged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly postContent: ActionParam.PrimitiveType<'string'>;

    readonly postedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly postId: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flag a social post for review based on institutional influence analysis criteria.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagSocialPost.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagSocialPost.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flag a social post for review based on institutional influence analysis criteria.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} authorNodeId
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [flagReason]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [ingestedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [isFlagged]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} postContent
 * @param {ActionParam.PrimitiveType<"timestamp">} postedAt
 * @param {ActionParam.PrimitiveType<"string">} postId
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagSocialPost extends ActionDefinition<flagSocialPost.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagSocialPost';
    description: 'Flag a social post for review based on institutional influence analysis criteria.';
    displayName: 'Flag Social Post';
    modifiedEntities: {
      SocialPost: {
        created: true;
        modified: false;
      };
    };
    parameters: flagSocialPost.ParamsDefinition;
    rid: 'ri.action.flag-social-post';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-social-post';

    signatures: flagSocialPost.Signatures;
  };
  apiName: 'flagSocialPost';
  type: 'action';
  unsanitizedApiName: 'flag-social-post';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagSocialPost: flagSocialPost = {
  apiName: 'flagSocialPost',
  type: 'action',
  unsanitizedApiName: 'flag-social-post',
  osdkMetadata: $osdkMetadata,
};
