import type { JsonSchemaDraft03 } from "./draft-03.ts"
import type { JsonSchemaDraft04 } from "./draft-04.ts"
import type { JsonSchemaDraft06 } from "./draft-06.ts"
import type { JsonSchemaDraft07 } from "./draft-07.ts"
import type { JsonSchemaDraft201909 } from "./draft-2019-09.ts"
import type { JsonSchemaDraft202012 } from "./draft-2020-12.ts"

/** Identifiers of supported JSON Schema drafts. */
export type JsonSchemaDraftVersion =
  | "draft-03"
  | "draft-04"
  | "draft-06"
  | "draft-07"
  | "draft-2019-09"
  | "draft-2020-12"

/** Maps a draft identifier to its schema type. */
export type JsonSchemaByDraft = {
  /** JSON Schema Draft 3. */
  "draft-03": JsonSchemaDraft03
  /** JSON Schema Draft 4. */
  "draft-04": JsonSchemaDraft04
  /** JSON Schema Draft 6. */
  "draft-06": JsonSchemaDraft06
  /** JSON Schema Draft 7. */
  "draft-07": JsonSchemaDraft07
  /** JSON Schema Draft 2019-09. */
  "draft-2019-09": JsonSchemaDraft201909
  /** JSON Schema Draft 2020-12. */
  "draft-2020-12": JsonSchemaDraft202012
}

/** Union of all schema types supported by the package. */
export type AnyJsonSchema =
  | JsonSchemaDraft03
  | JsonSchemaDraft04
  | JsonSchemaDraft06
  | JsonSchemaDraft07
  | JsonSchemaDraft201909
  | JsonSchemaDraft202012
