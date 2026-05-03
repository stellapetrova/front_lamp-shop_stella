import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './CartPage.css'

function CartPage() {
  const { cart, removeFromCart, updateQuantity, getTotalPrice } = useCart()
  const navigate = useNavigate()

  const handleCheckout = () => {
    if (cart.length > 0) {
      navigate('/checkout')
    }
  }

  if (cart.length === 0) {
    return (
      <div className="container">
        <div className="empty-cart">
          <h2>🛒 Корзина пуста</h2>
          <p>Добавьте товары в корзину, чтобы оформить заказ</p>
          <Link to="/catalog" className="btn-primary">Перейти в каталог</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1>Корзина</h1>
        <div className="cart-layout">
          <div className="cart-items">
            <div className="cart-header">
              <span>Товар</span>
              <span>Цена</span>
              <span>Количество</span>
              <span>Сумма</span>
              <span></span>
            </div>
            {cart.map(item => (
              <div key={item.product_id} className="cart-item">
                <div className="cart-item-info">
                  <Link to={`/product/${item.product_id}`}>
                    <img src={item.images[0] || '/images/placeholder.png'} alt={item.title} />
                  </Link>
                  <div>
                    <Link to={`/product/${item.product_id}`}>{item.title}</Link>
                  </div>
                </div>
                <div className="cart-item-price">{item.price} ₽</div>
                <div className="cart-item-quantity">
                  <button onClick={() => updateQuantity(item.product_id, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.product_id, item.quantity + 1)}>+</button>
                </div>
                <div className="cart-item-total">{item.price * item.quantity} ₽</div>
                <div className="cart-item-remove">
                  <button onClick={() => removeFromCart(item.product_id)}>🗑</button>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <h3>Итого</h3>
            <div className="summary-row">
              <span>Товары ({cart.length})</span>
              <span>{getTotalPrice()} ₽</span>
            </div>
            <div className="summary-row total">
              <span>К оплате</span>
              <span>{getTotalPrice()} ₽</span>
            </div>
            <button className="checkout-btn" onClick={handleCheckout}>
              Оформить заказ
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartPage