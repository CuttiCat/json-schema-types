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
  - `tsconfig.build.json` — TypeScript configuration for the build
  - `tsdown.config.ts` — tsdown configuration
  - `biome.json` — Biome linter and formatter
  - `pnpm-workspace.yaml` — pnpm dependency permissions
  - `.markdownlint.json`
  - `.editorconfig`
  - `.husky/` — git hooks (`pre-commit`, `pre-push`), installed by `pnpm install`
  - `.vscode/`
    - `settings.json` — shared editor settings
    - `extensions.json` — recommended VS Code extensions
  - `.gitignore`
  - `.gitattributes`
  - `LICENSE.txt`
  - `README.md`

## Configuration

- **package.json** `imports` — subpath import `#/*` → `./lib/*`
- **tsconfig.json** — TypeScript 7 for `lib/`; `.ts` import extensions and erasable syntax only;
  `lib` matches the `engines.node` floor
- **tsconfig.build.json** — extends tsconfig, only `lib/` for build, with `isolatedDeclarations`
- **tsdown.config.ts** — build from `lib/index.ts` to `dist/`, ESM + d.ts
- **biome.json** — lint, format and import order (Markdown formatter off); the rules it
  enforces are listed in [STYLE_GUIDE.md](STYLE_GUIDE.md#checked-by-tools)
- **pnpm-workspace.yaml** — pnpm dependency permissions; tsdown agent skills are denied;
  `@cutticat/*` skips the one-day `minimumReleaseAge` delay, since our own CI publishes it
- **.markdownlint.json** — Markdown line length **100** (MD013); see
  [STYLE_GUIDE.md](STYLE_GUIDE.md#markdown)
- **.vscode/settings.json** — shared VS Code settings
- **.vscode/extensions.json** — Biome, markdownlint and TypeScript 7 recommendations
