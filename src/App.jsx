import { useEffect, useMemo, useState } from 'react'
import Header from './components/Header'
import SummaryStats from './components/SummaryStats'
import SearchBar from './components/SearchBar'
import FilterDropdown from './components/FilterDropdown'
import BreweryList from './components/BreweryList'
import './App.css'

const API_URL = 'https://api.openbrewerydb.org/v1/breweries?per_page=50'

function App() {
  const [breweries, setBreweries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')

  useEffect(() => {
    async function fetchBreweries() {
      try {
        setLoading(true)
        const response = await fetch(API_URL)
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }
        const data = await response.json()
        setBreweries(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchBreweries()
  }, [])

  const brewery_types = useMemo(() => {
    const types = new Set(breweries.map((b) => b.brewery_type).filter(Boolean))
    return Array.from(types).sort()
  }, [breweries])

  const filteredBreweries = useMemo(() => {
    return breweries.filter((b) => {
      const matchesSearch = b.name
        ?.toLowerCase()
        .includes(search.toLowerCase())
      const matchesType = typeFilter === 'all' || b.brewery_type === typeFilter
      return matchesSearch && matchesType
    })
  }, [breweries, search, typeFilter])

  return (
    <div className="app">
      <Header />

      {loading && <p className="status-message">Loading breweries...</p>}
      {error && <p className="status-message error">Error: {error}</p>}

      {!loading && !error && (
        <>
          <SummaryStats breweries={breweries} />

          <div className="controls">
            <SearchBar value={search} onChange={setSearch} />
            <FilterDropdown
              types={brewery_types}
              value={typeFilter}
              onChange={setTypeFilter}
            />
          </div>

          <BreweryList breweries={filteredBreweries} />
        </>
      )}
    </div>
  )
}

export default App
