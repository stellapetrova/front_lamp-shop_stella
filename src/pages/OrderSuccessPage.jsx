import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import './OrderSuccessPage.css'

function OrderSuccessPage() {
  const location = useLocation()
  const orderId = location.state?.orderId

  return (
    <div className="order-success-page">
      <div className="container">
        <div className="success-card">
          <div className="success-icon">✅</div>
          <h1>Заказ успешно оформлен!</h1>
          {orderId && <p className="order-id">Номер заказа: {orderId}</p>}
          <p>Спасибо за покупку! Наш менеджер свяжется с вами в ближайшее время.</p>
          <p>Оплата производится при получении заказа.</p>
          <div className="success-actions">
            <Link to="/catalog" className="btn-primary">Продолжить покупки</Link>
            <Link to="/" className="btn-secondary">На главную</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderSuccessPage