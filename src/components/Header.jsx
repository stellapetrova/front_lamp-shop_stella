import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './Header.css'

function Header() {
  const { getTotalItems } = useCart()
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = React.useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/catalog?search=${encodeURIComponent(searchQuery)}`)
    }
  }

  return (
    <header className="header">
      <div className="container header-container">
        <div className="header-top">
          <div className="logo">
            <Link to="/">
              <h1>Лампочки</h1>
              <span>Завод-производитель</span>
            </Link>
          </div>
          <div className="header-info">
            <span className="city">📍 Москва</span>
            <span className="phone">📞 +7 (800) 123-45-67</span>
            <div className="header-actions">
              <Link to="/cart" className="cart-link">
                🛒 Корзина
                {getTotalItems() > 0 && (
                  <span className="cart-count">{getTotalItems()}</span>
                )}
              </Link>
            </div>
          </div>
        </div>
        <div className="header-bottom">
          <nav className="nav">
            <Link to="/catalog">Каталог</Link>
            <Link to="/promos">Акции</Link>
            <Link to="/reviews">Отзывы</Link>
            <Link to="/contacts">Контакты</Link>
          </nav>
          <form onSubmit={handleSearch} className="search-form">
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