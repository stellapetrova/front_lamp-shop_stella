import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchProducts, fetchProductReviews, createReview } from '../../store/slices/productsSlice'
import Loader from '../../components/Loader'
import styles from './style.module.css'

function ReviewsPage() {
  const dispatch = useDispatch()
  const { items: products, reviews, status } = useSelector((state) => state.products)
  const [selectedProductId, setSelectedProductId] = useState('all')
  const [reviewForm, setReviewForm] = useState({
    product_id: '',
    user_email: '',
    rating: 5,
    comment: ''
  })
  const [reviewSubmitted, setReviewSubmitted] = useState(false)

  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProducts())
    }
  }, [dispatch, products.length])

  // Загрузка отзывов для выбранного товара
  useEffect(() => {
    if (selectedProductId !== 'all') {
      dispatch(fetchProductReviews(selectedProductId))
    }
  }, [dispatch, selectedProductId])

  const getReviewsForProduct = () => {
    if (selectedProductId === 'all') {
      // Собираем все отзывы из всех товаров
      return Object.values(reviews).flat()
    }
    return reviews[selectedProductId] || []
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!reviewForm.product_id || !reviewForm.user_email || !reviewForm.comment) {
      alert('Пожалуйста, заполните все поля')
      return
    }

    try {
      await dispatch(createReview({
        productId: reviewForm.product_id,
        reviewData: {
          user_email: reviewForm.user_email,
          rating: reviewForm.rating,
          comment: reviewForm.comment
        }
      })).unwrap()
      
      setReviewSubmitted(true)
      setReviewForm({ product_id: '', user_email: '', rating: 5, comment: '' })
      setTimeout(() => setReviewSubmitted(false), 3000)
    } catch (error) {
      alert('Ошибка при отправке отзыва')
    }
  }

  const filteredReviews = getReviewsForProduct()
  const selectedProduct = products.find(p => p.product_id === parseInt(selectedProductId))

  if (status === 'loading') {
    return <Loader />
  }

  return (
    <div className={styles.reviewsPage}>
      <div className="container">
        <h1 className={styles.pageTitle}>Отзывы покупателей</h1>
        
        <div className={styles.reviewsLayout}>
          <div className={styles.reviewsList}>
            <div className={styles.reviewsFilter}>
              <label>Фильтр по товару:</label>
              <select 
                value={selectedProductId} 
                onChange={(e) => setSelectedProductId(e.target.value)}
              >
                <option value="all">Все товары</option>
                {products.map(p => (
                  <option key={p.product_id} value={p.product_id}>{p.title}</option>
                ))}
              </select>
            </div>
            
            {filteredReviews.length === 0 ? (
              <div className={styles.noReviews}>
                <p>Отзывов пока нет</p>
                {selectedProductId !== 'all' && (
                  <p>Будьте первым, кто оставит отзыв о товаре!</p>
                )}
              </div>
            ) : (
              filteredReviews.map(review => {
                const product = products.find(p => p.product_id === review.product_id)
                return (
                  <div key={review.review_id} className={styles.reviewCard}>
                    <div className={styles.reviewProduct}>
                      <strong>{product?.title || 'Товар'}</strong>
                    </div>
                    <div className={styles.reviewHeader}>
                      <span className={styles.reviewEmail}>{review.user_email}</span>
                      <span className={styles.reviewRating}>{'⭐'.repeat(review.rating)}</span>
                      <span className={styles.reviewDate}>
                        {new Date(review.created_at).toLocaleDateString()}
                      </span>
                    </div>
                    <p className={styles.reviewText}>{review.comment}</p>
                  </div>
                )
              })
            )}
          </div>
          
          <div className={styles.reviewFormContainer}>
            <h3>Оставить отзыв</h3>
            {reviewSubmitted && (
              <div className={styles.reviewSuccess}>✅ Спасибо за отзыв!</div>
            )}
            <form onSubmit={handleSubmit} className={styles.reviewForm}>
              <div className={styles.formGroup}>
                <label>Товар</label>
                <select 
                  value={reviewForm.product_id} 
                  onChange={(e) => setReviewForm({...reviewForm, product_id: e.target.value})}
                  required
                >
                  <option value="">Выберите товар</option>
                  {products.map(p => (
                    <option key={p.product_id} value={p.product_id}>{p.title}</option>
                  ))}
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Email</label>
                <input 
                  type="email" 
                  value={reviewForm.user_email}
                  onChange={(e) => setReviewForm({...reviewForm, user_email: e.target.value})}
                  placeholder="example@mail.ru"
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label>Оценка</label>
                <select 
                  value={reviewForm.rating}
                  onChange={(e) => setReviewForm({...reviewForm, rating: parseInt(e.target.value)})}
                >
                  <option value="5">5 - Отлично</option>
                  <option value="4">4 - Хорошо</option>
                  <option value="3">3 - Средне</option>
                  <option value="2">2 - Плохо</option>
                  <option value="1">1 - Ужасно</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Комментарий</label>
                <textarea 
                  value={reviewForm.comment}
                  onChange={(e) => setReviewForm({...reviewForm, comment: e.target.value})}
                  rows="4"
                  placeholder="Поделитесь впечатлениями о товаре..."
                  required
                />
              </div>
              <button type="submit" className={styles.submitReview}>Отправить отзыв</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReviewsPage