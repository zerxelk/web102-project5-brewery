import BreweryCard from './BreweryCard'

function BreweryList({ breweries }) {
  if (breweries.length === 0) {
    return <p className="empty-message">No breweries match your search/filter.</p>
  }

  return (
    <ul className="brewery-list">
      {breweries.map((brewery) => (
        <BreweryCard key={brewery.id} brewery={brewery} />
      ))}
    </ul>
  )
}

export default BreweryList
