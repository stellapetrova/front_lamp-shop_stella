import React from 'react'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../../store/slices/cartSlice'
import styles from './style.module.css'

function ProductCard({ product }) {
  const dispatch = useDispatch()

  const handleAddToCart = (e) => {
    e.preventDefault()
    dispatch(addToCart({ product, quantity: 1 }))
  }

  return (
    <div className={styles.productCard}>
      <Link to={`/product/${product.product_id}`} className={styles.productLink}>
        <div className={styles.productImage}>
          <img src={product.images?.[0] || '/images/placeholder.png'} alt={product.title} />
          {product.price_old && (
            <span className={styles.discountBadge}>
              -{Math.round((1 - product.price / product.price_old) * 100)}%
            </span>
          )}
        </div>
        <h3 className={styles.productTitle}>{product.title}</h3>
        <div className={styles.productRating}>
          {'⭐'.repeat(Math.floor(product.rating || 0))}
          {'☆'.repeat(5 - Math.floor(product.rating || 0))}
          <span>{product.rating}</span>
        </div>
        <div className={styles.productPrice}>
          {product.price_old && <span className={styles.oldPrice}>{product.price_old} ₽</span>}
          <span className={styles.currentPrice}>{product.price} ₽</span>
        </div>
        <div className={styles.productStock}>
          {product.quantity > 0 ? `В наличии: ${product.quantity} шт.` : 'Нет в наличии'}
        </div>
      </Link>
      <button 
        className={styles.addToCartBtn} 
        onClick={handleAddToCart}
        disabled={product.quantity === 0}
      >
        🛒 В корзину
      </button>
    </div>
  )
}

export default ProductCard