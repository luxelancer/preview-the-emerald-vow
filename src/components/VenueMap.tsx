import type { Celebration } from '../data'

export function VenueMap({map, city, venueName, coordinates}: {
  map: NonNullable<Celebration['areaMap']>
  city: string
  venueName: string
  coordinates?: number[]
}) {
  const [west, south, east, north] = map.bounds
  const [lat, lon] = coordinates ?? map.cityCoordinates ?? []
  const mercator = (latitude: number) => Math.asinh(Math.tan(latitude * Math.PI / 180))
  const x = 100 * (lon - west) / (east - west)
  const y = 100 * (mercator(north) - mercator(lat)) / (mercator(north) - mercator(south))
  const showPin = x > 0 && x < 100 && y > 0 && y < 100
  const zoom = showPin ? Math.min(3, 50 / Math.min(x, 100 - x, y, 100 - y)) : 1
  const mapStyle = showPin ? {
    left: '50%', top: '50%', width: `${zoom * 100}%`,
    transform: `translate(${-x}%, ${-y}%)`
  } : undefined

  return <figure className="venue-map reveal">
    <img src={map.image} style={mapStyle} alt={`Map of the ${city} area`} width={720} height={536} loading="lazy"/>
    <svg className="venue-canopy" viewBox="0 0 300 64" fill="none" aria-hidden="true">
      <path fill="var(--forest, #173d2c)" d="M0 0h300v56q-13-3-18-22-22 2-36-14-26 5-43-8-30 9-53-4-23 13-53 4-17 13-43 8-14 16-36 14Q13 53 0 56Z"/>
      <g stroke="var(--gold)" stroke-linecap="round">
        <path d="M0 56q13-3 18-22 22 2 36-14 26 5 43-8 30 9 53-4 23 13 53 4 17 13 43 8 14 16 36 14 5 19 18 22"/>
        <path d="M0 45q12-1 15-16 22 2 37-14 25 5 44-8m108 0q19 13 44 8 15 16 37 14 3 15 15 16" opacity=".65"/>
        {[18,54,150,246,282].map((cx,i)=>{
          const cy=[34,20,8,20,34][i]
          return <g key={cx} transform={`translate(${cx} ${cy})`}><path d="M0 0v5m0 0 2 3-2 3-2-3Z" fill="var(--champagne)"/></g>
        })}
      </g>
    </svg>
    {showPin && <svg className="venue-map-pin" viewBox="0 0 36 44"
      role="img" aria-label={coordinates ? venueName : city}>
      <path d="M18 42C13 35 3 26 3 17a15 15 0 0 1 30 0c0 9-10 18-15 25Z" fill="var(--burgundy)" stroke="var(--ivory)" strokeWidth="1.5"/>
      <circle cx="18" cy="17" r="9" fill="var(--wine)" stroke="var(--gold)"/>
      <path d="M18 10c1 4 3 6 7 7-4 1-6 3-7 7-1-4-3-6-7-7 4-1 6-3 7-7Z" fill="var(--champagne)"/>
    </svg>}
    <a className="venue-map-attribution" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap</a>
  </figure>
}
