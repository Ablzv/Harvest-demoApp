import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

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
  const holder = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.CircleMarker | null>(null);
  const pickRef = useRef(onPick);
  const failRef = useRef(onGeoError);

  pickRef.current = onPick;
  failRef.current = onGeoError;

  useEffect(() => {
    const element = holder.current;
    if (!element || mapRef.current) return;

    const map = L.map(element, {
      center: TASHKENT,
      zoom: 12,
      scrollWheelZoom: false,
    });

    L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap &copy; CARTO',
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

    mapRef.current = map;
    markerRef.current = marker;

    return () => {
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const marker = markerRef.current;
    if (!map || !marker || !point) return;
    marker.setLatLng([point.lat, point.lng]).addTo(map);
    map.panTo([point.lat, point.lng]);
  }, [point]);

  const locateMe = () => {
    const map = mapRef.current;
    const marker = markerRef.current;
    if (!map || !marker || !navigator.geolocation) {
      failRef.current();
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const next = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        map.setView([next.lat, next.lng], 15);
        marker.setLatLng([next.lat, next.lng]).addTo(map);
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
