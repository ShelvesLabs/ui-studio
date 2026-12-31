// The editor's stylesheet ships beside the bundle as "@shelveslabs/ui-studio/studio.css".
import { copyFileSync } from "node:fs";

copyFileSync("src/editor/studio.css", "dist/studio.css");
