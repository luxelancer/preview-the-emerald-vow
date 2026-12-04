import { invitation } from '../data'
import { Bouquet, Divider, Icon } from './Ornaments'
import { VenueMap } from './VenueMap'

export function Venue() {
  const {
    city, venueName, venueAddress, venueDescription, venueHighlights, mapUrl, areaMap, venueCoordinates
  } = invitation.event
  const hasVenue = Boolean(mapUrl || venueCoordinates)
  const destination = venueCoordinates?.join(',') || city
  const mapLink = mapUrl || `https://www.google.com/maps/dir/?${new URLSearchParams({api: '1', destination})}`

  return <section id="venue" className="venue-section panel" aria-labelledby="venue-heading">
    <Bouquet className="corner-tl"/><Bouquet className="corner-br"/>
    <header className="venue-heading">
      <h2 id="venue-heading">Venue &amp; Directions</h2>
      <Divider/>
    </header>
    <div className={`venue-layout ivory${areaMap ? ' has-map' : ''}`}>
      <div className="venue-copy">
        <Icon name="pin" size={24}/>
        <h3 className="venue-name">{venueName || city}</h3>
        <Divider/>
        <address className="venue-location">
          <span>{venueAddress || city}</span>
        </address>
        {!hasVenue && <p className="venue-status" id="venue-status">Sample venue · Directions open {city}</p>}
        {venueDescription && <p className="venue-description">{venueDescription}</p>}
        {!!venueHighlights?.length && <ul className="venue-highlights" aria-label="Venue amenities">
          {venueHighlights.map(highlight => <li key={highlight}>{highlight}</li>)}
        </ul>}
      </div>
      <div className="venue-route">
        {areaMap && <VenueMap map={areaMap} city={city} venueName={venueName} coordinates={venueCoordinates}/>}
        <a className="venue-directions" href={mapLink} target="_blank" rel="noreferrer" aria-describedby={hasVenue ? undefined : 'venue-status'}>
          Directions
        </a>
      </div>
    </div>
  </section>
}
