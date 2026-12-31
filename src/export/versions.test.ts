import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { CATALOG, MISSING } from "../catalog/catalog.ts";
import { INSTALLED, UI_VERSION, exportVersions } from "./versions.ts";

const installed = (name: string) =>
  (JSON.parse(readFileSync(`node_modules/${name}/package.json`, "utf8")) as { version: string })
    .version;

describe("versions come from what is installed, not from a pin in the Studio", () => {
  it("reads @shelveslabs/ui, React and React DOM from their own package.json", () => {
    expect(UI_VERSION).toBe(installed("@shelveslabs/ui"));
    expect(INSTALLED.react).toBe(installed("react"));
    expect(INSTALLED.reactDom).toBe(installed("react-dom"));
  });

  it("lets an embedding app say what it draws with", () => {
    const versions = exportVersions({ ui: "1.4.0", react: "19.9.0", reactDom: "19.9.0" });
    expect(versions.react).toBe("19.9.0");
    expect(versions.typescript).toMatch(/^\d+\.\d+\.\d+$/);
  });

  it("offers every catalog component the installed library has", () => {
    expect(MISSING).toEqual([]);
    expect(CATALOG.every((entry) => typeof entry.component !== "undefined")).toBe(true);
  });
});
