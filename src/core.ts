// The project model and the component catalog, with no React editor: what an editor, a renderer
// or a code generator built on the Studio shares.
export { CATALOG, CATEGORIES, ICONS, MISSING, catalogEntry } from "./catalog/catalog.ts";
export {
  VALUE_TYPE,
  defineComponent,
  lit,
  type CatalogEntry,
  type Category,
  type ComponentSpec,
  type PropKind,
  type PropSpec,
  type PropSpecs,
  type SlotSpec,
  type StudioComponent,
} from "./catalog/spec.ts";
export type { Scope } from "./model/paths.ts";
export { COLOR_TOKENS, tokenFits, type ColorToken } from "./catalog/tokens.ts";
export { EXAMPLES, quickSettings, renameDialog } from "./examples/examples.ts";
export { createNode, placeForNew, type Selection } from "./model/create.ts";
export {
  cloneWithNewIds,
  duplicateNode,
  indentNode,
  insertNode,
  locate,
  moveNode,
  outdentNode,
  removeNode,
  updateNode,
  type Place,
} from "./model/edit.ts";
export {
  checkProject,
  loadProject,
  parseProject,
  serializeProject,
  type Loaded,
} from "./model/load.ts";
export {
  PROJECT_FORMAT,
  PROJECT_VERSION,
  blankProject,
  emptyNode,
  findNode,
  newId,
  type Action,
  type Literal,
  type PropValue,
  type Screen,
  type ScreenSurface,
  type StudioNode,
  type StudioProject,
} from "./model/project.ts";
