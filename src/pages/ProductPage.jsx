import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getProductById, getReviewsByProductId, popularProducts } from '../data/mockData'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard'
import './ProductPage.css'

function ProductPage() {
  const { id } = useParams()
  const product = getProductById(id)
  const productReviews = getReviewsByProductId(parseInt(id))
  const { addToCart } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('description')

  if (!product) {
    return (
      <div className="container">
        <h2>Товар не найден</h2>
        <Link to="/catalog">Вернуться в каталог</Link>
      </div>
    )
  }

  const handleAddToCart = () => {
    addToCart(product, quantity)
  }

  const averageRating = productReviews.length > 0
    ? productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length
    : product.rating

  return (
    <div className="product-page">
      <div className="container">
        <div className="breadcrumbs">
          <Link to="/">Главная</Link> / 
          <Link to="/catalog">Каталог</Link> / 
          <span>{product.title}</span>
        </div>

        <div className="product-detail">
          <div className="product-gallery">
            <img src={product.images[0] || '/images/placeholder.png'} alt={product.title} />
          </div>

          <div className="product-info">
            <h1>{product.title}</h1>
            <div className="rating">
              {'⭐'.repeat(Math.floor(averageRating))}{'☆'.repeat(5 - Math.floor(averageRating))}
              <span>({productReviews.length} отзывов)</span>
            </div>

            <div className="price-block">
              {product.price_old && <span className="old-price">{product.price_old} ₽</span>}
              <span className="current-price">{product.price} ₽</span>
            </div>

            <div className="stock-status">
              {product.quantity > 0 ? `✅ В наличии: ${product.quantity} шт.` : '❌ Нет в наличии'}
            </div>

            <div className="quantity-selector">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(q => q + 1)}>+</button>
            </div>

            <div className="action-buttons">
              <button 
                className="add-to-cart"
                onClick={handleAddToCart}
                disabled={product.quantity === 0}
              >
                🛒 Добавить в корзину
              </button>
              <Link to="/checkout" className="buy-now">
                💳 Купить сейчас
              </Link>
            </div>
          </div>
        </div>

        <div className="product-tabs">
          <div className="tabs-header">
            <button 
              className={activeTab === 'description' ? 'active' : ''}
              onClick={() => setActiveTab('description')}
            >
              Описание
            </button>
            <button 
              className={activeTab === 'specs' ? 'active' : ''}
              onClick={() => setActiveTab('specs')}
            >
              Характеристики
            </button>
            <button 
              className={activeTab === 'reviews' ? 'active' : ''}
              onClick={() => setActiveTab('reviews')}
            >
              Отзывы ({productReviews.length})
            </button>
          </div>

          <div className="tabs-content">
            {activeTab === 'description' && (
              <div className="description">
                <p>{product.description}</p>
              </div>
            )}

            {activeTab === 'specs' && (
              <table className="specs-table">
                <tbody>
                  <tr><td>Тип изделия</td><td>{product.type}</td></tr>
                  <tr><td>Мощность</td><td>{product.specs.power}</td></tr>
                  <tr><td>Световой поток</td><td>{product.specs.brightness}</td></tr>
                  <tr><td>Цветовая температура</td><td>{product.specs.color_temp}</td></tr>
                  <tr><td>Тип цоколя</td><td>{product.socle}</td></tr>
                  <tr><td>Форма</td><td>{product.shape}</td></tr>
                  <tr><td>Размеры</td><td>{product.specs.size}</td></tr>
                  <tr><td>Категория</td><td>{product.category}</td></tr>
                </tbody>
              </table>
            )}

            {activeTab === 'reviews' && (
              <div className="reviews-list">
                {productReviews.length === 0 ? (
                  <p>Отзывов пока нет. Будьте первым!</p>
                ) : (
                  productReviews.map(review => (
                    <div key={review.review_id} className="review-item">
                      <div className="review-header">
                        <span className="review-email">{review.user_email}</span>
                        <span className="review-rating">{'⭐'.repeat(review.rating)}</span>
                        <span className="review-date">{new Date(review.created_at).toLocaleDateString()}</span>
                      </div>
                      <p className="review-comment">{review.comment}</p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        {/* Похожие товары */}
        <div className="related-products">
          <h2>Популярные товары</h2>
          <div className="products-grid">
            {popularProducts.slice(0, 4).map(p => (
              <ProductCard key={p.product_id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductPage