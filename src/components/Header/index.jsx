import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectCartItemCount } from '../../store/slices/cartSlice'
import styles from './style.module.css'

function Header() {
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()
  const cartItemCount = useSelector(selectCartItemCount)

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/catalog?search=${encodeURIComponent(searchQuery)}`)
      setSearchQuery('')
    }
  }

  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerContainer}`}>
        <div className={styles.headerTop}>
          <div className={styles.logo}>
            <Link to="/">
              <h1>Лампочки</h1>
              <span>Завод-производитель</span>
            </Link>
          </div>
          <div className={styles.headerInfo}>
            <span className={styles.city}>📍 Москва</span>
            <span className={styles.phone}>📞 +7 (800) 123-45-67</span>
            <Link to="/cart" className={styles.cartLink}>
              🛒 Корзина
              {cartItemCount > 0 && (
                <span className={styles.cartCount}>{cartItemCount}</span>
              )}
            </Link>
          </div>
        </div>
        <div className={styles.headerBottom}>
          <nav className={styles.nav}>
            <Link to="/catalog">Каталог</Link>
            <Link to="/promos">Акции</Link>
            <Link to="/reviews">Отзывы</Link>
            <Link to="/contacts">Контакты</Link>
          </nav>
          <form onSubmit={handleSearch} className={styles.searchForm}>
            <input
              type="text"
              placeholder="Поиск товаров..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit">🔍</button>
          </form>
        </div>
      </div>
    </header>
  )
}

export default Header