import { useEffect, useRef, useState } from "react";
import { ADDRESS, CITY, MAP_COORDS } from "../lib/site";

const query = encodeURIComponent(`${ADDRESS}, ${CITY}`);

async function findCoords(): Promise<[number, number]> {
  const [lat, lon] = MAP_COORDS.split(",").map(parseFloat);
  if (Number.isFinite(lat) && Number.isFinite(lon)) return [lat, lon];
  // shortcut: geocodifica en cada visita (API pública, poco tráfico); fijar VITE_MAP_COORDS lo evita.
  const res = await fetch(
    `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${query}`,
  );
  const [hit] = await res.json();
  if (!hit) throw new Error("Dirección no encontrada");
  return [Number(hit.lat), Number(hit.lon)];
}

export function LocationMap() {
  const ref = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let map: import("leaflet").Map | undefined;
    let cancelled = false;
    // Leaflet usa `window`, por eso se importa solo en el navegador.
    Promise.all([import("leaflet"), findCoords()])
      .then(([{ default: L }, coords]) => {
        if (cancelled || !ref.current) return;
        map = L.map(ref.current, { scrollWheelZoom: false, dragging: !L.Browser.mobile }).setView(
          coords,
          16,
        );
        L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 19,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        }).addTo(map);
        const icon = L.divIcon({ className: "map-pin", iconSize: [32, 32], iconAnchor: [16, 39] });
        L.marker(coords, { icon, title: ADDRESS, alt: ADDRESS }).addTo(map);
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
        <div className="flex h-80 items-center justify-center">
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
        <div ref={ref} className="h-80 w-full" role="region" aria-label="Mapa de ubicación" />
      )}
    </div>
  );
}
