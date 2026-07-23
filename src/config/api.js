/** Même base URL que l'app Flutter (`lib/Utils/network.dart`). */
export const API_BASE_URL =
  import.meta.env.VITE_API_URL ??
  'https://e-louma-backend-production.up.railway.app/api/v1';

export const PRODUCTS_LIMIT = Number(import.meta.env.VITE_PRODUCTS_LIMIT) || 50;

/** Nombre d'articles affichés sur le site (le reste via l'app). */
export const SITE_PRODUCTS_DISPLAY_LIMIT = 10;
