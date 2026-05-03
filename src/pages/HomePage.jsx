import React from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { popularProducts, promos } from '../data/mockData'
import './HomePage.css'

function HomePage() {
  // Активные акции (текущие)
  const activePromos = promos

  return (
    <div className="home-page">
      <div className="container">
        {/* Главный баннер */}
        <section className="hero">
          <div className="hero-content">
            <h2>Лампочки от производителя</h2>
            <p>Качественное освещение для дома и бизнеса</p>
            <Link to="/catalog" className="btn-primary">В каталог</Link>
          </div>
        </section>

        {/* Популярные товары — ПЕРВЫЙ блок после баннера */}
        <section className="popular-section">
          <h2>⭐ Популярные товары</h2>
          <div className="products-grid">
            {popularProducts.map(product => (
              <ProductCard key={product.product_id} product={product} />
            ))}
          </div>
          <div className="view-all">
            <Link to="/catalog" className="btn-secondary">Смотреть весь каталог →</Link>
          </div>
        </section>

        {/* Акции — ВТОРОЙ блок */}
        <section className="promos-section">
          <h2>🔥 Акции и распродажи</h2>
          <div className="promos-grid">
            {activePromos.map(promo => (
              <div key={promo.promo_id} className="promo-card">
                <h3>{promo.name}</h3>
                <p>{promo.description}</p>
                <span className="promo-discount">Скидка {promo.discount_percent}%</span>
                <small>{promo.start_date} — {promo.end_date}</small>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default HomePage