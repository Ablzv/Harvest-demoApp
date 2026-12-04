import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  TILES,
  TILES_ATTRIBUTION,
  YANDEX_KEY,
  hasYandexMap,
  loadYandex,
  withTimeout,
  type YandexMapInstance,
  type YandexPlacemark,
} from "../lib/maps";
import { useSettings } from "../lib/settings";

export type Point = { lat: number; lng: number };

type LocationMapProps = {
  point: Point | null;
  label: string;
  hint: string;
  locate: string;
  open: string;
  busy: boolean;
  busyLabel: string;
  geoError: string;
  onPick: (point: Point) => void;
  onGeoError: () => void;
};

const TASHKENT: [number, number] = [41.3111, 69.2406];

// Xaridor xaritaga bosib o'z joylashuvini belgilaydi; manzil avtomatik to'ladi.
export default function LocationMap({
  point,
  label,
  hint,
  locate,
  open,
  busy,
  busyLabel,
  geoError,
  onPick,
  onGeoError,
}: LocationMapProps) {
  const { theme } = useSettings();
  const holder = useRef<HTMLDivElement | null>(null);
  const leafletMap = useRef<L.Map | null>(null);
  const leafletMarker = useRef<L.CircleMarker | null>(null);
  const leafletTiles = useRef<L.TileLayer | null>(null);
  const yandexMap = useRef<YandexMapInstance | null>(null);
  const yandexPlacemark = useRef<YandexPlacemark | null>(null);
  const placed = useRef(false);
  const pickRef = useRef(onPick);
  const failRef = useRef(onGeoError);
  const themeRef = useRef(theme);

  pickRef.current = onPick;
  failRef.current = onGeoError;
  themeRef.current = theme;

  useEffect(() => {
    const element = holder.current;
    if (!element) return;

    let stopped = false;

    const startLeaflet = () => {
      if (stopped || leafletMap.current) return;

      const map = L.map(element, {
        center: TASHKENT,
        zoom: 12,
        scrollWheelZoom: false,
      });

      const layer = L.tileLayer(TILES[themeRef.current], {
        maxZoom: 19,
        attribution: TILES_ATTRIBUTION,
      }).addTo(map);

      const marker = L.circleMarker(TASHKENT, {
        radius: 9,
        color: "#c6f24e",
        weight: 2,
        fillColor: "#c6f24e",
        fillOpacity: 0.5,
      });

      map.on("click", (event: L.LeafletMouseEvent) => {
        marker.setLatLng(event.latlng).addTo(map);
        pickRef.current({ lat: event.latlng.lat, lng: event.latlng.lng });
      });

      leafletMap.current = map;
      leafletMarker.current = marker;
      leafletTiles.current = layer;
    };

    const startYandex = async () => {
      try {
        const ymaps = await withTimeout(loadYandex(YANDEX_KEY), 8000);
        if (stopped) return;

        const map = new ymaps.Map(element, {
          center: TASHKENT,
          zoom: 12,
          controls: ["zoomControl"],
        });
        const placemark = new ymaps.Placemark(
          TASHKENT,
          {},
          { preset: "islands#darkGreenIcon" },
        );

        map.events.add("click", (event) => {
          const coords = event.get("coords");
          placemark.geometry.setCoordinates(coords);
          if (!placed.current) {
            map.geoObjects.add(placemark);
            placed.current = true;
          }
          pickRef.current({ lat: coords[0], lng: coords[1] });
        });

        if (stopped) {
          map.destroy();
          return;
        }

        yandexMap.current = map;
        yandexPlacemark.current = placemark;
      } catch {
        startLeaflet();
      }
    };

    if (hasYandexMap) {
      void startYandex();
    } else {
      startLeaflet();
    }

    return () => {
      stopped = true;
      yandexMap.current?.destroy();
      yandexMap.current = null;
      yandexPlacemark.current = null;
      leafletMap.current?.remove();
      leafletMap.current = null;
      leafletMarker.current = null;
      leafletTiles.current = null;
      placed.current = false;
    };
  }, []);

  useEffect(() => {
    leafletTiles.current?.setUrl(TILES[theme]);
  }, [theme]);

  useEffect(() => {
    if (!point) return;

    const ymap = yandexMap.current;
    const ymark = yandexPlacemark.current;
    if (ymap && ymark) {
      ymark.geometry.setCoordinates([point.lat, point.lng]);
      if (!placed.current) {
        ymap.geoObjects.add(ymark);
        placed.current = true;
      }
      ymap.setCenter([point.lat, point.lng], 15);
      return;
    }

    const map = leafletMap.current;
    const marker = leafletMarker.current;
    if (!map || !marker) return;
    marker.setLatLng([point.lat, point.lng]).addTo(map);
    map.panTo([point.lat, point.lng]);
  }, [point]);

  const locateMe = () => {
    if (!navigator.geolocation) {
      failRef.current();
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const next = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };

        const ymap = yandexMap.current;
        const ymark = yandexPlacemark.current;
        if (ymap && ymark) {
          ymark.geometry.setCoordinates([next.lat, next.lng]);
          if (!placed.current) {
            ymap.geoObjects.add(ymark);
            placed.current = true;
          }
          ymap.setCenter([next.lat, next.lng], 15);
        } else {
          const map = leafletMap.current;
          const marker = leafletMarker.current;
          if (map && marker) {
            map.setView([next.lat, next.lng], 15);
            marker.setLatLng([next.lat, next.lng]).addTo(map);
          }
        }

        pickRef.current(next);
      },
      () => failRef.current(),
      { enableHighAccuracy: true, timeout: 8000 },
    );
  };

  const yandexUrl = point
    ? `https://yandex.com/maps/?ll=${point.lng}%2C${point.lat}&z=16&pt=${point.lng}%2C${point.lat}`
    : "https://yandex.com/maps/";

  return (
    <div className="map-block">
      <div className="map-shell">
        <div className="map-canvas" ref={holder} aria-label={label} />
        <button type="button" className="map-locate" onClick={locateMe}>
          ◎ {locate}
        </button>
      </div>

      <div className="map-foot">
        <span className="search-label">{label}</span>
        <a
          className="map-link"
          href={yandexUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {open} ↗
        </a>
      </div>

      <p className="field-note">{busy ? busyLabel : hint}</p>
      {geoError ? <p className="form-error">{geoError}</p> : null}
    </div>
  );
}
