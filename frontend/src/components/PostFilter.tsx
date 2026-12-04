import { useId, useState } from 'react'
import type { FormEvent } from 'react'
import Icon from './Icon'

interface PostFilterProps {
  onSearch: (query: string) => void
}

export default function PostFilter({ onSearch }: PostFilterProps) {
  const inputId = useId()
  const [query, setQuery] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSearch(query.trim())
  }

  function clearSearch() {
    setQuery('')
    onSearch('')
  }

  return (
    <form className="post-filter" onSubmit={handleSubmit} role="search">
      <label htmlFor={inputId}>Filtrar por nombre</label>
      <div className="filter-controls">
        <div className="search-input">
          <Icon name="search" />
          <input
            id={inputId}
            type="search"
            placeholder="Escribe el nombre de un post"
            value={query}
            onChange={(event) => {
              const value = event.target.value
              setQuery(value)
              if (value.length === 0) onSearch('')
            }}
          />
          {query && (
            <button type="button" className="clear-search icon-button" aria-label="Limpiar búsqueda" onClick={clearSearch}>
              <Icon name="close" />
            </button>
          )}
        </div>
        <button className="button button-search" type="submit">
          <Icon name="search" />
          Buscar
        </button>
      </div>
    </form>
  )
}
