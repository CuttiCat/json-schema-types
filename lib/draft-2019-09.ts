import type { JsonSchemaType, JsonValue } from "./shared.js"

/** Object shape of a JSON Schema Draft 2019-09 schema. */
export type JsonSchemaDraft201909Object = {
  /** Draft 2019-09 schema URI. */
  $schema?: "https://json-schema.org/draft/2019-09/schema"
  /** Unique URI schema identifier. */
  $id?: string
  /** URI reference to another schema. */
  $ref?: string
  /** Named anchor for references. */
  $anchor?: string
  /** Reference to a recursive definition. */
  $recursiveRef?: string
  /** Recursive anchor flag. */
  $recursiveAnchor?: boolean
  /** Dictionary of supported vocabularies. */
  $vocabulary?: Record<string, boolean>
  /** Developer comment. */
  $comment?: string
  /** Short title. */
  title?: string
  /** Description. */
  description?: string
  /** Default value. */
  default?: JsonValue
  /** Examples of valid values. */
  examples?: readonly JsonValue[]
  /** Marked as deprecated. */
  deprecated?: boolean
  /** Read-only. */
  readOnly?: boolean
  /** Write-only. */
  writeOnly?: boolean
  /** Type or types of allowed values. */
  type?: JsonSchemaType
  /** Enumeration of allowed values. */
  enum?: readonly JsonValue[]
  /** Single allowed value. */
  const?: JsonValue
  /** Number must be divisible by this value. */
  multipleOf?: number
  /** Maximum numeric value. */
  maximum?: number
  /** Exclusive maximum. */
  exclusiveMaximum?: number
  /** Minimum numeric value. */
  minimum?: number
  /** Exclusive minimum. */
  exclusiveMinimum?: number
  /** Maximum string length. */
  maxLength?: number
  /** Minimum string length. */
  minLength?: number
  /** Regex pattern for the string. */
  pattern?: string
  /** Schema for additional items, or false. */
  additionalItems?: JsonSchemaDraft201909 | boolean
  /** Schema for items, or an array of schemas. */
  items?: JsonSchemaDraft201909 | readonly JsonSchemaDraft201909[]
  /** Maximum number of items. */
  maxItems?: number
  /** Minimum number of items. */
  minItems?: number
  /** All items must be unique. */
  uniqueItems?: boolean
  /** Array must contain an item satisfying the schema. */
  contains?: JsonSchemaDraft201909
  /** Minimum number of matches for contains. */
  minContains?: number
  /** Maximum number of matches for contains. */
  maxContains?: number
  /** Maximum number of properties. */
  maxProperties?: number
  /** Minimum number of properties. */
  minProperties?: number
  /** List of required properties. */
  required?: readonly string[]
  /** Schema for additional properties, or false. */
  additionalProperties?: JsonSchemaDraft201909 | boolean
  /** Schema for unevaluated items. */
  unevaluatedItems?: JsonSchemaDraft201909 | boolean
  /** Schema for unevaluated properties. */
  unevaluatedProperties?: JsonSchemaDraft201909 | boolean
  /** Definitions (legacy). */
  definitions?: Record<string, JsonSchemaDraft201909>
  /** Reusable schema definitions. */
  $defs?: Record<string, JsonSchemaDraft201909>
  /** Schemas for named properties. */
  properties?: Record<string, JsonSchemaDraft201909>
  /** Schemas for properties matching a regex pattern. */
  patternProperties?: Record<string, JsonSchemaDraft201909>
  /** Dependencies (legacy). */
  dependencies?: Record<string, JsonSchemaDraft201909 | readonly string[]>
  /** Properties required when the specified property is present. */
  dependentRequired?: Record<string, readonly string[]>
  /** Schemas applied when the specified property is present. */
  dependentSchemas?: Record<string, JsonSchemaDraft201909>
  /** Schema for validating property names. */
  propertyNames?: JsonSchemaDraft201909
  /** All subschemas must be satisfied. */
  allOf?: readonly JsonSchemaDraft201909[]
  /** At least one subschema must be satisfied. */
  anyOf?: readonly JsonSchemaDraft201909[]
  /** Exactly one subschema must be satisfied. */
  oneOf?: readonly JsonSchemaDraft201909[]
  /** Subschema must not be satisfied. */
  not?: JsonSchemaDraft201909
  /** Condition for if/then/else. */
  if?: JsonSchemaDraft201909
  /** Schema when if is satisfied. */
  then?: JsonSchemaDraft201909
  /** Schema when if is not satisfied. */
  else?: JsonSchemaDraft201909
  /** Format name. */
  format?: string
  /** String content MIME type. */
  contentMediaType?: string
  /** String content encoding. */
  contentEncoding?: string
  /** Schema for decoded content. */
  contentSchema?: JsonSchemaDraft201909
  [keyword: string]:
    | JsonValue
    | JsonSchemaDraft201909
    | readonly JsonSchemaDraft201909[]
    | readonly JsonValue[]
    | Record<string, JsonSchemaDraft201909>
    | Record<string, JsonSchemaDraft201909 | readonly string[]>
    | Record<string, boolean>
    | Record<string, readonly string[]>
    | undefined
}

/** JSON Schema Draft 2019-09 schema (boolean or object). */
export type JsonSchemaDraft201909 = boolean | JsonSchemaDraft201909Object

/** Alias for a Draft 2019-09 schema. */
export type JsonSchemaDraft201909Like = JsonSchemaDraft201909
