import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-nzl under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMarketEntryApplication = defineObject({
  apiName: "MarketEntryApplication",
  displayName: "Market Entry Application",
  pluralDisplayName: "Market Entry Applications",
  description: "A formal application for public-sector market entry under NZL procurement compliance rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicantName: str(),
    iso3166Code: str(),
    submissionTimestamp: ts(),
    complianceScore: dbl(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteRecord = defineObject({
  apiName: "StatuteRecord",
  displayName: "Statute Record",
  pluralDisplayName: "Statute Records",
  description: "A statutory instrument or regulation entry in the NZL statute catalog, keyed by uppercase ISO3.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    statuteTitle: str(),
    iso3166Code: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureCatalogEntry = defineObject({
  apiName: "CultureCatalogEntry",
  displayName: "Culture Catalog Entry",
  pluralDisplayName: "Culture Catalog Entrys",
  description: "A regional-culture catalog entry (national dish, protected product, festival, heritage site, etc.) for New Zealand.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryName: str(),
    category: str(),
    iso3166Code: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernor = defineObject({
  apiName: "ComplianceGovernor",
  displayName: "Compliance Governor",
  pluralDisplayName: "Compliance Governors",
  description: "The market-entry-compliance governor entity that evaluates applications against statute and culture catalogs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorType: str(),
    lastEvaluationTimestamp: ts(),
    totalEvaluations: int(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market Entry Phase",
  pluralDisplayName: "Market Entry Phases",
  description: "A phase in the market-entry lifecycle (registration, review, approval, active, suspended).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    enteredAt: ts(),
    exitedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegistryRecord = defineObject({
  apiName: "RegistryRecord",
  displayName: "Registry Record",
  pluralDisplayName: "Registry Records",
  description: "An entry in the market-entry registry tracking entity status and compliance standing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registeredEntityName: str(),
    nzbnStatus: str(),
    registrationTimestamp: ts(),
    isFlagged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkApplicationSubmittedUnder = defineLink({
  apiName: "applicationSubmittedUnder",
  one: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "statuteRecords",
      displayName: "statuteRecords",
      pluralDisplayName: "statuteRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteRecord,
    metadata: {
      apiName: "applications",
      displayName: "applications",
      pluralDisplayName: "applications",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorEvaluatesApplication = defineLink({
  apiName: "governorEvaluatesApplication",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "evaluatedApplications",
      displayName: "evaluatedApplications",
      pluralDisplayName: "evaluatedApplications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "evaluatingGovernor",
      displayName: "evaluatingGovernor",
      pluralDisplayName: "evaluatingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApplicationHasPhase = defineLink({
  apiName: "applicationHasPhase",
  one: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "application",
      displayName: "application",
      pluralDisplayName: "application",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistryTracksApplication = defineLink({
  apiName: "registryTracksApplication",
  one: {
    object: objRegistryRecord,
    metadata: {
      apiName: "trackedApplications",
      displayName: "trackedApplications",
      pluralDisplayName: "trackedApplications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "registryRecord",
      displayName: "registryRecord",
      pluralDisplayName: "registryRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogEntryCitesStatute = defineLink({
  apiName: "catalogEntryCitesStatute",
  one: {
    object: objCultureCatalogEntry,
    metadata: {
      apiName: "statuteRecords",
      displayName: "statuteRecords",
      pluralDisplayName: "statuteRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteRecord,
    metadata: {
      apiName: "catalogEntries",
      displayName: "catalogEntries",
      pluralDisplayName: "catalogEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitMarketEntryApplication = defineCreateObjectAction({
  objectType: objMarketEntryApplication,
  apiName: "submit-market-entry-application",
  displayName: "Submit Market Entry Application",
  description: "Creates a new market entry application record and triggers governor evaluation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicantName: reqStr(),
    iso3166Code: reqStr(),
    submissionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateCompliance = defineCreateObjectAction({
  objectType: objComplianceGovernor,
  apiName: "evaluate-compliance",
  displayName: "Evaluate Compliance",
  description: "Runs the compliance governor against a pending application, computing the compliance score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorType: reqStr(),
    lastEvaluationTimestamp: reqTs(),
    totalEvaluations: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market Entry Phase",
  description: "Transitions an application to the next phase in the market-entry lifecycle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    enteredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterEntity = defineCreateObjectAction({
  objectType: objRegistryRecord,
  apiName: "register-entity",
  displayName: "Register Entity",
  description: "Registers a new entity in the market-entry registry with NZBN verification status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registeredEntityName: reqStr(),
    nzbnStatus: reqStr(),
    registrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagRegistryRecord = defineCreateObjectAction({
  objectType: objRegistryRecord,
  apiName: "flag-registry-record",
  displayName: "Flag Registry Record",
  description: "Flags a registry record for compliance review based on governor findings.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registeredEntityName: reqStr(),
    nzbnStatus: reqStr(),
    registrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
