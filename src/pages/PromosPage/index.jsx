import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { fetchPromos } from '../../store/slices/productsSlice'
import Loader from '../../components/Loader'
import styles from './style.module.css'

function PromosPage() {
  const dispatch = useDispatch()
  const { promos, status } = useSelector((state) => state.products)

  useEffect(() => {
    if (promos.length === 0) {
      dispatch(fetchPromos())
    }
  }, [dispatch, promos.length])

  if (status === 'loading') {
    return <Loader />
  }

  return (
    <div className={styles.promosPage}>
      <div className="container">
        <h1 className={styles.pageTitle}>Акции и распродажи</h1>
        <div className={styles.promosGrid}>
          {promos.length === 0 ? (
            <div className={styles.noPromos}>
              <p>Активных акций пока нет</p>
              <Link to="/catalog" className={styles.btnSecondary}>В каталог</Link>
            </div>
          ) : (
            promos.map(promo => (
              <div key={promo.promo_id} className={styles.promoCard}>
                <div className={styles.promoBadge}>🔥 Акция</div>
                <h2>{promo.name}</h2>
                <p>{promo.description}</p>
                <div className={styles.promoDetails}>
                  <span className={styles.promoDiscount}>Скидка {promo.discount_percent}%</span>
                  <span className={styles.promoDate}>
                    {promo.start_date} — {promo.end_date}
                  </span>
                </div>
                <Link to="/catalog" className={styles.btnPrimary}>В каталог</Link>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default PromosPage