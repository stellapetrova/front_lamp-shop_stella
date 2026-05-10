import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import ProductCard from '../../components/ProductCard'
import Loader from '../../components/Loader'
import styles from './style.module.css'

function CatalogPage() {
  const [searchParams] = useSearchParams()
  const initialSearch = searchParams.get('search') || ''
  
  const { items: products, status } = useSelector((state) => state.products)
  const [filteredProducts, setFilteredProducts] = useState([])
  const [searchQuery, setSearchQuery] = useState(initialSearch)
  const [filters, setFilters] = useState({
    minPrice: '',
    maxPrice: '',
    socle: ''
  })
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 6

  useEffect(() => {
    if (products.length > 0) {
      let result = [...products]

      if (searchQuery) {
        result = result.filter(p => 
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (p.description && p.description.toLowerCase().includes(searchQuery.toLowerCase()))
        )
      }

      if (filters.minPrice) {
        result = result.filter(p => p.price >= Number(filters.minPrice))
      }
      if (filters.maxPrice) {
        result = result.filter(p => p.price <= Number(filters.maxPrice))
      }
      if (filters.socle) {
        result = result.filter(p => p.socle === filters.socle)
      }

      setFilteredProducts(result)
      setCurrentPage(1)
    }
  }, [products, searchQuery, filters])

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
    setFilters({ minPrice: '', maxPrice: '', socle: '' })
    setSearchQuery('')
  }

  const socles = [...new Set(products.map(p => p.socle).filter(Boolean))]

  if (status === 'loading') {
    return <Loader />
  }

  return (
    <div className={styles.catalogPage}>
      <div className="container">
        <h1 className={styles.pageTitle}>Каталог товаров</h1>
        
        <div className={styles.catalogLayout}>
          <aside className={styles.filtersSidebar}>
            <h3>Фильтры</h3>
            <div className={styles.filterGroup}>
              <label>Цена</label>
              <div className={styles.priceFilters}>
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

            <div className={styles.filterGroup}>
              <label>Тип цоколя</label>
              <select name="socle" value={filters.socle} onChange={handleFilterChange}>
                <option value="">Все</option>
                {socles.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <button className={styles.clearFilters} onClick={clearFilters}>
              Сбросить фильтры
            </button>
          </aside>

          <div className={styles.catalogContent}>
            <div className={styles.catalogHeader}>
              <div className={styles.searchBox}>
                <input
                  type="text"
                  placeholder="Поиск по каталогу..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <span>🔍</span>
              </div>
              <div className={styles.resultsCount}>
                Найдено: {filteredProducts.length} товаров
              </div>
            </div>

            <div className={styles.productsGrid}>
              {paginatedProducts.map(product => (
                <ProductCard key={product.product_id} product={product} />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className={styles.noResults}>Товаров не найдено</div>
            )}

            {totalPages > 1 && (
              <div className={styles.pagination}>
                <button 
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                >
                  ← Назад
                </button>
                <span className={styles.pageInfo}>{currentPage} / {totalPages}</span>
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