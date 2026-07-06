import { useMemo } from 'react'

function SummaryStats({ breweries }) {
  const stats = useMemo(() => {
    const total = breweries.length

    const typeCounts = {}
    const states = new Set()

    for (const brewery of breweries) {
      const type = brewery.brewery_type || 'unknown'
      typeCounts[type] = (typeCounts[type] || 0) + 1
      if (brewery.state) states.add(brewery.state)
    }

    let mostCommonType = 'n/a'
    let mostCommonCount = 0
    for (const [type, count] of Object.entries(typeCounts)) {
      if (count > mostCommonCount) {
        mostCommonType = type
        mostCommonCount = count
      }
    }

    return {
      total,
      mostCommonType,
      uniqueStates: states.size,
    }
  }, [breweries])

  return (
    <section className="summary-stats">
      <div className="stat-card">
        <span className="stat-value">{stats.total}</span>
        <span className="stat-label">Total Breweries</span>
      </div>
      <div className="stat-card">
        <span className="stat-value">{stats.mostCommonType}</span>
        <span className="stat-label">Most Common Type</span>
      </div>
      <div className="stat-card">
        <span className="stat-value">{stats.uniqueStates}</span>
        <span className="stat-label">Unique States</span>
      </div>
    </section>
  )
}

export default SummaryStats
