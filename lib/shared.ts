/** Primitive JSON values per RFC 8259. */
export type JsonPrimitive = string | number | boolean | null

/** Any valid JSON value: primitive, object, or array. */
export type JsonValue = JsonPrimitive | JsonObject | JsonArray

/** JSON object with string keys and JSON-compatible values. */
export type JsonObject = {
  [key: string]: JsonValue
}

/** JSON array of JSON-compatible values. */
export type JsonArray = JsonValue[]

/** Atomic `type` values in modern JSON Schema drafts. */
export type JsonSchemaPrimitiveType =
  | "null"
  | "boolean"
  | "object"
  | "array"
  | "number"
  | "string"
  | "integer"

/** `type` keyword value (single type or array of primitives). */
export type JsonSchemaType = JsonSchemaPrimitiveType | readonly JsonSchemaPrimitiveType[]

/** Common metadata and annotations shared across all drafts. */
export type JsonSchemaCommonKeywords = {
  /** Schema URI identifying the JSON Schema version. */
  $schema?: string
  /** Unique URI schema identifier. */
  $id?: string
  /** Schema identifier (legacy, Draft 3–4). */
  id?: string
  /** URI reference to another schema. */
  $ref?: string
  /** Named anchor for references within the document. */
  $anchor?: string
  /** Developer comment (ignored by validators). */
  $comment?: string
  /** Short schema title. */
  title?: string
  /** Description of the data purpose. */
  description?: string
  /** Default value for annotations. */
  default?: JsonValue
  /** Examples of valid values. */
  examples?: readonly JsonValue[]
  /** Read-only (not modified by the client). */
  readOnly?: boolean
  /** Write-only (not returned by the API). */
  writeOnly?: boolean
  /** Marked as deprecated. */
  deprecated?: boolean
  /** Type or types of allowed values. */
  type?: JsonSchemaType
  /** Enumeration of allowed values. */
  enum?: readonly JsonValue[]
  /** Single allowed value. */
  const?: JsonValue
  /** Format name for semantic validation. */
  format?: string
  /** String content encoding (e.g. base64). */
  contentEncoding?: string
  /** String content MIME type. */
  contentMediaType?: string
  /** Schema for validating decoded content. */
  contentSchema?: JsonSchemaLike
}

/** Number validation keywords. */
export type JsonSchemaNumericKeywords = {
  /** Number must be divisible by this value with no remainder. */
  multipleOf?: number
  /** Minimum value (inclusive). */
  minimum?: number
  /** Maximum value (inclusive). */
  maximum?: number
  /** Exclusive minimum: number (Draft 6+) or flag (Draft 4). */
  exclusiveMinimum?: number | boolean
  /** Exclusive maximum: number (Draft 6+) or flag (Draft 4). */
  exclusiveMaximum?: number | boolean
}

/** String validation keywords. */
export type JsonSchemaStringKeywords = {
  /** Minimum string length. */
  minLength?: number
  /** Maximum string length. */
  maxLength?: number
  /** Regular expression the string must match. */
  pattern?: string
}

/** Array validation keywords. */
export type JsonSchemaArrayKeywords = {
  /** Minimum number of items. */
  minItems?: number
  /** Maximum number of items. */
  maxItems?: number
  /** All items must be unique. */
  uniqueItems?: boolean
  /** Schema for items or array of schemas (tuple). */
  items?: JsonSchemaLike | readonly JsonSchemaLike[]
  /** Schema for items after the tuple (or false to disallow). */
  additionalItems?: JsonSchemaLike | boolean
  /** Schemas for items by position (tuple, Draft 2020-12). */
  prefixItems?: readonly JsonSchemaLike[]
  /** Array must contain at least one item matching the schema. */
  contains?: JsonSchemaLike
  /** Minimum number of matches for contains. */
  minContains?: number
  /** Maximum number of matches for contains. */
  maxContains?: number
  /** Schema for items not covered by items/prefixItems (Draft 2019-09+). */
  unevaluatedItems?: JsonSchemaLike | boolean
}

/** Object validation keywords. */
export type JsonSchemaObjectKeywords = {
  /** Schemas for named properties. */
  properties?: Record<string, JsonSchemaLike>
  /** Schemas for properties matching a regex pattern on names. */
  patternProperties?: Record<string, JsonSchemaLike>
  /** Schema for properties not listed in properties (or false to disallow). */
  additionalProperties?: JsonSchemaLike | boolean
  /** Schema for properties not evaluated by other keywords (Draft 2019-09+). */
  unevaluatedProperties?: JsonSchemaLike | boolean
  /** Schema for validating property names. */
  propertyNames?: JsonSchemaLike
  /** List of required properties. */
  required?: readonly string[]
  /** Minimum number of properties. */
  minProperties?: number
  /** Maximum number of properties. */
  maxProperties?: number
}

/** Schema composition and conditional application keywords. */
export type JsonSchemaCompositionKeywords = {
  /** All subschemas must be satisfied. */
  allOf?: readonly JsonSchemaLike[]
  /** At least one subschema must be satisfied. */
  anyOf?: readonly JsonSchemaLike[]
  /** Exactly one subschema must be satisfied. */
  oneOf?: readonly JsonSchemaLike[]
  /** Subschema must not be satisfied. */
  not?: JsonSchemaLike
  /** Condition for if/then/else. */
  if?: JsonSchemaLike
  /** Schema when if is satisfied. */
  then?: JsonSchemaLike
  /** Schema when if is not satisfied. */
  else?: JsonSchemaLike
}

/** Dependency keywords (legacy and modern). */
export type JsonSchemaConditionalKeywords = {
  /** Dependencies: schema or list of properties (legacy). */
  dependencies?: Record<string, JsonSchemaLike | readonly string[] | string>
  /** Properties required when the specified property is present. */
  dependentRequired?: Record<string, readonly string[]>
  /** Schemas applied when the specified property is present. */
  dependentSchemas?: Record<string, JsonSchemaLike>
}

/** Definition and reference keywords across draft generations. */
export type JsonSchemaDefinitionKeywords = {
  /** Reusable schema definitions (Draft 4–7). */
  definitions?: Record<string, JsonSchemaLike>
  /** Reusable schema definitions (Draft 2019-09+). */
  $defs?: Record<string, JsonSchemaLike>
  /** Recursive anchor flag (Draft 2019-09). */
  $recursiveAnchor?: boolean
  /** Reference to a recursive definition (Draft 2019-09). */
  $recursiveRef?: string
  /** Named anchor for dynamic references (Draft 2020-12). */
  $dynamicAnchor?: string
  /** Dynamic reference to a schema (Draft 2020-12). */
  $dynamicRef?: string
  /** Dictionary of supported vocabularies. */
  $vocabulary?: Record<string, boolean>
}

/** JSON Schema as a boolean or schema object. */
export type JsonSchemaLike = boolean | JsonSchemaDictionary

/** Open dictionary representation of a JSON Schema object. */
export type JsonSchemaDictionary = JsonSchemaCommonKeywords &
  JsonSchemaNumericKeywords &
  JsonSchemaStringKeywords &
  JsonSchemaArrayKeywords &
  JsonSchemaObjectKeywords &
  JsonSchemaCompositionKeywords &
  JsonSchemaConditionalKeywords &
  JsonSchemaDefinitionKeywords & {
    [keyword: string]: JsonValue | JsonSchemaLike | readonly JsonSchemaLike[] | undefined
  }
