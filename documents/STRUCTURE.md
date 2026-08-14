# @cutticat/json-schema-types Structure

> File and directory organization of the CuttiCat JSON Schema types library

## Contents

- [Overview](#overview)
- [Root directory](#root-directory)
- [Configuration](#configuration)

## Overview

`@cutticat/json-schema-types` is a standalone TypeScript types library for JSON Schema. It is built
into an ESM module via tsdown. Source code lives in `lib/`, artifacts in `dist/`.

## Root directory

- `json-schema-types/`
  - `lib/` — Library source code
  - `documents/` — Documentation
  - `dist/` — Build artifacts (generated)
  - `package.json`
  - `tsconfig.json` — TypeScript configuration
  - `tsdown.config.ts` — tsdown configuration
  - `biome.json` — Biome linter and formatter
  - `.markdownlint.json`
  - `.editorconfig`
  - `.vscode/`
    - `settings.json` — shared editor settings
    - `extensions.json` — recommended VS Code / Cursor extensions
  - `.gitignore`
  - `.cursorignore`
  - `.gitattributes`
  - `LICENSE.txt`
  - `README.md`

## Configuration

- **tsconfig.json** — TypeScript configuration
- **tsdown.config.ts** — build from `lib/index.ts` to `dist/`, ESM + d.ts
- **biome.json** — formatting and linting
- **.markdownlint.json** — Markdown line length **100** (MD013); see
  [STYLE_GUIDE.md](STYLE_GUIDE.md#markdown)
- **.vscode/settings.json** — shared VS Code / Cursor settings
- **.vscode/extensions.json** — Biome + markdownlint recommendations
