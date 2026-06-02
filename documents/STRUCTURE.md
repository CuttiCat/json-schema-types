# Структура @cutticat/json-schema-types

> Организация файлов и директорий библиотеки типов JSON Schema CuttiCat

## Содержание

- [Обзор](#обзор)
- [Корневая директория](#корневая-директория)
- [Конфигурация](#конфигурация)

## Обзор

`@cutticat/json-schema-types` — standalone-библиотека TypeScript-типов для JSON Schema. Собирается в ESM-модуль через tsdown. Исходники в `lib/`, артефакты — в `dist/`.

## Корневая директория

```txt
json-schema-types/
├── lib/                     # Исходный код библиотеки
├── documents/               # Документация
├── dist/                    # Артефакты сборки (генерируется)
├── package.json
├── tsconfig.json            # Конфигурация TypeScript
├── tsdown.config.ts         # Конфигурация tsdown
├── biome.json               # Линтер и форматтер Biome
├── .editorconfig
├── .gitignore
├── .cursorignore
├── .gitattributes
├── LICENSE.txt
└── README.md
```

## Конфигурация

- **tsconfig.json** — конфигурация TypeScript
- **tsdown.config.ts** — сборка из `lib/index.ts` в `dist/`, ESM + d.ts
- **biome.json** — форматирование и линтинг
