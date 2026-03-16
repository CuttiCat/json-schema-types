import type { JsonSchemaType, JsonValue } from "./shared.js"

/** Форма объекта схемы JSON Schema Draft 2019-09. */
export type JsonSchemaDraft201909Object = {
  /** URI схемы Draft 2019-09. */
  $schema?: "https://json-schema.org/draft/2019-09/schema"
  /** Уникальный URI идентификатор схемы. */
  $id?: string
  /** URI ссылка на другую схему. */
  $ref?: string
  /** Именованный якорь для ссылок. */
  $anchor?: string
  /** Ссылка на рекурсивное определение. */
  $recursiveRef?: string
  /** Флаг рекурсивного якоря. */
  $recursiveAnchor?: boolean
  /** Словарь поддерживаемых vocabularies. */
  $vocabulary?: Record<string, boolean>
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
  /** Помечено как устаревшее. */
  deprecated?: boolean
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
  additionalItems?: JsonSchemaDraft201909 | boolean
  /** Схема для элементов или массив схем. */
  items?: JsonSchemaDraft201909 | readonly JsonSchemaDraft201909[]
  /** Максимальное количество элементов. */
  maxItems?: number
  /** Минимальное количество элементов. */
  minItems?: number
  /** Все элементы должны быть уникальны. */
  uniqueItems?: boolean
  /** Массив должен содержать элемент, удовлетворяющий схеме. */
  contains?: JsonSchemaDraft201909
  /** Минимальное количество совпадений для contains. */
  minContains?: number
  /** Максимальное количество совпадений для contains. */
  maxContains?: number
  /** Максимальное количество свойств. */
  maxProperties?: number
  /** Минимальное количество свойств. */
  minProperties?: number
  /** Список обязательных свойств. */
  required?: readonly string[]
  /** Схема для дополнительных свойств или false. */
  additionalProperties?: JsonSchemaDraft201909 | boolean
  /** Схема для неоценённых элементов. */
  unevaluatedItems?: JsonSchemaDraft201909 | boolean
  /** Схема для неоценённых свойств. */
  unevaluatedProperties?: JsonSchemaDraft201909 | boolean
  /** Определения (legacy). */
  definitions?: Record<string, JsonSchemaDraft201909>
  /** Определения переиспользуемых схем. */
  $defs?: Record<string, JsonSchemaDraft201909>
  /** Схемы для именованных свойств. */
  properties?: Record<string, JsonSchemaDraft201909>
  /** Схемы для свойств по regex-паттерну. */
  patternProperties?: Record<string, JsonSchemaDraft201909>
  /** Зависимости (legacy). */
  dependencies?: Record<string, JsonSchemaDraft201909 | readonly string[]>
  /** Свойства, обязательные при наличии указанного. */
  dependentRequired?: Record<string, readonly string[]>
  /** Схемы при наличии указанного свойства. */
  dependentSchemas?: Record<string, JsonSchemaDraft201909>
  /** Схема для валидации имён свойств. */
  propertyNames?: JsonSchemaDraft201909
  /** Все под-схемы должны выполняться. */
  allOf?: readonly JsonSchemaDraft201909[]
  /** Хотя бы одна под-схема должна выполняться. */
  anyOf?: readonly JsonSchemaDraft201909[]
  /** Ровно одна под-схема должна выполняться. */
  oneOf?: readonly JsonSchemaDraft201909[]
  /** Под-схема не должна выполняться. */
  not?: JsonSchemaDraft201909
  /** Условие для if/then/else. */
  if?: JsonSchemaDraft201909
  /** Схема, если if выполняется. */
  then?: JsonSchemaDraft201909
  /** Схема, если if не выполняется. */
  else?: JsonSchemaDraft201909
  /** Имя формата. */
  format?: string
  /** MIME-тип строкового содержимого. */
  contentMediaType?: string
  /** Кодировка строкового содержимого. */
  contentEncoding?: string
  /** Схема для декодированного содержимого. */
  contentSchema?: JsonSchemaDraft201909
  [keyword: string]:
    | JsonValue
    | JsonSchemaDraft201909
    | readonly JsonSchemaDraft201909[]
    | readonly JsonValue[]
    | Record<string, JsonSchemaDraft201909>
    | Record<string, JsonSchemaDraft201909 | readonly string[]>
    | Record<string, boolean>
    | Record<string, readonly string[]>
    | undefined
}

/** Схема JSON Schema Draft 2019-09 (boolean или объект). */
export type JsonSchemaDraft201909 = boolean | JsonSchemaDraft201909Object

/** Псевдоним для схемы Draft 2019-09. */
export type JsonSchemaDraft201909Like = JsonSchemaDraft201909
