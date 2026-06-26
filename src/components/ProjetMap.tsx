import { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

/* ============================================================
   EVI-Smart — ProjetMap (lazy-loaded)
   A clean light basemap (CARTO Positron) with on-brand pulsing
   lime markers. Accepts a single {position,label} OR a `markers`
   array (multi-site projects) — fits bounds to all of them.
   Imported via React.lazy so Leaflet ships in its own chunk.
   ============================================================ */

const limeMarker = L.divIcon({
  className: '',
  html: `
    <div style="position:relative;width:24px;height:24px">
      <span style="position:absolute;inset:0;border-radius:9999px;background:#9aca3c;animation:evi-ping 1.8s cubic-bezier(0,0,.2,1) infinite"></span>
      <span style="position:absolute;inset:6px;border-radius:9999px;background:#9aca3c;border:2px solid #0c140e;box-shadow:0 0 0 3px rgba(154,202,60,.35)"></span>
    </div>`,
  iconSize: [24, 24],
  iconAnchor: [12, 12],
  popupAnchor: [0, -12],
})

type MarkerData = { position: [number, number]; label: string; sublabel?: string }

type Props = {
  position?: [number, number]
  label?: string
  sublabel?: string
  markers?: MarkerData[]
}

/** Fits the view to all markers when there is more than one. */
function FitBounds({ markers }: { markers: MarkerData[] }) {
  const map = useMap()
  useEffect(() => {
    if (markers.length > 1) {
      map.fitBounds(
        markers.map((m) => m.position),
        { padding: [44, 44], maxZoom: 13 },
      )
    }
  }, [map, markers])
  return null
}

export default function ProjetMap({ position, label, sublabel, markers }: Props) {
  const points: MarkerData[] =
    markers && markers.length
      ? markers
      : position
        ? [{ position, label: label ?? 'EVI-Smart', sublabel }]
        : []

  const center = points[0]?.position ?? [31.7917, -7.0926] // Morocco fallback
  const single = points.length === 1

  return (
    <MapContainer
      center={center}
      zoom={single ? 15 : 6}
      scrollWheelZoom={false}
      style={{ height: '100%', width: '100%' }}
      className="z-0"
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
        maxZoom={19}
      />
      {!single && <FitBounds markers={points} />}
      {points.map((m) => (
        <Marker key={`${m.position[0]},${m.position[1]}`} position={m.position} icon={limeMarker}>
          <Popup>
            <strong style={{ color: '#0c140e' }}>{m.label}</strong>
            {m.sublabel ? (
              <>
                <br />
                <span style={{ color: '#6f6f6f' }}>{m.sublabel}</span>
              </>
            ) : null}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}
