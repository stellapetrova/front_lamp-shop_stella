import React, { useState } from 'react'
import { reviews, products } from '../data/mockData'
import './ReviewsPage.css'

function ReviewsPage() {
  const [selectedProduct, setSelectedProduct] = useState('all')
  const [newReview, setNewReview] = useState({
    product_id: '',
    user_email: '',
    rating: 5,
    comment: ''
  })

  const filteredReviews = selectedProduct === 'all'
    ? reviews
    : reviews.filter(r => r.product_id === parseInt(selectedProduct))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!newReview.product_id || !newReview.user_email || !newReview.comment) {
      alert('Пожалуйста, заполните все поля')
      return
    }
    alert('Спасибо за отзыв! (демо-режим)')
    setNewReview({ product_id: '', user_email: '', rating: 5, comment: '' })
  }

  return (
    <div className="reviews-page">
      <div className="container">
        <h1>Отзывы покупателей</h1>
        
        <div className="reviews-layout">
          <div className="reviews-list">
            <div className="reviews-filter">
              <label>Фильтр по товару:</label>
              <select value={selectedProduct} onChange={(e) => setSelectedProduct(e.target.value)}>
                <option value="all">Все товары</option>
                {products.map(p => (
                  <option key={p.product_id} value={p.product_id}>{p.title}</option>
                ))}
              </select>
            </div>
            
            {filteredReviews.length === 0 ? (
              <p>Отзывов нет</p>
            ) : (
              filteredReviews.map(review => {
                const product = products.find(p => p.product_id === review.product_id)
                return (
                  <div key={review.review_id} className="review-card">
                    <div className="review-product">
                      <strong>{product?.title}</strong>
                    </div>
                    <div className="review-header">
                      <span className="review-email">{review.user_email}</span>
                      <span className="review-rating">{'⭐'.repeat(review.rating)}</span>
                      <span className="review-date">{new Date(review.created_at).toLocaleDateString()}</span>
                    </div>
                    <p className="review-text">{review.comment}</p>
                  </div>
                )
              })
            )}
          </div>
          
          <div className="review-form-container">
            <h3>Оставить отзыв</h3>
            <form onSubmit={handleSubmit} className="review-form">
              <div className="form-group">
                <label>Товар</label>
                <select 
                  value={newReview.product_id} 
                  onChange={(e) => setNewReview({...newReview, product_id: e.target.value})}
                  required
                >
                  <option value="">Выберите товар</option>
                  {products.map(p => (
                    <option key={p.product_id} value={p.product_id}>{p.title}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Email</label>
                <input 
                  type="email" 
                  value={newReview.user_email}
                  onChange={(e) => setNewReview({...newReview, user_email: e.target.value})}
                  placeholder="example@mail.ru"
                  required
                />
              </div>
              <div className="form-group">
                <label>Оценка</label>
                <select 
                  value={newReview.rating}
                  onChange={(e) => setNewReview({...newReview, rating: parseInt(e.target.value)})}
                >
                  <option value="5">5 - Отлично</option>
                  <option value="4">4 - Хорошо</option>
                  <option value="3">3 - Средне</option>
                  <option value="2">2 - Плохо</option>
                  <option value="1">1 - Ужасно</option>
                </select>
              </div>
              <div className="form-group">
                <label>Комментарий</label>
                <textarea 
                  value={newReview.comment}
                  onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                  rows="4"
                  placeholder="Поделитесь впечатлениями о товаре..."
                  required
                />
              </div>
              <button type="submit" className="submit-review">Отправить отзыв</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReviewsPage