import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProductById, fetchProductReviews, createReview } from '../../store/slices/productsSlice'
import { addToCart } from '../../store/slices/cartSlice'
import ProductCard from '../../components/ProductCard'
import Loader from '../../components/Loader'
import styles from './style.module.css'

function ProductPage() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const { selectedProduct, items: products, reviews, status } = useSelector((state) => state.products)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('description')
  const [reviewForm, setReviewForm] = useState({
    user_email: '',
    rating: 5,
    comment: ''
  })
  const [reviewSubmitted, setReviewSubmitted] = useState(false)

  useEffect(() => {
    dispatch(fetchProductById(id))
    dispatch(fetchProductReviews(id))
  }, [dispatch, id])

  const productReviews = reviews[id] || []
  const averageRating = productReviews.length > 0
    ? productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length
    : (selectedProduct?.rating || 0)

  const handleAddToCart = () => {
    if (selectedProduct) {
      dispatch(addToCart({ product: selectedProduct, quantity }))
    }
  }

  const handleReviewSubmit = (e) => {
    e.preventDefault()
    if (!reviewForm.user_email || !reviewForm.comment) {
      alert('Пожалуйста, заполните email и комментарий')
      return
    }
    dispatch(createReview({ 
      productId: id, 
      reviewData: {
        user_email: reviewForm.user_email,
        rating: reviewForm.rating,
        comment: reviewForm.comment
      }
    }))
    setReviewSubmitted(true)
    setReviewForm({ user_email: '', rating: 5, comment: '' })
    setTimeout(() => setReviewSubmitted(false), 3000)
  }

  if (status === 'loading' || !selectedProduct) {
    return <Loader />
  }

  const product = selectedProduct
  const similarProducts = products.filter(p => p.category === product.category).slice(0, 4)

  return (
    <div className={styles.productPage}>
      <div className="container">
        <div className={styles.breadcrumbs}>
          <Link to="/">Главная</Link> / 
          <Link to="/catalog">Каталог</Link> / 
          <span>{product.title}</span>
        </div>

        <div className={styles.productDetail}>
          <div className={styles.productGallery}>
            <img src={product.images?.[0] || '/images/placeholder.png'} alt={product.title} />
          </div>

          <div className={styles.productInfo}>
            <h1>{product.title}</h1>
            <div className={styles.rating}>
              {'⭐'.repeat(Math.floor(averageRating))}{'☆'.repeat(5 - Math.floor(averageRating))}
              <span>({productReviews.length} отзывов)</span>
            </div>

            <div className={styles.priceBlock}>
              {product.price_old && <span className={styles.oldPrice}>{product.price_old} ₽</span>}
              <span className={styles.currentPrice}>{product.price} ₽</span>
            </div>

            <div className={styles.stockStatus}>
              {product.quantity > 0 ? `✅ В наличии: ${product.quantity} шт.` : '❌ Нет в наличии'}
            </div>

            <div className={styles.quantitySelector}>
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(q => q + 1)}>+</button>
            </div>

            <div className={styles.actionButtons}>
              <button 
                className={styles.addToCart}
                onClick={handleAddToCart}
                disabled={product.quantity === 0}
              >
                🛒 Добавить в корзину
              </button>
              <Link to="/checkout" className={styles.buyNow}>
                💳 Купить сейчас
              </Link>
            </div>
          </div>
        </div>

        <div className={styles.productTabs}>
          <div className={styles.tabsHeader}>
            <button 
              className={activeTab === 'description' ? styles.active : ''}
              onClick={() => setActiveTab('description')}
            >
              Описание
            </button>
            <button 
              className={activeTab === 'specs' ? styles.active : ''}
              onClick={() => setActiveTab('specs')}
            >
              Характеристики
            </button>
            <button 
              className={activeTab === 'reviews' ? styles.active : ''}
              onClick={() => setActiveTab('reviews')}
            >
              Отзывы ({productReviews.length})
            </button>
          </div>

          <div className={styles.tabsContent}>
            {activeTab === 'description' && (
              <div className={styles.description}>
                <p>{product.description}</p>
              </div>
            )}

            {activeTab === 'specs' && (
              <table className={styles.specsTable}>
                <tbody>
                  <tr>
                    <td>Тип изделия</td>
                    <td>{product.type || 'Светодиодная'}</td>
                  </tr>
                  <tr>
                    <td>Мощность</td>
                    <td>{product.specs?.power || '10 Вт'}</td>
                  </tr>
                  <tr>
                    <td>Световой поток</td>
                    <td>{product.specs?.brightness || '1000 Лм'}</td>
                  </tr>
                  <tr>
                    <td>Цветовая температура</td>
                    <td>{product.specs?.color_temp || '2700K'}</td>
                  </tr>
                  <tr>
                    <td>Тип цоколя</td>
                    <td>{product.socle || 'E27'}</td>
                  </tr>
                  <tr>
                    <td>Форма</td>
                    <td>{product.shape || 'Грушевидная'}</td>
                  </tr>
                  <tr>
                    <td>Размеры</td>
                    <td>{product.specs?.size || '60x110 мм'}</td>
                  </tr>
                  <tr>
                    <td>Категория</td>
                    <td>{product.category || 'Бытовые'}</td>
                  </tr>
                </tbody>
              </table>
            )}

            {activeTab === 'reviews' && (
              <div className={styles.reviewsSection}>
                {reviewSubmitted && (
                  <div className={styles.reviewSuccess}>✅ Спасибо за отзыв!</div>
                )}
                
                <div className={styles.reviewForm}>
                  <h3>Оставить отзыв</h3>
                  <form onSubmit={handleReviewSubmit}>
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

                <div className={styles.reviewsList}>
                  <h3>Отзывы покупателей</h3>
                  {productReviews.length === 0 ? (
                    <p>Отзывов пока нет. Будьте первым!</p>
                  ) : (
                    productReviews.map(review => (
                      <div key={review.review_id} className={styles.reviewItem}>
                        <div className={styles.reviewHeader}>
                          <span className={styles.reviewEmail}>{review.user_email}</span>
                          <span className={styles.reviewRating}>{'⭐'.repeat(review.rating)}</span>
                          <span className={styles.reviewDate}>
                            {new Date(review.created_at).toLocaleDateString()}
                          </span>
                        </div>
                        <p className={styles.reviewComment}>{review.comment}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {similarProducts.length > 0 && (
          <div className={styles.relatedProducts}>
            <h2>Похожие товары</h2>
            <div className={styles.productsGrid}>
              {similarProducts.map(p => (
                <ProductCard key={p.product_id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductPage