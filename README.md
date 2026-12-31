# @shelveslabs/ui-studio

[![CI](https://github.com/shelveslabs/ui-studio/actions/workflows/ci.yml/badge.svg)](https://github.com/shelveslabs/ui-studio/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/@shelveslabs/ui-studio?logo=npm&color=cb3837)](https://www.npmjs.com/package/@shelveslabs/ui-studio)

UI Studio: put the real `@shelveslabs/ui` components together on a Quick Access panel, a side panel,
a page or a dialog at the Steam Deck's size, feed them test data, try them, and export the result as
a small React and TypeScript app that builds without the Studio. Nothing in it talks to Steam, a
host or a server.

Use it on the [Shelves Labs site](https://shelveslabs.github.io/packages/ui/studio/), or embed it in a
React app.

## Embed it

```sh
pnpm add @shelveslabs/ui-studio @shelveslabs/ui react react-dom
```

```tsx
import "@shelveslabs/ui/tokens.css";
import "@shelveslabs/ui/base.css";
import "@shelveslabs/ui-studio/studio.css";
import { Studio } from "@shelveslabs/ui-studio/editor";

export function Page() {
  return <Studio />;
}
```

The Studio takes the page it is given and keeps the open project in the browser's own storage. Give
it a page with nothing else on it.

## Without the editor

A project is a JSON file. The other entries open one, draw it and turn it into code, also outside a
browser:

```ts
import { exportProject, exportVersions } from "@shelveslabs/ui-studio/codegen";
import { parseProject } from "@shelveslabs/ui-studio/core";

const opened = parseProject(text);
if (!opened.ok) throw new Error(opened.errors.join(" "));
for (const file of exportProject(opened.project, exportVersions())) save(file.path, file.content);
```

## Any version of the library

`@shelveslabs/ui` is a peer dependency (`>=1.0.0 <2.0.0`). The Studio draws with the library the
app has installed and reads its version from it: a new project records that version and an export
pins it. A component that the installed library does not have is left out of the palette
(`MISSING` lists them) instead of failing.

## Entry points

| Import | What it has |
|---|---|
| `@shelveslabs/ui-studio/editor` | `Studio`, the editor |
| `@shelveslabs/ui-studio/core` | The project model, the component catalog and the examples |
| `@shelveslabs/ui-studio/renderer` | Draws a project's screens with test data and local state |
| `@shelveslabs/ui-studio/codegen` | Turns a project into a React and TypeScript app |
| `@shelveslabs/ui-studio/studio.css` | The editor's stylesheet |

## Development

```sh
pnpm install
pnpm dev        # the Studio on a page of its own
pnpm check      # format, lint, types, tests and the build
pnpm check:pack # the packed package, as an app gets it
```

## License

MIT
