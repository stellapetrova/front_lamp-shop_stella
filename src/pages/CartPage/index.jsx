import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { removeFromCart, updateQuantity, selectCartItems, selectCartTotal, selectCartItemCount } from '../../store/slices/cartSlice'
import styles from './style.module.css'

function CartPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const cartItems = useSelector(selectCartItems)
  const totalPrice = useSelector(selectCartTotal)
  const itemCount = useSelector(selectCartItemCount)

  const handleUpdateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      dispatch(removeFromCart(productId))
    } else {
      dispatch(updateQuantity({ productId, quantity }))
    }
  }

  const handleRemove = (productId) => {
    dispatch(removeFromCart(productId))
  }

  const handleCheckout = () => {
    if (cartItems.length > 0) {
      navigate('/checkout')
    }
  }

  if (cartItems.length === 0) {
    return (
      <div className="container">
        <div className={styles.emptyCart}>
          <h2>🛒 Корзина пуста</h2>
          <p>Добавьте товары в корзину, чтобы оформить заказ</p>
          <Link to="/catalog" className={styles.btnPrimary}>Перейти в каталог</Link>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.cartPage}>
      <div className="container">
        <h1 className={styles.pageTitle}>Корзина</h1>
        <div className={styles.cartLayout}>
          <div className={styles.cartItems}>
            <div className={styles.cartHeader}>
              <span>Товар</span>
              <span>Цена</span>
              <span>Количество</span>
              <span>Сумма</span>
              <span></span>
            </div>
            {cartItems.map(item => (
              <div key={item.product_id} className={styles.cartItem}>
                <div className={styles.cartItemInfo}>
                  <Link to={`/product/${item.product_id}`}>
                    <img src={item.images?.[0] || '/images/placeholder.png'} alt={item.title} />
                  </Link>
                  <div>
                    <Link to={`/product/${item.product_id}`}>{item.title}</Link>
                  </div>
                </div>
                <div className={styles.cartItemPrice}>{item.price} ₽</div>
                <div className={styles.cartItemQuantity}>
                  <button onClick={() => handleUpdateQuantity(item.product_id, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => handleUpdateQuantity(item.product_id, item.quantity + 1)}>+</button>
                </div>
                <div className={styles.cartItemTotal}>{item.price * item.quantity} ₽</div>
                <div className={styles.cartItemRemove}>
                  <button onClick={() => handleRemove(item.product_id)}>🗑</button>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.cartSummary}>
            <h3>Итого</h3>
            <div className={styles.summaryRow}>
              <span>Товары ({itemCount})</span>
              <span>{totalPrice} ₽</span>
            </div>
            <div className={styles.summaryTotal}>
              <span>К оплате</span>
              <span>{totalPrice} ₽</span>
            </div>
            <button className={styles.checkoutBtn} onClick={handleCheckout}>
              Оформить заказ
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartPage