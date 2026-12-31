// @ts-expect-error -- "bun:test" lo provee bun; el proyecto no instala sus tipos.
import { expect, test } from "bun:test";
import { brandStyle } from "./map-style";

const c = {
  background: "bg",
  water: "w",
  park: "p",
  building: "b",
  road: "r",
  casing: "k",
  text: "t",
};

test("repinta por capa de datos y usa las tipografías de la página", () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const out: any = brandStyle(
    {
      version: 8,
      glyphs: "x",
      sources: {},
      layers: [
        { id: "a", type: "fill", source: "s", "source-layer": "water" },
        { id: "road_casing", type: "line", source: "s", "source-layer": "transportation" },
        {
          id: "town",
          type: "symbol",
          source: "s",
          "source-layer": "place",
          layout: { "text-field": "n" },
        },
      ],
    },
    c,
  );
  expect(out.glyphs).toBeUndefined();
  expect(out.layers[0].paint["fill-color"]).toBe("w");
  expect(out.layers[1].paint["line-color"]).toBe("k");
  expect(out.layers[2].layout["text-font"]).toEqual(["Playfair Display"]);
});
