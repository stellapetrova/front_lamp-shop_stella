import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './CheckoutPage.css'

function CheckoutPage() {
  const { cart, getTotalPrice, clearCart } = useCart()
  const navigate = useNavigate()
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    middleName: '',
    phone: '',
    email: '',
    comment: '',
    city: '',
    street: '',
    house: '',
    apartment: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Валидация обязательных полей
    if (!formData.firstName || !formData.phone || !formData.city || !formData.street || !formData.house) {
      alert('Пожалуйста, заполните все обязательные поля')
      return
    }

    // Сохраняем заказ в localStorage (имитация отправки на сервер)
    const order = {
      id: Date.now(),
      date: new Date().toISOString(),
      customer: formData,
      items: cart,
      total: getTotalPrice()
    }
    
    const orders = JSON.parse(localStorage.getItem('lamp_orders') || '[]')
    orders.push(order)
    localStorage.setItem('lamp_orders', JSON.stringify(orders))
    
    // Очищаем корзину и переходим на страницу успеха
    clearCart()
    navigate('/order-success', { state: { orderId: order.id } })
  }

  if (cart.length === 0) {
    navigate('/cart')
    return null
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <h1>Оформление заказа</h1>
        
        <form onSubmit={handleSubmit} className="checkout-form">
          <div className="form-sections">
            {/* Контактные данные */}
            <div className="form-section">
              <h2>Контактные данные</h2>
              <div className="form-row">
                <div className="form-group required">
                  <label>Имя</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Фамилия</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>Отчество</label>
                  <input
                    type="text"
                    name="middleName"
                    value={formData.middleName}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group required">
                  <label>Телефон</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+7 (___) ___-__-__"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Электронная почта</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Комментарий к заказу</label>
                <textarea
                  name="comment"
                  value={formData.comment}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Пожелания по доставке..."
                />
              </div>
            </div>

            {/* Адрес доставки */}
            <div className="form-section">
              <h2>Адрес доставки</h2>
              <div className="form-row">
                <div className="form-group required">
                  <label>Город</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group required">
                  <label>Улица</label>
                  <input
                    type="text"
                    name="street"
                    value={formData.street}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group required">
                  <label>Дом</label>
                  <input
                    type="text"
                    name="house"
                    value={formData.house}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Квартира</label>
                  <input
                    type="text"
                    name="apartment"
                    value={formData.apartment}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            {/* Состав заказа */}
            <div className="form-section">
              <h2>Состав заказа</h2>
              <div className="order-items">
                {cart.map(item => (
                  <div key={item.product_id} className="order-item">
                    <span>{item.title}</span>
                    <span>{item.quantity} шт. × {item.price} ₽</span>
                    <span className="item-total">{item.price * item.quantity} ₽</span>
                  </div>
                ))}
              </div>
              <div className="order-total">
                <span>Итого:</span>
                <span>{getTotalPrice()} ₽</span>
              </div>
            </div>

            {/* Способы оплаты (только курьеру) */}
            <div className="form-section">
              <h2>Способ оплаты</h2>
              <div className="payment-methods">
                <div className="payment-method">
                  <input type="radio" id="cash" name="payment" value="cash" defaultChecked />
                  <label htmlFor="cash">💵 Наличными курьеру</label>
                </div>
                <div className="payment-method">
                  <input type="radio" id="card" name="payment" value="card" />
                  <label htmlFor="card">💳 Банковской картой курьеру</label>
                </div>
              </div>
              <p className="payment-note">
                Оплата производится при получении заказа. Предоплата не требуется.
              </p>
            </div>

            <button type="submit" className="submit-order">
              Подтвердить заказ
            </button>
          </div>

          {/* Карта (заглушка) */}
          <div className="map-placeholder">
            <img src="/images/map-placeholder.png" alt="Карта проезда" />
            <p>г. Москва, ул. Светлая, д. 15</p>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CheckoutPage