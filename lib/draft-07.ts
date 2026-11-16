import type { JsonSchemaType, JsonValue } from "./shared.ts"

/** Object shape of a JSON Schema Draft 7 schema. */
export type JsonSchemaDraft07Object = {
  /** Draft 7 schema URI. */
  $schema?: "http://json-schema.org/draft-07/schema#"
  /** Unique URI schema identifier. */
  $id?: string
  /** URI reference to another schema. */
  $ref?: string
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
  additionalItems?: JsonSchemaDraft07 | boolean
  /** Schema for items, or an array of schemas. */
  items?: JsonSchemaDraft07 | readonly JsonSchemaDraft07[]
  /** Maximum number of items. */
  maxItems?: number
  /** Minimum number of items. */
  minItems?: number
  /** All items must be unique. */
  uniqueItems?: boolean
  /** Array must contain an item satisfying the schema. */
  contains?: JsonSchemaDraft07
  /** Maximum number of properties. */
  maxProperties?: number
  /** Minimum number of properties. */
  minProperties?: number
  /** List of required properties. */
  required?: readonly string[]
  /** Schema for additional properties, or false. */
  additionalProperties?: JsonSchemaDraft07 | boolean
  /** Reusable schema definitions. */
  definitions?: Record<string, JsonSchemaDraft07>
  /** Schemas for named properties. */
  properties?: Record<string, JsonSchemaDraft07>
  /** Schemas for properties matching a regex pattern. */
  patternProperties?: Record<string, JsonSchemaDraft07>
  /** Dependencies: schema or array of properties. */
  dependencies?: Record<string, JsonSchemaDraft07 | readonly string[]>
  /** Schema for validating property names. */
  propertyNames?: JsonSchemaDraft07
  /** All subschemas must be satisfied. */
  allOf?: readonly JsonSchemaDraft07[]
  /** At least one subschema must be satisfied. */
  anyOf?: readonly JsonSchemaDraft07[]
  /** Exactly one subschema must be satisfied. */
  oneOf?: readonly JsonSchemaDraft07[]
  /** Subschema must not be satisfied. */
  not?: JsonSchemaDraft07
  /** Condition for if/then/else. */
  if?: JsonSchemaDraft07
  /** Schema when if is satisfied. */
  then?: JsonSchemaDraft07
  /** Schema when if is not satisfied. */
  else?: JsonSchemaDraft07
  /** Format name. */
  format?: string
  /** String content MIME type. */
  contentMediaType?: string
  /** String content encoding. */
  contentEncoding?: string
  [keyword: string]:
    | JsonValue
    | JsonSchemaDraft07
    | readonly JsonSchemaDraft07[]
    | readonly JsonValue[]
    | Record<string, JsonSchemaDraft07>
    | Record<string, JsonSchemaDraft07 | readonly string[]>
    | undefined
}

/** JSON Schema Draft 7 schema (boolean or object). */
export type JsonSchemaDraft07 = boolean | JsonSchemaDraft07Object

/** Alias for a Draft 7 schema. */
export type JsonSchemaDraft07Like = JsonSchemaDraft07
