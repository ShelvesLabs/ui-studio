import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts", "src/core.ts", "src/renderer.ts", "src/codegen.ts", "src/editor.ts"],
  format: ["esm"],
  platform: "browser",
  target: "es2022",
  // Declarations through the TypeScript 6 API (the `typescript` alias); TS 7 only typechecks.
  dts: { generator: "tsc" },
  clean: true,
  // The embedding app brings these, at the versions it has.
  deps: { neverBundle: [/^@shelveslabs\/ui(\/.*)?$/, /^react(\/.*)?$/, /^react-dom(\/.*)?$/] },
  outputOptions: { comments: { legal: true, annotation: true, jsdoc: false } },
});
