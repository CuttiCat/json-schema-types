import type { JsonSchemaType, JsonValue } from "./shared.ts"

/** Object shape of a JSON Schema Draft 6 schema. */
export type JsonSchemaDraft06Object = {
  /** Draft 6 schema URI. */
  $schema?: "http://json-schema.org/draft-06/schema#"
  /** Unique URI schema identifier. */
  $id?: string
  /** URI reference to another schema. */
  $ref?: string
  /** Short title. */
  title?: string
  /** Description. */
  description?: string
  /** Default value. */
  default?: JsonValue
  /** Examples of valid values. */
  examples?: readonly JsonValue[]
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
  /** Exclusive maximum (number). */
  exclusiveMaximum?: number
  /** Minimum numeric value. */
  minimum?: number
  /** Exclusive minimum (number). */
  exclusiveMinimum?: number
  /** Maximum string length. */
  maxLength?: number
  /** Minimum string length. */
  minLength?: number
  /** Regex pattern for the string. */
  pattern?: string
  /** Schema for additional items, or false. */
  additionalItems?: JsonSchemaDraft06 | boolean
  /** Schema for items, or an array of schemas. */
  items?: JsonSchemaDraft06 | readonly JsonSchemaDraft06[]
  /** Maximum number of items. */
  maxItems?: number
  /** Minimum number of items. */
  minItems?: number
  /** All items must be unique. */
  uniqueItems?: boolean
  /** Array must contain an item satisfying the schema. */
  contains?: JsonSchemaDraft06
  /** Maximum number of properties. */
  maxProperties?: number
  /** Minimum number of properties. */
  minProperties?: number
  /** List of required properties. */
  required?: readonly string[]
  /** Schema for additional properties, or false. */
  additionalProperties?: JsonSchemaDraft06 | boolean
  /** Reusable schema definitions. */
  definitions?: Record<string, JsonSchemaDraft06>
  /** Schemas for named properties. */
  properties?: Record<string, JsonSchemaDraft06>
  /** Schemas for properties matching a regex pattern. */
  patternProperties?: Record<string, JsonSchemaDraft06>
  /** Dependencies: schema or array of properties. */
  dependencies?: Record<string, JsonSchemaDraft06 | readonly string[]>
  /** Schema for validating property names. */
  propertyNames?: JsonSchemaDraft06
  /** All subschemas must be satisfied. */
  allOf?: readonly JsonSchemaDraft06[]
  /** At least one subschema must be satisfied. */
  anyOf?: readonly JsonSchemaDraft06[]
  /** Exactly one subschema must be satisfied. */
  oneOf?: readonly JsonSchemaDraft06[]
  /** Subschema must not be satisfied. */
  not?: JsonSchemaDraft06
  /** Format name. */
  format?: string
  [keyword: string]:
    | JsonValue
    | JsonSchemaDraft06
    | readonly JsonSchemaDraft06[]
    | readonly JsonValue[]
    | Record<string, JsonSchemaDraft06>
    | Record<string, JsonSchemaDraft06 | readonly string[]>
    | undefined
}

/** JSON Schema Draft 6 schema (boolean or object). */
export type JsonSchemaDraft06 = boolean | JsonSchemaDraft06Object

/** Alias for a Draft 6 schema. */
export type JsonSchemaDraft06Like = JsonSchemaDraft06
