import { invitation } from '../data'
import { Divider } from './Ornaments'
import { VenueMap } from './VenueMap'

export function Venue() {
  const {city, venueName, mapUrl, areaMap, venueCoordinates} = invitation.event
  const destination = venueCoordinates?.join(',') || city
  const mapLink = mapUrl || `https://www.google.com/maps/dir/?${new URLSearchParams({api: '1', destination})}`

  return <section id="venue" className="venue-section panel" aria-labelledby="venue-heading">
    <div className={`venue-layout${areaMap ? ' has-map' : ''}`}>
      <div className="venue-copy">
        <h2 id="venue-heading">Venue &amp; Directions</h2>
        <Divider/>
        <a className="venue-directions" href={mapLink} target="_blank" rel="noreferrer">
          Directions
        </a>
      </div>
      {areaMap && <VenueMap map={areaMap} city={city} venueName={venueName} coordinates={venueCoordinates}/>}
    </div>
  </section>
}
