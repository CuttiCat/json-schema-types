import type { JsonSchemaType, JsonValue } from "./shared.js"

/** Форма объекта схемы JSON Schema Draft 6. */
export type JsonSchemaDraft06Object = {
  /** URI схемы Draft 6. */
  $schema?: "http://json-schema.org/draft-06/schema#"
  /** Уникальный URI идентификатор схемы. */
  $id?: string
  /** URI ссылка на другую схему. */
  $ref?: string
  /** Краткое название. */
  title?: string
  /** Описание. */
  description?: string
  /** Значение по умолчанию. */
  default?: JsonValue
  /** Примеры валидных значений. */
  examples?: readonly JsonValue[]
  /** Тип или типы допустимых значений. */
  type?: JsonSchemaType
  /** Перечисление допустимых значений. */
  enum?: readonly JsonValue[]
  /** Единственное допустимое значение. */
  const?: JsonValue
  /** Число должно делиться на это значение. */
  multipleOf?: number
  /** Максимальное числовое значение. */
  maximum?: number
  /** Исключающий максимум (число). */
  exclusiveMaximum?: number
  /** Минимальное числовое значение. */
  minimum?: number
  /** Исключающий минимум (число). */
  exclusiveMinimum?: number
  /** Максимальная длина строки. */
  maxLength?: number
  /** Минимальная длина строки. */
  minLength?: number
  /** Regex для строки. */
  pattern?: string
  /** Схема для дополнительных элементов или false. */
  additionalItems?: JsonSchemaDraft06 | boolean
  /** Схема для элементов или массив схем. */
  items?: JsonSchemaDraft06 | readonly JsonSchemaDraft06[]
  /** Максимальное количество элементов. */
  maxItems?: number
  /** Минимальное количество элементов. */
  minItems?: number
  /** Все элементы должны быть уникальны. */
  uniqueItems?: boolean
  /** Массив должен содержать элемент, удовлетворяющий схеме. */
  contains?: JsonSchemaDraft06
  /** Максимальное количество свойств. */
  maxProperties?: number
  /** Минимальное количество свойств. */
  minProperties?: number
  /** Список обязательных свойств. */
  required?: readonly string[]
  /** Схема для дополнительных свойств или false. */
  additionalProperties?: JsonSchemaDraft06 | boolean
  /** Определения переиспользуемых схем. */
  definitions?: Record<string, JsonSchemaDraft06>
  /** Схемы для именованных свойств. */
  properties?: Record<string, JsonSchemaDraft06>
  /** Схемы для свойств по regex-паттерну. */
  patternProperties?: Record<string, JsonSchemaDraft06>
  /** Зависимости: схема или массив свойств. */
  dependencies?: Record<string, JsonSchemaDraft06 | readonly string[]>
  /** Схема для валидации имён свойств. */
  propertyNames?: JsonSchemaDraft06
  /** Все под-схемы должны выполняться. */
  allOf?: readonly JsonSchemaDraft06[]
  /** Хотя бы одна под-схема должна выполняться. */
  anyOf?: readonly JsonSchemaDraft06[]
  /** Ровно одна под-схема должна выполняться. */
  oneOf?: readonly JsonSchemaDraft06[]
  /** Под-схема не должна выполняться. */
  not?: JsonSchemaDraft06
  /** Имя формата. */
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

/** Схема JSON Schema Draft 6 (boolean или объект). */
export type JsonSchemaDraft06 = boolean | JsonSchemaDraft06Object

/** Псевдоним для схемы Draft 6. */
export type JsonSchemaDraft06Like = JsonSchemaDraft06
