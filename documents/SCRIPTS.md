# @cutticat/json-schema-types Scripts

> Documentation for [`package.json`](../package.json) scripts in the JSON Schema types library

## Contents

- [Overview](#overview)
- [Requirements](#requirements)
- [Build](#build)
- [Packing](#packing)
- [Linting and formatting](#linting-and-formatting)
- [Git hooks](#git-hooks)

## Overview

Scripts for developing, building, and checking code quality in the JSON Schema types library.

## Requirements

- **Node.js**: >= 24.14.0
- **pnpm**: >= 12.21.0

## Build

### `build`

```bash
pnpm run build
```

**Description**: Type-checks TypeScript and builds the library via tsdown
**Command**: `tsc -p ./tsconfig.build.json && tsdown`
**Output**: Files in `dist/` (index.js, index.d.ts, source maps). tsdown clears the output before
each build, so there is no separate `clean` script.
**Types**: `tsconfig.build.json` enables `isolatedDeclarations`, so every export needs an explicit
type and tsdown emits `.d.ts` with oxc.

## Packing

`prepack` / `postpack` run automatically on `pnpm pack` and `pnpm publish`.
Relative README links (`documents/…`) become GitFlic blob URLs for npm; git
keeps the relative ones.

`prepack` keeps the original next to it as `.README.md.orig` and `postpack` moves it back, so
uncommitted README edits survive packing. `pnpm pack --dry-run` runs `prepack` but not `postpack`:
run `pnpm exec md-url-map restore` afterwards (the next `pack` refuses until you do).

### `prepack`

```bash
pnpm run prepack
```

**Description**: Rewrites relative destinations in `README.md` via
[`@cutticat/md-url-map`](https://www.npmjs.com/package/@cutticat/md-url-map)
**Command**: `md-url-map pack`

### `postpack`

```bash
pnpm run postpack
```

**Description**: Puts the original `README.md` back from the backup `prepack` left
**Command**: `md-url-map restore`

## Linting and formatting

Uses [Biome](https://biomejs.dev/) for style checks, formatting and import order. The style rules it
enforces are listed in [STYLE_GUIDE.md](./STYLE_GUIDE.md#checked-by-tools). Biome's Markdown
formatter is off: markdownlint (`.markdownlint.json`) owns Markdown.

### `lint`

```bash
pnpm run lint
```

**Description**: Checks code against rules and reports issues
**Command**: `biome check .`

### `lint:fix`

```bash
pnpm run lint:fix
```

**Description**: Automatically fixes safe issues and sorts imports
**Command**: `biome check --write .`

### `lint:fix:unsafe`

```bash
pnpm run lint:fix:unsafe
```

**Description**: Aggressive auto-fix (including potentially unsafe changes)
**Command**: `biome check --write --unsafe .`
**Warning**: May introduce unwanted changes

### `format`

```bash
pnpm run format
```

**Description**: Formats files according to project settings
**Command**: `biome format --write .`

### `format:check`

```bash
pnpm run format:check
```

**Description**: Checks formatting without making changes
**Command**: `biome format .`
**Usage**: In CI/CD for verification without auto-fix

## Git hooks

### `prepare`

```bash
pnpm run prepare
```

**Description**: Installs git hooks from `.husky/`; `pnpm install` runs it by itself. Without
`.git` (a CI artifact, a tarball) husky does nothing and exits with 0  
**Command**: `husky`

| Hook | Checks | Time |
| --- | --- | --- |
| `pre-commit` | `biome check --staged` on staged files | seconds |
| `pre-push` | `lint`, `build` on each pushed branch tip | seconds |

`pre-push` runs the same scripts as [`gitflic-ci.yaml`](../gitflic-ci.yaml) except publishing.
Change both together: a library that adapts its CI adapts the hook too. The hook prints the
Node.js it runs on: a Git GUI or a non-interactive shell may pick another one from `PATH`. What
the hooks check and how to skip them: see [CONTRIBUTING.md](./CONTRIBUTING.md#git-hooks).
