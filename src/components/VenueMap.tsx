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

  return <figure className="venue-map reveal">
    <img src={map.image} alt={`Map of the ${city} area`} width={720} height={536} loading="lazy"/>
    {showPin && <svg className="venue-map-pin" viewBox="0 0 36 44" style={{left: `${x}%`, top: `${y}%`}}
      role="img" aria-label={coordinates ? venueName : city}>
      <path d="M18 42C13 35 3 26 3 17a15 15 0 0 1 30 0c0 9-10 18-15 25Z" fill="var(--burgundy)" stroke="var(--ivory)" strokeWidth="1.5"/>
      <circle cx="18" cy="17" r="9" fill="var(--wine)" stroke="var(--gold)"/>
      <path d="M18 10c1 4 3 6 7 7-4 1-6 3-7 7-1-4-3-6-7-7 4-1 6-3 7-7Z" fill="var(--champagne)"/>
    </svg>}
    <a className="venue-map-attribution" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap</a>
  </figure>
}
