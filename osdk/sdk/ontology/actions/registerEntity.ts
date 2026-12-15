import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerEntity {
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
    isFlagged: {
      displayName: 'IsFlagged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    nzbnStatus: {
      displayName: 'NzbnStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registeredEntityName: {
      displayName: 'RegisteredEntityName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationTimestamp: {
      displayName: 'RegistrationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Registers a new entity in the market-entry registry with NZBN verification status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFlagged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly nzbnStatus: ActionParam.PrimitiveType<'string'>;

    readonly registeredEntityName: ActionParam.PrimitiveType<'string'>;

    readonly registrationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new entity in the market-entry registry with NZBN verification status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerEntity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerEntity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new entity in the market-entry registry with NZBN verification status.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isFlagged]
 * @param {ActionParam.PrimitiveType<"string">} nzbnStatus
 * @param {ActionParam.PrimitiveType<"string">} registeredEntityName
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerEntity extends ActionDefinition<registerEntity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerEntity';
    description: 'Registers a new entity in the market-entry registry with NZBN verification status.';
    displayName: 'Register Entity';
    modifiedEntities: {
      RegistryRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerEntity.ParamsDefinition;
    rid: 'ri.action.register-entity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-entity';

    signatures: registerEntity.Signatures;
  };
  apiName: 'registerEntity';
  type: 'action';
  unsanitizedApiName: 'register-entity';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerEntity: registerEntity = {
  apiName: 'registerEntity',
  type: 'action',
  unsanitizedApiName: 'register-entity',
  osdkMetadata: $osdkMetadata,
};
