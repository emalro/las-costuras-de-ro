// Datos públicos del negocio. Se leen al compilar: al cambiar una variable hay que redesplegar.
const env = (value: string | undefined) => value?.trim() ?? "";

export const SITE_URL = env(import.meta.env.VITE_SITE_URL).replace(/\/+$/, "");
export const WHATSAPP = env(import.meta.env.VITE_WHATSAPP);
export const WHATSAPP_URL = WHATSAPP
  ? `https://wa.me/${WHATSAPP.replace(/\D/g, "")}?text=${encodeURIComponent("Hola, quiero consultar por un arreglo.")}`
  : "";
export const INSTAGRAM_URL = env(import.meta.env.VITE_INSTAGRAM_URL);
export const FACEBOOK_URL = env(import.meta.env.VITE_FACEBOOK_URL);
export const ADDRESS = env(import.meta.env.VITE_ADDRESS);
// Por defecto, el punto de la ficha de Google Maps; si cambia la dirección, cambiar también esto.
export const MAP_COORDS = env(import.meta.env.VITE_MAP_COORDS) || "-32.8746013,-60.6937428";
export const CITY = "Rosario, Santa Fe, Argentina";

// Horarios según la ficha de Google; si cambian allá, cambiarlos acá.
export const HOURS = [
  { label: "Lunes a viernes", time: "10 a 19 h", schema: "Mo-Fr 10:00-19:00" },
  { label: "Sábado", time: "10 a 12:30 h", schema: "Sa 10:00-12:30" },
  { label: "Domingo", time: "Cerrado", schema: "" },
];
