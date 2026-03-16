import type { JsonValue } from "./shared.js"

/** Поддерживаемые значения `type` для JSON Schema Draft 3. */
export type JsonSchemaDraft03Type =
  | "string"
  | "number"
  | "integer"
  | "boolean"
  | "object"
  | "array"
  | "any"
  | "null"

/** Форма объекта схемы JSON Schema Draft 3. */
export type JsonSchemaDraft03 = {
  /** URI схемы Draft 3. */
  $schema?: "http://json-schema.org/draft-03/schema#"
  /** Идентификатор схемы. */
  id?: string
  /** URI ссылка на другую схему. */
  $ref?: string
  /** Краткое название. */
  title?: string
  /** Описание. */
  description?: string
  /** Тип или типы допустимых значений. */
  type?: JsonSchemaDraft03Type | readonly JsonSchemaDraft03Type[]
  /** Является ли свойство обязательным (на уровне свойства). */
  required?: boolean
  /** Схемы для именованных свойств. */
  properties?: Record<string, JsonSchemaDraft03>
  /** Схемы для свойств по regex-паттерну. */
  patternProperties?: Record<string, JsonSchemaDraft03>
  /** Схема для дополнительных свойств или false. */
  additionalProperties?: JsonSchemaDraft03 | boolean
  /** Схема для элементов массива или массив схем. */
  items?: JsonSchemaDraft03 | readonly JsonSchemaDraft03[]
  /** Схема для элементов после tuple или false. */
  additionalItems?: JsonSchemaDraft03 | boolean
  /** Минимальное числовое значение. */
  minimum?: number
  /** Максимальное числовое значение. */
  maximum?: number
  /** Исключить значение minimum. */
  exclusiveMinimum?: boolean
  /** Исключить значение maximum. */
  exclusiveMaximum?: boolean
  /** Число должно делиться на это значение. */
  divisibleBy?: number
  /** Минимальное количество элементов массива. */
  minItems?: number
  /** Максимальное количество элементов массива. */
  maxItems?: number
  /** Все элементы массива должны быть уникальны. */
  uniqueItems?: boolean
  /** Минимальное количество свойств объекта. */
  minProperties?: number
  /** Максимальное количество свойств объекта. */
  maxProperties?: number
  /** Минимальная длина строки. */
  minLength?: number
  /** Максимальная длина строки. */
  maxLength?: number
  /** Regex для строки. */
  pattern?: string
  /** Перечисление допустимых значений. */
  enum?: readonly JsonValue[]
  /** Запрещённые типы. */
  disallow?: JsonSchemaDraft03Type | readonly JsonSchemaDraft03Type[]
  /** Расширение одной или нескольких схем. */
  extends?: JsonSchemaDraft03 | readonly JsonSchemaDraft03[]
  /** Значение по умолчанию. */
  default?: JsonValue
  /** Имя формата. */
  format?: string
  /** Зависимости: схема, строка или массив свойств. */
  dependencies?: Record<string, JsonSchemaDraft03 | string | readonly string[]>
  [keyword: string]:
    | JsonValue
    | JsonSchemaDraft03
    | readonly JsonSchemaDraft03[]
    | readonly JsonValue[]
    | undefined
}

/** Псевдоним для схемы Draft 3. */
export type JsonSchemaDraft03Like = JsonSchemaDraft03
