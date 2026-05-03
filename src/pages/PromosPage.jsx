import React from 'react'
import { Link } from 'react-router-dom'
import { promos } from '../data/mockData'
import './PromosPage.css'

function PromosPage() {
  return (
    <div className="promos-page">
      <div className="container">
        <h1>Акции и распродажи</h1>
        <div className="promos-grid-full">
          {promos.map(promo => (
            <div key={promo.promo_id} className="promo-card-full">
              <div className="promo-badge">🔥 Акция</div>
              <h2>{promo.name}</h2>
              <p>{promo.description}</p>
              <div className="promo-details">
                <span className="promo-discount">Скидка {promo.discount_percent}%</span>
                <span className="promo-date">
                  {promo.start_date} — {promo.end_date}
                </span>
              </div>
              <Link to="/catalog" className="btn-primary">В каталог</Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default PromosPage