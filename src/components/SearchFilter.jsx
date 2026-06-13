import { useState } from 'react'

function SearchFilter() {
  const items = [
    'React Hook',
    'useState',
    'useEffect',
    'useContext',
    'useReducer',
    'useCallback',
    'useMemo',
    'useRef'
  ]
  const [query, setQuery] = useState('')

  const filteredItems = items.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="card">
      <h2>6. Search Filter</h2>
      <div className="card-content">
        <input
          type="text"
          className="input-field"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search items..."
        />
        <ul className="filtered-list">
          {filteredItems.map((item, index) => (
            <li key={index} className="filtered-item">
              {item}
            </li>
          ))}
          {filteredItems.length === 0 && (
            <li className="no-results">No items match your search</li>
          )}
        </ul>
      </div>
    </div>
  )
}

export default SearchFilter
