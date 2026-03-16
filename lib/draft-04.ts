import type { JsonValue } from "./shared.js"

/** Поддерживаемые значения `type` для JSON Schema Draft 4. */
export type JsonSchemaDraft04Type =
  | "null"
  | "boolean"
  | "object"
  | "array"
  | "number"
  | "string"
  | "integer"

/** Форма объекта схемы JSON Schema Draft 4. */
export type JsonSchemaDraft04 = {
  /** URI схемы Draft 4. */
  $schema?: "http://json-schema.org/draft-04/schema#"
  /** Идентификатор схемы. */
  id?: string
  /** URI ссылка на другую схему. */
  $ref?: string
  /** Краткое название. */
  title?: string
  /** Описание. */
  description?: string
  /** Значение по умолчанию. */
  default?: JsonValue
  /** Число должно делиться на это значение. */
  multipleOf?: number
  /** Максимальное числовое значение. */
  maximum?: number
  /** Исключить значение maximum. */
  exclusiveMaximum?: boolean
  /** Минимальное числовое значение. */
  minimum?: number
  /** Исключить значение minimum. */
  exclusiveMinimum?: boolean
  /** Максимальная длина строки. */
  maxLength?: number
  /** Минимальная длина строки. */
  minLength?: number
  /** Regex для строки. */
  pattern?: string
  /** Схема для дополнительных элементов массива или false. */
  additionalItems?: JsonSchemaDraft04 | boolean
  /** Схема для элементов или массив схем. */
  items?: JsonSchemaDraft04 | readonly JsonSchemaDraft04[]
  /** Максимальное количество элементов. */
  maxItems?: number
  /** Минимальное количество элементов. */
  minItems?: number
  /** Все элементы должны быть уникальны. */
  uniqueItems?: boolean
  /** Максимальное количество свойств. */
  maxProperties?: number
  /** Минимальное количество свойств. */
  minProperties?: number
  /** Список обязательных свойств. */
  required?: readonly string[]
  /** Схема для дополнительных свойств или false. */
  additionalProperties?: JsonSchemaDraft04 | boolean
  /** Определения переиспользуемых схем. */
  definitions?: Record<string, JsonSchemaDraft04>
  /** Схемы для именованных свойств. */
  properties?: Record<string, JsonSchemaDraft04>
  /** Схемы для свойств по regex-паттерну. */
  patternProperties?: Record<string, JsonSchemaDraft04>
  /** Зависимости: схема или массив обязательных свойств. */
  dependencies?: Record<string, JsonSchemaDraft04 | readonly string[]>
  /** Перечисление допустимых значений. */
  enum?: readonly JsonValue[]
  /** Тип или типы допустимых значений. */
  type?: JsonSchemaDraft04Type | readonly JsonSchemaDraft04Type[]
  /** Все под-схемы должны выполняться. */
  allOf?: readonly JsonSchemaDraft04[]
  /** Хотя бы одна под-схема должна выполняться. */
  anyOf?: readonly JsonSchemaDraft04[]
  /** Ровно одна под-схема должна выполняться. */
  oneOf?: readonly JsonSchemaDraft04[]
  /** Под-схема не должна выполняться. */
  not?: JsonSchemaDraft04
  /** Имя формата. */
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

/** Псевдоним для схемы Draft 4. */
export type JsonSchemaDraft04Like = JsonSchemaDraft04
