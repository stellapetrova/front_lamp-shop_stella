import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './ProductCard.css'

function ProductCard({ product }) {
  const { addToCart } = useCart()

  const handleAddToCart = (e) => {
    e.preventDefault()
    addToCart(product, 1)
  }

  return (
    <div className="product-card">
      <Link to={`/product/${product.product_id}`} className="product-link">
        <div className="product-image">
          <img src={product.images[0] || '/images/placeholder.png'} alt={product.title} />
          {product.price_old && (
            <span className="discount-badge">-{Math.round((1 - product.price/product.price_old)*100)}%</span>
          )}
        </div>
        <h3 className="product-title">{product.title}</h3>
        <div className="product-rating">
          {'⭐'.repeat(Math.floor(product.rating))}{'☆'.repeat(5 - Math.floor(product.rating))}
          <span>{product.rating}</span>
        </div>
        <div className="product-price">
          {product.price_old && <span className="old-price">{product.price_old} ₽</span>}
          <span className="current-price">{product.price} ₽</span>
        </div>
        <div className="product-stock">
          {product.quantity > 0 ? `В наличии: ${product.quantity} шт.` : 'Нет в наличии'}
        </div>
      </Link>
      <button 
        className="add-to-cart-btn" 
        onClick={handleAddToCart}
        disabled={product.quantity === 0}
      >
        🛒 В корзину
      </button>
    </div>
  )
}

export default ProductCard