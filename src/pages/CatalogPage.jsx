import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { products, socles } from '../data/mockData'
import './CatalogPage.css'

function CatalogPage() {
  const [searchParams] = useSearchParams()
  const initialSearch = searchParams.get('search') || ''
  
  const [filteredProducts, setFilteredProducts] = useState(products)
  const [searchQuery, setSearchQuery] = useState(initialSearch)
  const [filters, setFilters] = useState({
    minPrice: '',
    maxPrice: '',
    socle_id: ''
  })
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 6

  // Применение фильтров
  useEffect(() => {
    let result = [...products]

    // Поиск по названию
    if (searchQuery) {
      result = result.filter(p => 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Фильтр по цене
    if (filters.minPrice) {
      result = result.filter(p => p.price >= Number(filters.minPrice))
    }
    if (filters.maxPrice) {
      result = result.filter(p => p.price <= Number(filters.maxPrice))
    }

    // Фильтр по цоколю
    if (filters.socle_id) {
      result = result.filter(p => p.socle === filters.socle_id)
    }

    setFilteredProducts(result)
    setCurrentPage(1)
  }, [searchQuery, filters])

  // Пагинация
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage)

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    })
  }

  const clearFilters = () => {
    setFilters({ minPrice: '', maxPrice: '', socle_id: '' })
    setSearchQuery('')
  }

  return (
    <div className="catalog-page">
      <div className="container">
        <h1>Каталог товаров</h1>
        
        <div className="catalog-layout">
          {/* Боковая панель фильтров */}
          <aside className="filters-sidebar">
            <h3>Фильтры</h3>
            <div className="filter-group">
              <label>Цена</label>
              <div className="price-filters">
                <input
                  type="number"
                  name="minPrice"
                  placeholder="от"
                  value={filters.minPrice}
                  onChange={handleFilterChange}
                />
                <span>—</span>
                <input
                  type="number"
                  name="maxPrice"
                  placeholder="до"
                  value={filters.maxPrice}
                  onChange={handleFilterChange}
                />
              </div>
            </div>

            <div className="filter-group">
              <label>Тип цоколя</label>
              <select name="socle_id" value={filters.socle_id} onChange={handleFilterChange}>
                <option value="">Все</option>
                {socles.map(s => (
                  <option key={s.socle_id} value={s.name}>{s.name}</option>
                ))}
              </select>
            </div>

            <button className="clear-filters" onClick={clearFilters}>
              Сбросить фильтры
            </button>
          </aside>

          {/* Основной контент */}
          <div className="catalog-content">
            <div className="catalog-header">
              <div className="search-box">
                <input
                  type="text"
                  placeholder="Поиск по каталогу..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <span>🔍</span>
              </div>
              <div className="results-count">
                Найдено: {filteredProducts.length} товаров
              </div>
            </div>

            <div className="products-grid">
              {paginatedProducts.map(product => (
                <ProductCard key={product.product_id} product={product} />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="no-results">Товаров не найдено</div>
            )}

            {totalPages > 1 && (
              <div className="pagination">
                <button 
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                >
                  ← Назад
                </button>
                <span className="page-info">{currentPage} / {totalPages}</span>
                <button 
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                >
                  Вперёд →
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CatalogPage