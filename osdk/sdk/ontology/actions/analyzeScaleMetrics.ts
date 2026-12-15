import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace analyzeScaleMetrics {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isAnomalous: {
      displayName: 'IsAnomalous';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    observedAt: {
      displayName: 'ObservedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    observedEntityId: {
      displayName: 'ObservedEntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scaleMetric: {
      displayName: 'ScaleMetric';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scaleValue: {
      displayName: 'ScaleValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Run scale analysis on observed entities and produce updated scale observation records.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAnomalous?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly observedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly observedEntityId: ActionParam.PrimitiveType<'string'>;

    readonly scaleMetric: ActionParam.PrimitiveType<'string'>;

    readonly scaleValue: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run scale analysis on observed entities and produce updated scale observation records.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: analyzeScaleMetrics.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<analyzeScaleMetrics.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run scale analysis on observed entities and produce updated scale observation records.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAnomalous]
 * @param {ActionParam.PrimitiveType<"timestamp">} [observedAt]
 * @param {ActionParam.PrimitiveType<"string">} observedEntityId
 * @param {ActionParam.PrimitiveType<"string">} scaleMetric
 * @param {ActionParam.PrimitiveType<"double">} scaleValue
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface analyzeScaleMetrics extends ActionDefinition<analyzeScaleMetrics.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'analyzeScaleMetrics';
    description: 'Run scale analysis on observed entities and produce updated scale observation records.';
    displayName: 'Analyze Scale Metrics';
    modifiedEntities: {
      ScaleObservation: {
        created: true;
        modified: false;
      };
    };
    parameters: analyzeScaleMetrics.ParamsDefinition;
    rid: 'ri.action.analyze-scale-metrics';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'analyze-scale-metrics';

    signatures: analyzeScaleMetrics.Signatures;
  };
  apiName: 'analyzeScaleMetrics';
  type: 'action';
  unsanitizedApiName: 'analyze-scale-metrics';
  osdkMetadata: typeof $osdkMetadata;
}

export const analyzeScaleMetrics: analyzeScaleMetrics = {
  apiName: 'analyzeScaleMetrics',
  type: 'action',
  unsanitizedApiName: 'analyze-scale-metrics',
  osdkMetadata: $osdkMetadata,
};
