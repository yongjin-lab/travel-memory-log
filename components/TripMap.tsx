"use client";

import { useEffect } from "react";
import {
  CircleMarker,
  MapContainer,
  Polyline,
  Popup,
  TileLayer,
  useMap,
  useMapEvents,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { CATEGORY_META } from "@/lib/category";
import type { LogEntry } from "@/lib/types";

type TripMapProps = {
  entries: LogEntry[];
  selectedId: string | null;
  flyNonce: number;
  pickMode: boolean;
  dark: boolean;
  onPick: (lat: number, lng: number) => void;
  onSelect: (id: string) => void;
};

function FlyToSelected({
  entry,
  nonce,
}: {
  entry: LogEntry | undefined;
  nonce: number;
}) {
  const map = useMap();
  useEffect(() => {
    if (!entry) return;
    map.flyTo([entry.lat, entry.lng], 14, { duration: 0.75 });
  }, [entry, nonce, map]);
  return null;
}

function ClickCapture({
  enabled,
  onPick,
}: {
  enabled: boolean;
  onPick: (lat: number, lng: number) => void;
}) {
  useMapEvents({
    click(e) {
      if (!enabled) return;
      onPick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

export default function TripMap({
  entries,
  selectedId,
  flyNonce,
  pickMode,
  dark,
  onPick,
  onSelect,
}: TripMapProps) {
  const selected = entries.find((e) => e.id === selectedId);
  const path = [...entries]
    .sort((a, b) => a.visitedAt.localeCompare(b.visitedAt))
    .map((e) => [e.lat, e.lng] as [number, number]);
  const center: [number, number] = selected
    ? [selected.lat, selected.lng]
    : path[0] ?? [33.38, 126.55];

  return (
    <MapContainer
      center={center}
      zoom={10}
      className={`h-full w-full ${dark ? "map-tiles-dark" : ""}`}
      scrollWheelZoom
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {path.length > 1 ? (
        <Polyline
          positions={path}
          pathOptions={{
            color: dark ? "#94a3b8" : "#64748b",
            weight: 2,
            dashArray: "6 8",
            opacity: 0.7,
          }}
        />
      ) : null}
      {entries.map((entry) => {
        const active = entry.id === selectedId;
        const color = CATEGORY_META[entry.category].hex;
        return (
          <CircleMarker
            key={entry.id}
            center={[entry.lat, entry.lng]}
            radius={active ? 12 : 8}
            pathOptions={{
              color,
              fillColor: color,
              fillOpacity: active ? 0.95 : 0.75,
              weight: active ? 3 : 2,
            }}
            eventHandlers={{
              click: () => onSelect(entry.id),
            }}
          >
            <Popup>
              <strong>{entry.placeName}</strong>
              <br />
              {CATEGORY_META[entry.category].label}
            </Popup>
          </CircleMarker>
        );
      })}
      <FlyToSelected entry={selected} nonce={flyNonce} />
      <ClickCapture enabled={pickMode} onPick={onPick} />
    </MapContainer>
  );
}
