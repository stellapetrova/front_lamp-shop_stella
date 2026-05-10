import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import styles from './style.module.css'

function OrderSuccessPage() {
  const location = useLocation()
  const orderId = location.state?.orderId

  return (
    <div className={styles.orderSuccessPage}>
      <div className="container">
        <div className={styles.successCard}>
          <div className={styles.successIcon}>✅</div>
          <h1>Заказ успешно оформлен!</h1>
          {orderId && <p className={styles.orderId}>Номер заказа: {orderId}</p>}
          <p>Спасибо за покупку! Наш менеджер свяжется с вами в ближайшее время.</p>
          <p>Оплата производится при получении заказа.</p>
          <div className={styles.successActions}>
            <Link to="/catalog" className={styles.btnPrimary}>Продолжить покупки</Link>
            <Link to="/" className={styles.btnSecondary}>На главную</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderSuccessPage