/** Примитивные JSON-значения по RFC 8259. */
export type JsonPrimitive = string | number | boolean | null

/** Любое валидное JSON-значение: примитив, объект или массив. */
export type JsonValue = JsonPrimitive | JsonObject | JsonArray

/** JSON-объект со строковыми ключами и JSON-совместимыми значениями. */
export type JsonObject = {
  [key: string]: JsonValue
}

/** JSON-массив JSON-совместимых значений. */
export type JsonArray = JsonValue[]

/** Атомарные значения `type` в современных драфтах JSON Schema. */
export type JsonSchemaPrimitiveType =
  | "null"
  | "boolean"
  | "object"
  | "array"
  | "number"
  | "string"
  | "integer"

/** Значение keyword `type` (одиночный тип или массив примитивов). */
export type JsonSchemaType = JsonSchemaPrimitiveType | readonly JsonSchemaPrimitiveType[]

/** Общие метаданные и аннотации, общие для всех драфтов. */
export type JsonSchemaCommonKeywords = {
  /** URI схемы для идентификации версии JSON Schema. */
  $schema?: string
  /** Уникальный URI идентификатор схемы. */
  $id?: string
  /** Идентификатор схемы (legacy, Draft 3–4). */
  id?: string
  /** URI ссылка на другую схему. */
  $ref?: string
  /** Именованный якорь для ссылок внутри документа. */
  $anchor?: string
  /** Комментарий для разработчиков (игнорируется валидаторами). */
  $comment?: string
  /** Краткое название схемы. */
  title?: string
  /** Описание назначения данных. */
  description?: string
  /** Значение по умолчанию для аннотаций. */
  default?: JsonValue
  /** Примеры валидных значений. */
  examples?: readonly JsonValue[]
  /** Только для чтения (не изменяется клиентом). */
  readOnly?: boolean
  /** Только для записи (не возвращается API). */
  writeOnly?: boolean
  /** Помечено как устаревшее. */
  deprecated?: boolean
  /** Тип или типы допустимых значений. */
  type?: JsonSchemaType
  /** Перечисление допустимых значений. */
  enum?: readonly JsonValue[]
  /** Единственное допустимое значение. */
  const?: JsonValue
  /** Имя формата для семантической валидации. */
  format?: string
  /** Кодировка строкового содержимого (например, base64). */
  contentEncoding?: string
  /** MIME-тип строкового содержимого. */
  contentMediaType?: string
  /** Схема для валидации декодированного содержимого. */
  contentSchema?: JsonSchemaLike
}

/** Keyword-ы валидации чисел. */
export type JsonSchemaNumericKeywords = {
  /** Число должно делиться на это значение без остатка. */
  multipleOf?: number
  /** Минимальное значение (включительно). */
  minimum?: number
  /** Максимальное значение (включительно). */
  maximum?: number
  /** Исключающий минимум: число (Draft 6+) или флаг (Draft 4). */
  exclusiveMinimum?: number | boolean
  /** Исключающий максимум: число (Draft 6+) или флаг (Draft 4). */
  exclusiveMaximum?: number | boolean
}

/** Keyword-ы валидации строк. */
export type JsonSchemaStringKeywords = {
  /** Минимальная длина строки. */
  minLength?: number
  /** Максимальная длина строки. */
  maxLength?: number
  /** Регулярное выражение, которому должна соответствовать строка. */
  pattern?: string
}

/** Keyword-ы валидации массивов. */
export type JsonSchemaArrayKeywords = {
  /** Минимальное количество элементов. */
  minItems?: number
  /** Максимальное количество элементов. */
  maxItems?: number
  /** Все элементы должны быть уникальны. */
  uniqueItems?: boolean
  /** Схема для элементов или массив схем (tuple). */
  items?: JsonSchemaLike | readonly JsonSchemaLike[]
  /** Схема для элементов после tuple (или false — запретить). */
  additionalItems?: JsonSchemaLike | boolean
  /** Схемы для элементов по позициям (tuple, Draft 2020-12). */
  prefixItems?: readonly JsonSchemaLike[]
  /** Массив должен содержать хотя бы один элемент, удовлетворяющий схеме. */
  contains?: JsonSchemaLike
  /** Минимальное количество совпадений для contains. */
  minContains?: number
  /** Максимальное количество совпадений для contains. */
  maxContains?: number
  /** Схема для элементов, не охваченных items/prefixItems (Draft 2019-09+). */
  unevaluatedItems?: JsonSchemaLike | boolean
}

/** Keyword-ы валидации объектов. */
export type JsonSchemaObjectKeywords = {
  /** Схемы для именованных свойств. */
  properties?: Record<string, JsonSchemaLike>
  /** Схемы для свойств по regex-паттерну имён. */
  patternProperties?: Record<string, JsonSchemaLike>
  /** Схема для свойств, не указанных в properties (или false — запретить). */
  additionalProperties?: JsonSchemaLike | boolean
  /** Схема для свойств, не оценённых другими keyword-ами (Draft 2019-09+). */
  unevaluatedProperties?: JsonSchemaLike | boolean
  /** Схема для валидации имён свойств. */
  propertyNames?: JsonSchemaLike
  /** Список обязательных свойств. */
  required?: readonly string[]
  /** Минимальное количество свойств. */
  minProperties?: number
  /** Максимальное количество свойств. */
  maxProperties?: number
}

/** Keyword-ы композиции и условного применения схем. */
export type JsonSchemaCompositionKeywords = {
  /** Все под-схемы должны выполняться. */
  allOf?: readonly JsonSchemaLike[]
  /** Хотя бы одна под-схема должна выполняться. */
  anyOf?: readonly JsonSchemaLike[]
  /** Ровно одна под-схема должна выполняться. */
  oneOf?: readonly JsonSchemaLike[]
  /** Под-схема не должна выполняться. */
  not?: JsonSchemaLike
  /** Условие для if/then/else. */
  if?: JsonSchemaLike
  /** Схема, если if выполняется. */
  then?: JsonSchemaLike
  /** Схема, если if не выполняется. */
  else?: JsonSchemaLike
}

/** Keyword-ы зависимостей (legacy и современные). */
export type JsonSchemaConditionalKeywords = {
  /** Зависимости: схема или список свойств (legacy). */
  dependencies?: Record<string, JsonSchemaLike | readonly string[] | string>
  /** Свойства, обязательные при наличии указанного свойства. */
  dependentRequired?: Record<string, readonly string[]>
  /** Схемы, применяемые при наличии указанного свойства. */
  dependentSchemas?: Record<string, JsonSchemaLike>
}

/** Keyword-ы определений и ссылок в разных поколениях драфтов. */
export type JsonSchemaDefinitionKeywords = {
  /** Определения переиспользуемых схем (Draft 4–7). */
  definitions?: Record<string, JsonSchemaLike>
  /** Определения переиспользуемых схем (Draft 2019-09+). */
  $defs?: Record<string, JsonSchemaLike>
  /** Флаг рекурсивного якоря (Draft 2019-09). */
  $recursiveAnchor?: boolean
  /** Ссылка на рекурсивное определение (Draft 2019-09). */
  $recursiveRef?: string
  /** Именованный якорь для динамических ссылок (Draft 2020-12). */
  $dynamicAnchor?: string
  /** Динамическая ссылка на схему (Draft 2020-12). */
  $dynamicRef?: string
  /** Словарь поддерживаемых vocabularies. */
  $vocabulary?: Record<string, boolean>
}

/** JSON Schema в виде boolean или объекта схемы. */
export type JsonSchemaLike = boolean | JsonSchemaDictionary

/** Открытое словарное представление объекта JSON Schema. */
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
