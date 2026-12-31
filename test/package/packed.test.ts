// The packed package, installed in an empty folder with its peers, as a consumer gets it.
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, realpathSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import ts from "typescript";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const root = join(import.meta.dirname, "..", "..");
const folder = mkdtempSync(join(tmpdir(), "ui-studio-packed-"));
const modules = join(folder, "node_modules");
const installed = join(modules, "@shelveslabs", "ui-studio");
const ENTRIES = ["index", "core", "renderer", "codegen", "editor"];
// The peers, and their types for the consumer below, as an install would put them.
const BESIDE = ["@shelveslabs/ui", "react", "react-dom", "@types/react", "@types/react-dom"];
/** The functions a reader starts from, each with an example. */
const STARTS = ["Studio", "drawScreen", "exportProject", "parseProject"];

const CONSUMER = `
import { exportProject, exportVersions } from "@shelveslabs/ui-studio/codegen";
import { parseProject } from "@shelveslabs/ui-studio/core";
import { Studio } from "@shelveslabs/ui-studio/editor";
import { drawScreen, initialState } from "@shelveslabs/ui-studio/renderer";

export const page = <Studio />;
export function files(text: string): string[] {
  const opened = parseProject(text);
  if (!opened.ok) return opened.errors;
  return exportProject(opened.project, exportVersions()).map((file) => file.path);
}
export function drawn(text: string) {
  const opened = parseProject(text);
  if (!opened.ok) return null;
  const { project } = opened;
  return drawScreen(project.start, { project, state: initialState(project), run: () => {} });
}
`;

const RUN = `
import { ShProvider } from "@shelveslabs/ui";
import { exportProject, exportVersions } from "@shelveslabs/ui-studio/codegen";
import { parseProject, quickSettings, serializeProject } from "@shelveslabs/ui-studio/core";
import { drawScreen, initialState } from "@shelveslabs/ui-studio/renderer";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const { ok, project } = parseProject(serializeProject(quickSettings("1.0.0")).text);
const screen = drawScreen(project.start, { project, state: initialState(project), run: () => {} });
const html = renderToStaticMarkup(createElement(ShProvider, { pluginId: "t", surface: "qam" }, screen));
const files = exportProject(project, exportVersions()).map((file) => file.path);
console.log(JSON.stringify({ ok, drawn: html.includes("Northern Lights"), files }));
`;

const node = (code: string) =>
  JSON.parse(
    execFileSync("node", ["--input-type=module", "-e", code], { cwd: folder, encoding: "utf8" }),
  );

function link(name: string): void {
  mkdirSync(join(modules, name, ".."), { recursive: true });
  symlinkSync(realpathSync(join(root, "node_modules", name)), join(modules, name));
}

interface Exported {
  name: string;
  doc: string;
  tags: string[];
}

/** What an entry's declarations export, with the doc of each name. */
function exportsOf(entry: string): Exported[] {
  const file = join(installed, "dist", `${entry}.d.ts`);
  const program = ts.createProgram([file], { noEmit: true, skipLibCheck: true });
  const checker = program.getTypeChecker();
  const source = program.getSourceFile(file);
  const module = source && checker.getSymbolAtLocation(source);
  if (!module) throw new Error(`no module in ${file}`);
  return checker.getExportsOfModule(module).map((symbol) => {
    const own = symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
    return {
      name: symbol.name,
      doc: ts.displayPartsToString(own.getDocumentationComment(checker)),
      tags: own.getJsDocTags(checker).map((tag) => tag.name),
    };
  });
}

let packed: string[] = [];

beforeAll(() => {
  const out = execFileSync(
    "npm",
    ["pack", "--json", "--ignore-scripts", "--pack-destination", folder],
    { cwd: root, encoding: "utf8" },
  );
  const [tarball] = JSON.parse(out) as { filename: string; files: { path: string }[] }[];
  if (!tarball) throw new Error("npm pack gave nothing");
  packed = tarball.files.map((f) => f.path).sort();
  mkdirSync(installed, { recursive: true });
  const archive = join(folder, tarball.filename);
  execFileSync("tar", ["-xzf", archive, "-C", installed, "--strip-components=1"]);
  for (const name of BESIDE) link(name);
  writeFileSync(join(folder, "package.json"), '{ "type": "module" }\n');
}, 60_000);

afterAll(() => rmSync(folder, { recursive: true, force: true }));

describe("the packed package", () => {
  it("holds the build, the stylesheet, the readme and the license, and no source or test", () => {
    const beside = packed.filter((path) => !path.startsWith("dist/") && path !== "CHANGELOG.md");
    expect(beside).toEqual(["LICENSE", "README.md", "package.json"]);
    expect(packed).toContain("dist/studio.css");
    for (const entry of ENTRIES)
      expect(packed).toEqual(expect.arrayContaining([`dist/${entry}.js`, `dist/${entry}.d.ts`]));
  });

  it("documents every export, with an example where a reader starts", () => {
    const all = ENTRIES.flatMap(exportsOf);
    expect(all.filter(({ doc }) => !doc).map(({ name }) => name)).toEqual([]);
    const shown = all.filter(({ tags }) => tags.includes("example")).map(({ name }) => name);
    expect([...new Set(shown)].sort()).toEqual(STARTS);
  });

  it("loads every entry beside its peers, without a browser", () => {
    const names = ENTRIES.map((e) => `@shelveslabs/ui-studio${e === "index" ? "" : `/${e}`}`);
    const counts = `const n = []; for (const e of ${JSON.stringify(names)}) n.push(Object.keys(await import(e)).length); console.log(JSON.stringify(n));`;
    for (const count of node(counts)) expect(count).toBeGreaterThan(0);
  });

  it("opens, draws and exports a project", () => {
    const { ok, drawn, files } = node(RUN);
    expect(ok).toBe(true);
    expect(drawn).toBe(true);
    expect(files).toEqual(expect.arrayContaining(["package.json", "src/App.tsx"]));
  });

  it("type checks an app that embeds it", { timeout: 60_000 }, () => {
    const file = join(folder, "consumer.tsx");
    writeFileSync(file, CONSUMER);
    const program = ts.createProgram([file], {
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      target: ts.ScriptTarget.ES2022,
      jsx: ts.JsxEmit.ReactJSX,
      types: [],
      strict: true,
      skipLibCheck: true,
      noEmit: true,
    });
    const errors = ts.getPreEmitDiagnostics(program);
    expect(errors.map((e) => ts.flattenDiagnosticMessageText(e.messageText, "\n"))).toEqual([]);
  });
});
