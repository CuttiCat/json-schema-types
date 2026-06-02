# @cutticat/json-schema-types

Библиотека TypeScript-типов для всех версий спецификации JSON Schema (Draft 3, 4, 6, 7, 2019-09, 2020-12).

## Содержание

- [Обзор](#обзор)
- [Установка](#установка)
- [Быстрый старт](#быстрый-старт)
- [API](#api)
- [Документация](#документация)
- [Требования](#требования)

## Обзор

Библиотека предоставляет строго типизированные определения для объектов JSON Schema по официальным спецификациям. Поддерживаются все основные драфты: Draft 3, 4, 6, 7, 2019-09 и 2020-12. Типы включают inline JSDoc на русском для всех полей.

## Установка

```bash
pnpm i @cutticat/json-schema-types
```

## Быстрый старт

```typescript
import type {
  JsonSchemaDraft07,
  JsonSchemaDraft202012,
  AnyJsonSchema,
  JsonSchemaByDraft,
  JsonSchemaDraftVersion,
} from "@cutticat/json-schema-types"

// Типизация схемы конкретного драфта
const schema07: JsonSchemaDraft07 = {
  $schema: "http://json-schema.org/draft-07/schema#",
  type: "object",
  properties: {
    name: { type: "string" },
    age: { type: "integer", minimum: 0 },
  },
  required: ["name"],
}

// Union всех поддерживаемых схем
function validateSchema(schema: AnyJsonSchema) {
  // ...
}

// Тип по идентификатору драфта
type SchemaForDraft<V extends JsonSchemaDraftVersion> = JsonSchemaByDraft[V]
```

## API

### Общие типы (shared)

- `JsonPrimitive` — примитивные JSON-значения (string | number | boolean | null)
- `JsonValue` — любое валидное JSON-значение
- `JsonObject`, `JsonArray` — объект и массив
- `JsonSchemaPrimitiveType`, `JsonSchemaType` — значения keyword `type`
- `JsonSchemaCommonKeywords` — общие метаданные и аннотации
- `JsonSchemaNumericKeywords` — валидация чисел
- `JsonSchemaStringKeywords` — валидация строк
- `JsonSchemaArrayKeywords` — валидация массивов
- `JsonSchemaObjectKeywords` — валидация объектов
- `JsonSchemaCompositionKeywords` — allOf, anyOf, oneOf, not, if/then/else
- `JsonSchemaConditionalKeywords` — dependencies, dependentRequired, dependentSchemas
- `JsonSchemaDefinitionKeywords` — definitions, $defs, $ref, $anchor и др.
- `JsonSchemaLike`, `JsonSchemaDictionary` — boolean-схема или объект

### Типы по драфтам

- `JsonSchemaDraft03`, `JsonSchemaDraft03Type`, `JsonSchemaDraft03Like`
- `JsonSchemaDraft04`, `JsonSchemaDraft04Type`, `JsonSchemaDraft04Like`
- `JsonSchemaDraft06`, `JsonSchemaDraft06Object`, `JsonSchemaDraft06Like`
- `JsonSchemaDraft07`, `JsonSchemaDraft07Object`, `JsonSchemaDraft07Like`
- `JsonSchemaDraft201909`, `JsonSchemaDraft201909Object`, `JsonSchemaDraft201909Like`
- `JsonSchemaDraft202012`, `JsonSchemaDraft202012Object`, `JsonSchemaDraft202012Like`

### Реестр и агрегаты

- `JsonSchemaDraftVersion` — union идентификаторов драфтов
- `JsonSchemaByDraft` — сопоставление драфта с типом схемы
- `AnyJsonSchema` — union всех типов схем

## Документация

Подробная документация:

- [Структура проекта](documents/STRUCTURE.md)
- [Скрипты](documents/SCRIPTS.md)
- [Руководство по стилю](documents/STYLE_GUIDE.md)

Полная документация API доступна в JSDoc-комментариях. Используйте автодополнение IDE для просмотра.

## Требования

- Node.js >= 22.0.0
- pnpm >= 10.17.0
- TypeScript >= 5.9.0
