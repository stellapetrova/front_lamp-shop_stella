import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

function SearchBar() {
  const navigate = useNavigate()
  const location = useLocation()
  const [query, setQuery] = React.useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/catalog?search=${encodeURIComponent(query)}`)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <input
        type="text"
        placeholder="Поиск по каталогу..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button type="submit">🔍</button>
    </form>
  )
}

export default SearchBar