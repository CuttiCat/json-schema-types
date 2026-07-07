import type { JsonValue } from "./shared.js"

/** Supported `type` values for JSON Schema Draft 4. */
export type JsonSchemaDraft04Type =
  | "null"
  | "boolean"
  | "object"
  | "array"
  | "number"
  | "string"
  | "integer"

/** Object shape of a JSON Schema Draft 4 schema. */
export type JsonSchemaDraft04 = {
  /** Draft 4 schema URI. */
  $schema?: "http://json-schema.org/draft-04/schema#"
  /** Schema identifier. */
  id?: string
  /** URI reference to another schema. */
  $ref?: string
  /** Short title. */
  title?: string
  /** Description. */
  description?: string
  /** Default value. */
  default?: JsonValue
  /** Number must be divisible by this value. */
  multipleOf?: number
  /** Maximum numeric value. */
  maximum?: number
  /** Exclude the maximum value. */
  exclusiveMaximum?: boolean
  /** Minimum numeric value. */
  minimum?: number
  /** Exclude the minimum value. */
  exclusiveMinimum?: boolean
  /** Maximum string length. */
  maxLength?: number
  /** Minimum string length. */
  minLength?: number
  /** Regex pattern for the string. */
  pattern?: string
  /** Schema for additional array items, or false. */
  additionalItems?: JsonSchemaDraft04 | boolean
  /** Schema for items, or an array of schemas. */
  items?: JsonSchemaDraft04 | readonly JsonSchemaDraft04[]
  /** Maximum number of items. */
  maxItems?: number
  /** Minimum number of items. */
  minItems?: number
  /** All items must be unique. */
  uniqueItems?: boolean
  /** Maximum number of properties. */
  maxProperties?: number
  /** Minimum number of properties. */
  minProperties?: number
  /** List of required properties. */
  required?: readonly string[]
  /** Schema for additional properties, or false. */
  additionalProperties?: JsonSchemaDraft04 | boolean
  /** Reusable schema definitions. */
  definitions?: Record<string, JsonSchemaDraft04>
  /** Schemas for named properties. */
  properties?: Record<string, JsonSchemaDraft04>
  /** Schemas for properties matching a regex pattern. */
  patternProperties?: Record<string, JsonSchemaDraft04>
  /** Dependencies: schema or array of required properties. */
  dependencies?: Record<string, JsonSchemaDraft04 | readonly string[]>
  /** Enumeration of allowed values. */
  enum?: readonly JsonValue[]
  /** Type or types of allowed values. */
  type?: JsonSchemaDraft04Type | readonly JsonSchemaDraft04Type[]
  /** All subschemas must be satisfied. */
  allOf?: readonly JsonSchemaDraft04[]
  /** At least one subschema must be satisfied. */
  anyOf?: readonly JsonSchemaDraft04[]
  /** Exactly one subschema must be satisfied. */
  oneOf?: readonly JsonSchemaDraft04[]
  /** Subschema must not be satisfied. */
  not?: JsonSchemaDraft04
  /** Format name. */
  format?: string
  [keyword: string]:
    | JsonValue
    | JsonSchemaDraft04
    | readonly JsonSchemaDraft04[]
    | readonly JsonValue[]
    | Record<string, JsonSchemaDraft04>
    | Record<string, JsonSchemaDraft04 | readonly string[]>
    | undefined
}

/** Alias for a Draft 4 schema. */
export type JsonSchemaDraft04Like = JsonSchemaDraft04
