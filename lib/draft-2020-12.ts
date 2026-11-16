import type { JsonSchemaType, JsonValue } from "./shared.ts"

/** Object shape of a JSON Schema Draft 2020-12 schema. */
export type JsonSchemaDraft202012Object = {
  /** Draft 2020-12 schema URI. */
  $schema?: "https://json-schema.org/draft/2020-12/schema"
  /** Unique URI schema identifier. */
  $id?: string
  /** URI reference to another schema. */
  $ref?: string
  /** Dynamic reference to a schema. */
  $dynamicRef?: string
  /** Named anchor for dynamic references. */
  $dynamicAnchor?: string
  /** Named anchor for references. */
  $anchor?: string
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
  /** Schemas for items by position (tuple). */
  prefixItems?: readonly JsonSchemaDraft202012[]
  /** Schema for all items (when used with prefixItems — only for remaining items). */
  items?: JsonSchemaDraft202012
  /** Schema for items after prefixItems, or false. */
  additionalItems?: JsonSchemaDraft202012 | boolean
  /** Maximum number of items. */
  maxItems?: number
  /** Minimum number of items. */
  minItems?: number
  /** All items must be unique. */
  uniqueItems?: boolean
  /** Array must contain an item satisfying the schema. */
  contains?: JsonSchemaDraft202012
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
  additionalProperties?: JsonSchemaDraft202012 | boolean
  /** Schema for unevaluated items. */
  unevaluatedItems?: JsonSchemaDraft202012 | boolean
  /** Schema for unevaluated properties. */
  unevaluatedProperties?: JsonSchemaDraft202012 | boolean
  /** Reusable schema definitions. */
  $defs?: Record<string, JsonSchemaDraft202012>
  /** Definitions (legacy, for compatibility). */
  definitions?: Record<string, JsonSchemaDraft202012>
  /** Schemas for named properties. */
  properties?: Record<string, JsonSchemaDraft202012>
  /** Schemas for properties matching a regex pattern. */
  patternProperties?: Record<string, JsonSchemaDraft202012>
  /** Dependencies (legacy). */
  dependencies?: Record<string, JsonSchemaDraft202012 | readonly string[]>
  /** Properties required when the specified property is present. */
  dependentRequired?: Record<string, readonly string[]>
  /** Schemas applied when the specified property is present. */
  dependentSchemas?: Record<string, JsonSchemaDraft202012>
  /** Schema for validating property names. */
  propertyNames?: JsonSchemaDraft202012
  /** All subschemas must be satisfied. */
  allOf?: readonly JsonSchemaDraft202012[]
  /** At least one subschema must be satisfied. */
  anyOf?: readonly JsonSchemaDraft202012[]
  /** Exactly one subschema must be satisfied. */
  oneOf?: readonly JsonSchemaDraft202012[]
  /** Subschema must not be satisfied. */
  not?: JsonSchemaDraft202012
  /** Condition for if/then/else. */
  if?: JsonSchemaDraft202012
  /** Schema when if is satisfied. */
  then?: JsonSchemaDraft202012
  /** Schema when if is not satisfied. */
  else?: JsonSchemaDraft202012
  /** Format name. */
  format?: string
  /** String content MIME type. */
  contentMediaType?: string
  /** String content encoding. */
  contentEncoding?: string
  /** Schema for decoded content. */
  contentSchema?: JsonSchemaDraft202012
  [keyword: string]:
    | JsonValue
    | JsonSchemaDraft202012
    | readonly JsonSchemaDraft202012[]
    | readonly JsonValue[]
    | Record<string, JsonSchemaDraft202012>
    | Record<string, JsonSchemaDraft202012 | readonly string[]>
    | Record<string, boolean>
    | Record<string, readonly string[]>
    | undefined
}

/** JSON Schema Draft 2020-12 schema (boolean or object). */
export type JsonSchemaDraft202012 = boolean | JsonSchemaDraft202012Object

/** Alias for a Draft 2020-12 schema. */
export type JsonSchemaDraft202012Like = JsonSchemaDraft202012
