import { defineConfig } from "tsdown"

export default defineConfig([
  {
    entry: "./lib/index.ts",
    format: ["esm"],
    platform: "neutral",
    tsconfig: "./tsconfig.json",
    outDir: "./dist",
    clean: true,
    dts: true,
  },
])
