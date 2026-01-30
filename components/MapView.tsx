'use client'

import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'
import { useEffect, useRef } from 'react'
import { gaps } from '@/data/gaps'

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN!

export default function MapView() {
  const mapContainer = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mapContainer.current) return

    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      center: [76.64, 12.30], // Mysuru
      zoom: 11,
    })

    // 🔹 ADD GAP MARKERS WITH POPUPS
    gaps.forEach((gap) => {
      const color =
        gap.score > 0.8
          ? '#ef4444' // high demand (red)
          : gap.score > 0.6
          ? '#facc15' // medium (yellow)
          : '#22c55e' // low (green)

      new mapboxgl.Marker({ color })
        .setLngLat([gap.lng, gap.lat])
        .setPopup(
          new mapboxgl.Popup({ offset: 25 }).setHTML(`
            <div style="
              color:#111;
              background:#fff;
              padding:8px 10px;
              border-radius:6px;
              font-family: system-ui, -apple-system, BlinkMacSystemFont;
              font-size:14px;
              line-height:1.4;
            ">
              <strong>${gap.area}</strong><br/>
              Category: ${gap.category}<br/>
              Demand score: ${gap.score}
            </div>
          `)
        )
        .addTo(map)
    })

    return () => map.remove()
  }, [])

  return <div ref={mapContainer} className="w-full h-screen" />
}
