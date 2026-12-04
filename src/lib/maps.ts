export type YandexCoords = [number, number];

type YandexEvent = { get: (name: string) => YandexCoords };

export type YandexPlacemark = {
  geometry: { setCoordinates: (coords: YandexCoords) => void };
};

export type YandexMapInstance = {
  events: { add: (name: string, handler: (event: YandexEvent) => void) => void };
  geoObjects: { add: (object: YandexPlacemark) => void };
  setCenter: (coords: YandexCoords, zoom?: number) => void;
  destroy: () => void;
};

type YandexApi = {
  ready: (callback: () => void) => void;
  Map: new (
    element: HTMLElement,
    options: Record<string, unknown>,
  ) => YandexMapInstance;
  Placemark: new (
    coords: YandexCoords,
    properties?: Record<string, unknown>,
    options?: Record<string, unknown>,
  ) => YandexPlacemark;
};

declare global {
  interface Window {
    ymaps?: YandexApi;
  }
}

// Yandex Maps JavaScript API kaliti (Vercel: VITE_YANDEX_MAPS_KEY).
export const YANDEX_KEY = (import.meta.env.VITE_YANDEX_MAPS_KEY ?? "").trim();
export const hasYandexMap = YANDEX_KEY.length > 0;

// Kalitsiz ishlaydigan Esri tayllari (mavzuga mos: qorong'i va yorug').
export const TILES: Record<"dark" | "light", string> = {
  dark: "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}",
  light:
    "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}",
};

export const TILES_ATTRIBUTION = "Tiles &copy; Esri";

let loader: Promise<YandexApi> | null = null;

export const loadYandex = (key: string): Promise<YandexApi> => {
  if (loader) return loader;

  loader = new Promise<YandexApi>((resolve, reject) => {
    const existing = window.ymaps;
    if (existing) {
      existing.ready(() => resolve(existing));
      return;
    }

    const script = document.createElement("script");
    script.src = `https://api-maps.yandex.ru/2.1/?apikey=${encodeURIComponent(key)}&lang=ru_RU`;
    script.async = true;
    script.onload = () => {
      const api = window.ymaps;
      if (!api) {
        reject(new Error("ymaps topilmadi"));
        return;
      }
      api.ready(() => resolve(api));
    };
    script.onerror = () => reject(new Error("ymaps yuklanmadi"));
    document.head.appendChild(script);
  });

  return loader;
};

// Kalit ishlamasa (masalan, noto'g'ri) 8 soniyada Leaflet'ka qaytamiz.
export const withTimeout = <T,>(promise: Promise<T>, ms: number): Promise<T> =>
  new Promise<T>((resolve, reject) => {
    const timer = window.setTimeout(() => reject(new Error("timeout")), ms);
    promise.then(
      (value) => {
        window.clearTimeout(timer);
        resolve(value);
      },
      (error: unknown) => {
        window.clearTimeout(timer);
        reject(error);
      },
    );
  });
