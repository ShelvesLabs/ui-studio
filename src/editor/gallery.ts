const COMPONENTS = "https://shelveslabs.github.io/packages/ui/components/";

// Pieces the gallery shows on the page of the component they go with.
const SHARED: Readonly<Record<string, string>> = {
  ShBlock: "sh-block-grid/#sh-block",
  ShIndent: "sh-row/#sh-indent",
  ShTileGrid: "sh-tile/#sh-tile-grid",
};

const slugOf = (name: string) =>
  name
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();

/** The component's place in the library's published gallery. */
export const galleryLink = (name: string) => COMPONENTS + (SHARED[name] ?? `${slugOf(name)}/`);
