import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { clearCart, selectCartItems, selectCartTotal } from '../../store/slices/cartSlice'
import { createOrder } from '../../store/slices/ordersSlice'
import styles from './style.module.css'

function CheckoutPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const cartItems = useSelector(selectCartItems)
  const totalPrice = useSelector(selectCartTotal)
  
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
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    
    // Валидация обязательных полей
    if (!formData.firstName || !formData.phone || !formData.city || !formData.street || !formData.house) {
      setError('Пожалуйста, заполните все обязательные поля')
      return
    }

    if (cartItems.length === 0) {
      setError('Корзина пуста')
      return
    }

    setIsSubmitting(true)

    // Формирование данных для заказа
    const orderData = {
      customer_name: formData.firstName,
      customer_lastname: formData.lastName || null,
      customer_phone: formData.phone,
      customer_email: formData.email || null,
      customer_comment: formData.comment || null,
      delivery_city: formData.city,
      delivery_street: formData.street,
      delivery_house: formData.house,
      delivery_apartment: formData.apartment || null,
      items: cartItems.map(item => ({
        product_id: item.product_id,
        product_name: item.title,
        price: item.price,
        quantity: item.quantity
      }))
    }

    try {
      const result = await dispatch(createOrder(orderData)).unwrap()
      dispatch(clearCart())
      navigate('/order-success', { state: { orderId: result.order_id } })
    } catch (err) {
      setError(err.message || 'Ошибка при создании заказа')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (cartItems.length === 0) {
    navigate('/cart')
    return null
  }

  return (
    <div className={styles.checkoutPage}>
      <div className="container">
        <h1 className={styles.pageTitle}>Оформление заказа</h1>
        
        <form onSubmit={handleSubmit} className={styles.checkoutForm}>
          <div className={styles.formSections}>
            {/* Контактные данные */}
            <div className={styles.formSection}>
              <h2>Контактные данные</h2>
              <div className={styles.formRow}>
                <div className={`${styles.formGroup} ${styles.required}`}>
                  <label>Имя</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Фамилия</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Отчество</label>
                  <input
                    type="text"
                    name="middleName"
                    value={formData.middleName}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className={styles.formRow}>
                <div className={`${styles.formGroup} ${styles.required}`}>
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
                <div className={styles.formGroup}>
                  <label>Электронная почта</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className={styles.formGroup}>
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
            <div className={styles.formSection}>
              <h2>Адрес доставки</h2>
              <div className={styles.formRow}>
                <div className={`${styles.formGroup} ${styles.required}`}>
                  <label>Город</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className={`${styles.formGroup} ${styles.required}`}>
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
              <div className={styles.formRow}>
                <div className={`${styles.formGroup} ${styles.required}`}>
                  <label>Дом</label>
                  <input
                    type="text"
                    name="house"
                    value={formData.house}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className={styles.formGroup}>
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
            <div className={styles.formSection}>
              <h2>Состав заказа</h2>
              <div className={styles.orderItems}>
                {cartItems.map(item => (
                  <div key={item.product_id} className={styles.orderItem}>
                    <span className={styles.orderItemTitle}>{item.title}</span>
                    <span>{item.quantity} шт. × {item.price} ₽</span>
                    <span className={styles.itemTotal}>{item.price * item.quantity} ₽</span>
                  </div>
                ))}
              </div>
              <div className={styles.orderTotal}>
                <span>Итого:</span>
                <span>{totalPrice} ₽</span>
              </div>
            </div>

            {/* Способы оплаты */}
            <div className={styles.formSection}>
              <h2>Способ оплаты</h2>
              <div className={styles.paymentMethods}>
                <label className={styles.paymentMethod}>
                  <input type="radio" name="payment" value="cash" defaultChecked />
                  <span>💵 Наличными курьеру</span>
                </label>
                <label className={styles.paymentMethod}>
                  <input type="radio" name="payment" value="card" />
                  <span>💳 Банковской картой курьеру</span>
                </label>
              </div>
              <p className={styles.paymentNote}>
                Оплата производится при получении заказа. Предоплата не требуется.
              </p>
            </div>

            {error && <div className={styles.errorMessage}>{error}</div>}

            <button type="submit" className={styles.submitOrder} disabled={isSubmitting}>
              {isSubmitting ? 'Оформление...' : 'Подтвердить заказ'}
            </button>
          </div>

          {/* Карта */}
          <div className={styles.mapPlaceholder}>
            <img src="/images/map-placeholder.png" alt="Карта проезда" />
            <p>г. Москва, ул. Светлая, д. 15</p>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CheckoutPage