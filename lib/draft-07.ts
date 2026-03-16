import type { JsonSchemaType, JsonValue } from "./shared.js"

/** Форма объекта схемы JSON Schema Draft 7. */
export type JsonSchemaDraft07Object = {
  /** URI схемы Draft 7. */
  $schema?: "http://json-schema.org/draft-07/schema#"
  /** Уникальный URI идентификатор схемы. */
  $id?: string
  /** URI ссылка на другую схему. */
  $ref?: string
  /** Комментарий для разработчиков. */
  $comment?: string
  /** Краткое название. */
  title?: string
  /** Описание. */
  description?: string
  /** Значение по умолчанию. */
  default?: JsonValue
  /** Примеры валидных значений. */
  examples?: readonly JsonValue[]
  /** Только для чтения. */
  readOnly?: boolean
  /** Только для записи. */
  writeOnly?: boolean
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
  /** Исключающий максимум. */
  exclusiveMaximum?: number
  /** Минимальное числовое значение. */
  minimum?: number
  /** Исключающий минимум. */
  exclusiveMinimum?: number
  /** Максимальная длина строки. */
  maxLength?: number
  /** Минимальная длина строки. */
  minLength?: number
  /** Regex для строки. */
  pattern?: string
  /** Схема для дополнительных элементов или false. */
  additionalItems?: JsonSchemaDraft07 | boolean
  /** Схема для элементов или массив схем. */
  items?: JsonSchemaDraft07 | readonly JsonSchemaDraft07[]
  /** Максимальное количество элементов. */
  maxItems?: number
  /** Минимальное количество элементов. */
  minItems?: number
  /** Все элементы должны быть уникальны. */
  uniqueItems?: boolean
  /** Массив должен содержать элемент, удовлетворяющий схеме. */
  contains?: JsonSchemaDraft07
  /** Максимальное количество свойств. */
  maxProperties?: number
  /** Минимальное количество свойств. */
  minProperties?: number
  /** Список обязательных свойств. */
  required?: readonly string[]
  /** Схема для дополнительных свойств или false. */
  additionalProperties?: JsonSchemaDraft07 | boolean
  /** Определения переиспользуемых схем. */
  definitions?: Record<string, JsonSchemaDraft07>
  /** Схемы для именованных свойств. */
  properties?: Record<string, JsonSchemaDraft07>
  /** Схемы для свойств по regex-паттерну. */
  patternProperties?: Record<string, JsonSchemaDraft07>
  /** Зависимости: схема или массив свойств. */
  dependencies?: Record<string, JsonSchemaDraft07 | readonly string[]>
  /** Схема для валидации имён свойств. */
  propertyNames?: JsonSchemaDraft07
  /** Все под-схемы должны выполняться. */
  allOf?: readonly JsonSchemaDraft07[]
  /** Хотя бы одна под-схема должна выполняться. */
  anyOf?: readonly JsonSchemaDraft07[]
  /** Ровно одна под-схема должна выполняться. */
  oneOf?: readonly JsonSchemaDraft07[]
  /** Под-схема не должна выполняться. */
  not?: JsonSchemaDraft07
  /** Условие для if/then/else. */
  if?: JsonSchemaDraft07
  /** Схема, если if выполняется. */
  then?: JsonSchemaDraft07
  /** Схема, если if не выполняется. */
  else?: JsonSchemaDraft07
  /** Имя формата. */
  format?: string
  /** MIME-тип строкового содержимого. */
  contentMediaType?: string
  /** Кодировка строкового содержимого. */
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

/** Схема JSON Schema Draft 7 (boolean или объект). */
export type JsonSchemaDraft07 = boolean | JsonSchemaDraft07Object

/** Псевдоним для схемы Draft 7. */
export type JsonSchemaDraft07Like = JsonSchemaDraft07
