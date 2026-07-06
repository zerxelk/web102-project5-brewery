function badgeTone(type) {
  if (type === 'closed') return 'rust'
  if (type === 'planning') return 'planning'
  if (type === 'brewpub' || type === 'bar' || type === 'taproom') return 'hop'
  return 'copper'
}

function BreweryCard({ brewery }) {
  return (
    <li className="brewery-card">
      <span className="brewery-name">{brewery.name}</span>
      <span className="brewery-type" data-tone={badgeTone(brewery.brewery_type)}>
        {brewery.brewery_type}
      </span>
      <span className="brewery-location">
        {brewery.city || 'Unknown city'}, {brewery.state || 'Unknown state'}
      </span>
    </li>
  )
}

export default BreweryCard
