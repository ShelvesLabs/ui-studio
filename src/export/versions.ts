// The versions an export pins. The library, React and React DOM are the ones installed beside the
// Studio, read from their own package.json. The build tools of the exported app and React's types
// are in versions.json beside this file, which Renovate keeps on the registry's versions.
import ui from "@shelveslabs/ui/package.json" with { type: "json" };
import reactDom from "react-dom/package.json" with { type: "json" };
import react from "react/package.json" with { type: "json" };
import studio from "../../package.json" with { type: "json" };
import tools from "./versions.json" with { type: "json" };

/** The Studio's own version, written in the head of every exported file. */
export const STUDIO_VERSION: string = studio.version;

/** The versions an exported app pins. */
export interface ExportVersions {
  studio: string;
  react: string;
  reactDom: string;
  typesReact: string;
  typesReactDom: string;
  typescript: string;
  vite: string;
  vitePluginReact: string;
}

/** What is installed beside the Studio, or what an embedding app says it draws with. */
export interface InstalledVersions {
  ui: string;
  react: string;
  reactDom: string;
}

/** A plain release version, or a clear failure when a package reports something else. */
function plain(name: string, version: string): string {
  if (!/^\d+\.\d+\.\d+/.test(version)) throw new Error(`${name} reports version "${version}"`);
  return version;
}

/** The versions installed beside the Studio. */
export const INSTALLED: InstalledVersions = {
  ui: plain("@shelveslabs/ui", ui.version),
  react: plain("react", react.version),
  reactDom: plain("react-dom", reactDom.version),
};

/** What an exported app pins, for the versions the embedding app draws with. */
export function exportVersions(installed: InstalledVersions = INSTALLED): ExportVersions {
  return {
    studio: STUDIO_VERSION,
    react: installed.react,
    reactDom: installed.reactDom,
    typesReact: tools["@types/react"],
    typesReactDom: tools["@types/react-dom"],
    typescript: tools.typescript,
    vite: tools.vite,
    vitePluginReact: tools["@vitejs/plugin-react"],
  };
}

/** The @shelveslabs/ui the Studio draws with, and that a new project records. */
export const UI_VERSION = INSTALLED.ui;
