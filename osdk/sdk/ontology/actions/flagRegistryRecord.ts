import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagRegistryRecord {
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
   * Flags a registry record for compliance review based on governor findings.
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
     * Flags a registry record for compliance review based on governor findings.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagRegistryRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagRegistryRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flags a registry record for compliance review based on governor findings.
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
export interface flagRegistryRecord extends ActionDefinition<flagRegistryRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagRegistryRecord';
    description: 'Flags a registry record for compliance review based on governor findings.';
    displayName: 'Flag Registry Record';
    modifiedEntities: {
      RegistryRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: flagRegistryRecord.ParamsDefinition;
    rid: 'ri.action.flag-registry-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-registry-record';

    signatures: flagRegistryRecord.Signatures;
  };
  apiName: 'flagRegistryRecord';
  type: 'action';
  unsanitizedApiName: 'flag-registry-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagRegistryRecord: flagRegistryRecord = {
  apiName: 'flagRegistryRecord',
  type: 'action',
  unsanitizedApiName: 'flag-registry-record',
  osdkMetadata: $osdkMetadata,
};
