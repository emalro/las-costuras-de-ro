import { useEffect, useRef, useState } from "react";
import { brandStyle, type Palette } from "../lib/map-style";
import { ADDRESS, CITY, HOURS, MAP_COORDS } from "../lib/site";

const STYLE_URL = "https://tiles.openfreemap.org/styles/liberty";
// Cambiar por una foto del local (en public/) cuando la haya.
const PHOTO = "/favicon.png";
const query = encodeURIComponent(`${ADDRESS}, ${CITY}`);

async function findCoords(): Promise<[number, number]> {
  const [lat, lon] = MAP_COORDS.split(",").map(parseFloat);
  if (Number.isFinite(lat) && Number.isFinite(lon)) return [lon, lat];
  // shortcut: geocodifica en cada visita (API pública, puede fallar); fijar VITE_MAP_COORDS lo evita.
  const res = await fetch(
    `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${query}`,
  );
  const [hit] = await res.json();
  if (!hit) throw new Error("Dirección no encontrada");
  return [Number(hit.lon), Number(hit.lat)];
}

// MapLibre no entiende oklch: se pasan los colores de la marca a RGB pintando un píxel.
function brandPalette(): Palette {
  const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
  const css = getComputedStyle(document.documentElement);
  const rgb = (name: string) => {
    ctx.fillStyle = css.getPropertyValue(name);
    ctx.fillRect(0, 0, 1, 1);
    return [...ctx.getImageData(0, 0, 1, 1).data.slice(0, 3)];
  };
  const background = rgb("--background");
  const mix = (name: string, amount: number) =>
    `rgb(${rgb(name).map((v, i) => Math.round(v * amount + background[i] * (1 - amount)))})`;
  return {
    background: mix("--background", 1),
    water: mix("--chart-2", 0.45),
    park: mix("--accent", 0.4),
    building: mix("--border", 1),
    road: mix("--card", 1),
    casing: mix("--primary", 0.3),
    text: mix("--foreground", 1),
  };
}

function popupCard() {
  const card = document.createElement("div");
  const add = (tag: string, text: string) => {
    const el = card.appendChild(document.createElement(tag));
    el.textContent = text;
  };
  add("strong", "Las Costuras de Ro");
  add("p", ADDRESS);
  for (const h of HOURS) add("p", `${h.label}: ${h.time}`);
  return card;
}

export function LocationMap() {
  const ref = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let map: import("maplibre-gl").Map | undefined;
    let cancelled = false;
    const fonts = ["DM Sans", "Playfair Display"].map((f) => document.fonts.load(`16px "${f}"`));
    // MapLibre usa `window`, por eso se importa solo en el navegador.
    Promise.all([
      import("maplibre-gl"),
      // MapLibre 6 con Vite necesita la URL de su worker; sin esto el mapa queda en blanco.
      import("maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url"),
      findCoords(),
      fetch(STYLE_URL).then((r) => {
        if (!r.ok) throw new Error(`Estilo del mapa: ${r.status}`);
        return r.json();
      }),
      // Si una tipografía no carga, el mapa igual se muestra.
      Promise.allSettled(fonts),
    ])
      .then(([maplibre, worker, center, style]) => {
        if (cancelled || !ref.current) return;
        maplibre.setWorkerUrl(worker.default);
        map = new maplibre.Map({
          container: ref.current,
          style: brandStyle(style, brandPalette()),
          center,
          zoom: 15.5,
          cooperativeGestures: true,
          attributionControl: { compact: false },
          locale: {
            "NavigationControl.ZoomIn": "Acercar",
            "NavigationControl.ZoomOut": "Alejar",
            "NavigationControl.ResetBearing": "Volver al norte",
            "FullscreenControl.Enter": "Ver en pantalla completa",
            "FullscreenControl.Exit": "Salir de pantalla completa",
            "GeolocateControl.FindMyLocation": "Mi ubicación",
            "GeolocateControl.LocationNotAvailable": "Ubicación no disponible",
            "Popup.Close": "Cerrar",
            "CooperativeGesturesHandler.WindowsHelpText": "Usá Ctrl + rueda para acercar el mapa",
            "CooperativeGesturesHandler.MacHelpText": "Usá ⌘ + rueda para acercar el mapa",
            "CooperativeGesturesHandler.MobileHelpText": "Usá dos dedos para mover el mapa",
          },
        });
        // Misma disposición que Google Maps: pantalla completa arriba; ubicación, brújula y zoom abajo.
        map.addControl(new maplibre.FullscreenControl(), "top-right");
        map.addControl(new maplibre.NavigationControl({ visualizePitch: true }), "bottom-right");
        map.addControl(new maplibre.GeolocateControl({}), "bottom-right");
        // Baja un poco el marcador para que la tarjeta entre arriba.
        map.panBy([0, -50], { duration: 0 });

        const pin = document.createElement("div");
        pin.className = "map-pin";
        pin.setAttribute("role", "button");
        pin.setAttribute("aria-label", "Ver dirección y horarios");
        pin.appendChild(Object.assign(document.createElement("img"), { src: PHOTO, alt: "" }));
        new maplibre.Marker({ element: pin })
          .setLngLat(center)
          .setPopup(new maplibre.Popup({ offset: 36 }).setDOMContent(popupCard()))
          .addTo(map);
      })
      .catch(() => setFailed(true));
    return () => {
      cancelled = true;
      map?.remove();
    };
  }, []);

  return (
    <div className="isolate overflow-hidden rounded-2xl border border-border bg-muted shadow-lg">
      {failed ? (
        <div className="flex h-96 lg:h-[28rem] items-center justify-center">
          <a
            href={`https://www.openstreetmap.org/search?query=${query}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary underline underline-offset-4"
          >
            Ver la ubicación en OpenStreetMap
          </a>
        </div>
      ) : (
        <div
          ref={ref}
          className="h-96 lg:h-[28rem] w-full"
          role="region"
          aria-label="Mapa de ubicación"
        />
      )}
    </div>
  );
}
