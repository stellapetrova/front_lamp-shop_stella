import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { fetchPromos } from '../../store/slices/productsSlice'
import ProductCard from '../../components/ProductCard'
import Loader from '../../components/Loader'
import styles from './style.module.css'

function HomePage() {
  const dispatch = useDispatch()
  const { items: products, promos, status } = useSelector((state) => state.products)
  const popularProducts = products.slice(0, 4)

  useEffect(() => {
    dispatch(fetchPromos())
  }, [dispatch])

  if (status === 'loading') {
    return <Loader />
  }

  return (
    <div className={styles.homePage}>
      <div className="container">
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <h2>Лампочки от производителя</h2>
            <p>Качественное освещение для дома и бизнеса</p>
            <Link to="/catalog" className={styles.btnPrimary}>В каталог</Link>
          </div>
        </section>

        <section className={styles.popularSection}>
          <h2>⭐ Популярные товары</h2>
          <div className={styles.productsGrid}>
            {popularProducts.map(product => (
              <ProductCard key={product.product_id} product={product} />
            ))}
          </div>
          <div className={styles.viewAll}>
            <Link to="/catalog" className={styles.btnSecondary}>Смотреть весь каталог →</Link>
          </div>
        </section>

        <section className={styles.promosSection}>
          <h2>🔥 Акции и распродажи</h2>
          <div className={styles.promosGrid}>
            {promos.map(promo => (
              <div key={promo.promo_id} className={styles.promoCard}>
                <h3>{promo.name}</h3>
                <p>{promo.description}</p>
                <span className={styles.promoDiscount}>Скидка {promo.discount_percent}%</span>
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