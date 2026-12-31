// Turns a Studio project into a small React and TypeScript app that builds without the Studio.
export { exportProject, pascalCase, slug, type ExportFile } from "./export/generate.ts";
export {
  INSTALLED,
  STUDIO_VERSION,
  UI_VERSION,
  exportVersions,
  type ExportVersions,
  type InstalledVersions,
} from "./export/versions.ts";
