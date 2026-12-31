import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    projects: [
      { extends: true, test: { name: "unit", include: ["src/**/*.test.ts"] } },
      // The packed package, once `pnpm build` has built it.
      { extends: true, test: { name: "package", include: ["test/package/*.test.ts"] } },
    ],
  },
});
