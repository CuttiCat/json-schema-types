import type { JsonValue } from "./shared.js"

/** Supported `type` values for JSON Schema Draft 3. */
export type JsonSchemaDraft03Type =
  | "string"
  | "number"
  | "integer"
  | "boolean"
  | "object"
  | "array"
  | "any"
  | "null"

/** Object shape of a JSON Schema Draft 3 schema. */
export type JsonSchemaDraft03 = {
  /** Draft 3 schema URI. */
  $schema?: "http://json-schema.org/draft-03/schema#"
  /** Schema identifier. */
  id?: string
  /** URI reference to another schema. */
  $ref?: string
  /** Short title. */
  title?: string
  /** Description. */
  description?: string
  /** Type or types of allowed values. */
  type?: JsonSchemaDraft03Type | readonly JsonSchemaDraft03Type[]
  /** Whether the property is required (at the property level). */
  required?: boolean
  /** Schemas for named properties. */
  properties?: Record<string, JsonSchemaDraft03>
  /** Schemas for properties matching a regex pattern. */
  patternProperties?: Record<string, JsonSchemaDraft03>
  /** Schema for additional properties, or false. */
  additionalProperties?: JsonSchemaDraft03 | boolean
  /** Schema for array items, or an array of schemas. */
  items?: JsonSchemaDraft03 | readonly JsonSchemaDraft03[]
  /** Schema for items after the tuple, or false. */
  additionalItems?: JsonSchemaDraft03 | boolean
  /** Minimum numeric value. */
  minimum?: number
  /** Maximum numeric value. */
  maximum?: number
  /** Exclude the minimum value. */
  exclusiveMinimum?: boolean
  /** Exclude the maximum value. */
  exclusiveMaximum?: boolean
  /** Number must be divisible by this value. */
  divisibleBy?: number
  /** Minimum number of array items. */
  minItems?: number
  /** Maximum number of array items. */
  maxItems?: number
  /** All array items must be unique. */
  uniqueItems?: boolean
  /** Minimum number of object properties. */
  minProperties?: number
  /** Maximum number of object properties. */
  maxProperties?: number
  /** Minimum string length. */
  minLength?: number
  /** Maximum string length. */
  maxLength?: number
  /** Regex pattern for the string. */
  pattern?: string
  /** Enumeration of allowed values. */
  enum?: readonly JsonValue[]
  /** Disallowed types. */
  disallow?: JsonSchemaDraft03Type | readonly JsonSchemaDraft03Type[]
  /** Extension of one or more schemas. */
  extends?: JsonSchemaDraft03 | readonly JsonSchemaDraft03[]
  /** Default value. */
  default?: JsonValue
  /** Format name. */
  format?: string
  /** Dependencies: schema, string, or array of properties. */
  dependencies?: Record<string, JsonSchemaDraft03 | string | readonly string[]>
  [keyword: string]:
    | JsonValue
    | JsonSchemaDraft03
    | readonly JsonSchemaDraft03[]
    | readonly JsonValue[]
    | undefined
}

/** Alias for a Draft 3 schema. */
export type JsonSchemaDraft03Like = JsonSchemaDraft03
