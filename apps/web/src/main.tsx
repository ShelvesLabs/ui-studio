// The Studio on a page of its own, from this repository's sources: what `pnpm dev` serves. The
// site embeds the published package the same way.
import "@shelveslabs/ui/tokens.css";
import "@shelveslabs/ui/base.css";
import "../../../src/editor/studio.css";
import { createRoot } from "react-dom/client";
import { Studio } from "../../../src/editor.ts";

const root = document.getElementById("studio");
if (root) createRoot(root).render(<Studio />);
