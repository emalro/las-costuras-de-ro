import type { StyleSpecification } from "maplibre-gl";

export type Palette = Record<
  "background" | "water" | "park" | "building" | "road" | "casing" | "text",
  string
>;

// Repinta un estilo OpenMapTiles según la capa de datos, sin depender de los ids de cada capa.
export function brandStyle(style: StyleSpecification, c: Palette): StyleSpecification {
  const layers = style.layers.map((original) => {
    // El tipo de MapLibre es una unión por capa; acá solo se tocan claves de pintura.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const layer = structuredClone(original) as any;
    const source: string = layer["source-layer"] ?? "";
    const paint = (layer.paint ??= {});
    if (layer.type === "background") paint["background-color"] = c.background;
    else if (layer.type === "fill") {
      const color =
        source === "water"
          ? c.water
          : source === "park" || source === "landcover"
            ? c.park
            : source === "building"
              ? c.building
              : source === "transportation"
                ? c.road
                : c.background;
      paint["fill-color"] = color;
      delete paint["fill-pattern"];
    } else if (layer.type === "fill-extrusion") {
      paint["fill-extrusion-color"] = c.building;
    } else if (layer.type === "line") {
      paint["line-color"] =
        source === "waterway"
          ? c.water
          : source === "transportation" && !layer.id.includes("casing")
            ? c.road
            : c.casing;
    } else if (layer.type === "symbol" && layer.layout?.["text-field"]) {
      // Sin `glyphs`, MapLibre dibuja el texto con las tipografías web de la página.
      layer.layout["text-font"] = [source === "place" ? "Playfair Display" : "DM Sans"];
      paint["text-color"] = c.text;
      paint["text-halo-color"] = c.background;
    }
    return layer;
  });
  const { glyphs: _glyphs, ...rest } = style;
  return { ...rest, layers };
}
