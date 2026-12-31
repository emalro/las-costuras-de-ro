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
export const MAP_COORDS = env(import.meta.env.VITE_MAP_COORDS);
export const CITY = "Rosario, Santa Fe, Argentina";
