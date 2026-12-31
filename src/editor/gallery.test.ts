import { expect, it } from "vitest";
import { galleryLink } from "./gallery.ts";

const COMPONENTS = "https://shelveslabs.github.io/packages/ui/components";

it("links a component to its page, or to its part of the page it shares", () => {
  expect(galleryLink("ShQamHeader")).toBe(`${COMPONENTS}/sh-qam-header/`);
  expect(galleryLink("ShIndent")).toBe(`${COMPONENTS}/sh-row/#sh-indent`);
});
