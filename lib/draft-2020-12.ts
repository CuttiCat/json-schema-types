import type { JsonSchemaType, JsonValue } from "./shared.js"

/** Форма объекта схемы JSON Schema Draft 2020-12. */
export type JsonSchemaDraft202012Object = {
  /** URI схемы Draft 2020-12. */
  $schema?: "https://json-schema.org/draft/2020-12/schema"
  /** Уникальный URI идентификатор схемы. */
  $id?: string
  /** URI ссылка на другую схему. */
  $ref?: string
  /** Динамическая ссылка на схему. */
  $dynamicRef?: string
  /** Именованный якорь для динамических ссылок. */
  $dynamicAnchor?: string
  /** Именованный якорь для ссылок. */
  $anchor?: string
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
  /** Схемы для элементов по позициям (tuple). */
  prefixItems?: readonly JsonSchemaDraft202012[]
  /** Схема для всех элементов (при использовании с prefixItems — только для остальных). */
  items?: JsonSchemaDraft202012
  /** Схема для элементов после prefixItems или false. */
  additionalItems?: JsonSchemaDraft202012 | boolean
  /** Максимальное количество элементов. */
  maxItems?: number
  /** Минимальное количество элементов. */
  minItems?: number
  /** Все элементы должны быть уникальны. */
  uniqueItems?: boolean
  /** Массив должен содержать элемент, удовлетворяющий схеме. */
  contains?: JsonSchemaDraft202012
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
  additionalProperties?: JsonSchemaDraft202012 | boolean
  /** Схема для неоценённых элементов. */
  unevaluatedItems?: JsonSchemaDraft202012 | boolean
  /** Схема для неоценённых свойств. */
  unevaluatedProperties?: JsonSchemaDraft202012 | boolean
  /** Определения переиспользуемых схем. */
  $defs?: Record<string, JsonSchemaDraft202012>
  /** Определения (legacy, для совместимости). */
  definitions?: Record<string, JsonSchemaDraft202012>
  /** Схемы для именованных свойств. */
  properties?: Record<string, JsonSchemaDraft202012>
  /** Схемы для свойств по regex-паттерну. */
  patternProperties?: Record<string, JsonSchemaDraft202012>
  /** Зависимости (legacy). */
  dependencies?: Record<string, JsonSchemaDraft202012 | readonly string[]>
  /** Свойства, обязательные при наличии указанного. */
  dependentRequired?: Record<string, readonly string[]>
  /** Схемы при наличии указанного свойства. */
  dependentSchemas?: Record<string, JsonSchemaDraft202012>
  /** Схема для валидации имён свойств. */
  propertyNames?: JsonSchemaDraft202012
  /** Все под-схемы должны выполняться. */
  allOf?: readonly JsonSchemaDraft202012[]
  /** Хотя бы одна под-схема должна выполняться. */
  anyOf?: readonly JsonSchemaDraft202012[]
  /** Ровно одна под-схема должна выполняться. */
  oneOf?: readonly JsonSchemaDraft202012[]
  /** Под-схема не должна выполняться. */
  not?: JsonSchemaDraft202012
  /** Условие для if/then/else. */
  if?: JsonSchemaDraft202012
  /** Схема, если if выполняется. */
  then?: JsonSchemaDraft202012
  /** Схема, если if не выполняется. */
  else?: JsonSchemaDraft202012
  /** Имя формата. */
  format?: string
  /** MIME-тип строкового содержимого. */
  contentMediaType?: string
  /** Кодировка строкового содержимого. */
  contentEncoding?: string
  /** Схема для декодированного содержимого. */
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

/** Схема JSON Schema Draft 2020-12 (boolean или объект). */
export type JsonSchemaDraft202012 = boolean | JsonSchemaDraft202012Object

/** Псевдоним для схемы Draft 2020-12. */
export type JsonSchemaDraft202012Like = JsonSchemaDraft202012
