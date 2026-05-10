const PRODUCT_API_BASE = 'http://localhost:8001/api/v1'
const ORDER_API_BASE = 'http://localhost:8002/api/v1'

export const apiClient = {
  // ========== Product Service ==========
  
  async getProducts() {
    const response = await fetch(`${PRODUCT_API_BASE}/products`)
    if (!response.ok) throw new Error('Failed to fetch products')
    const data = await response.json()
    // Преобразуем данные для фронта (добавляем поля, которые ожидают компоненты)
    return data.map(p => ({
      product_id: p.product_id,
      title: p.title,
      description: p.description,
      price: p.price,
      quantity: p.quantity,
      is_visible: p.is_visible,
      category: p.category?.name || 'Бытовые',
      type: p.type?.name || 'Светодиодная',
      shape: p.shape?.name || 'Грушевидная',
      socle: p.socle?.name || 'E27',
      rating: p.average_rating || 4.5,
      images: p.images?.length ? p.images.map(img => img.image_url) : ['/images/placeholder.png'],
      specs: p.specs?.reduce((acc, spec) => {
        acc[spec.spec_name] = spec.spec_value
        return acc
      }, {}) || {}
    }))
  },

  async getProductById(id) {
    const response = await fetch(`${PRODUCT_API_BASE}/products/${id}`)
    if (!response.ok) throw new Error('Failed to fetch product')
    const p = await response.json()
    return {
      product_id: p.product_id,
      title: p.title,
      description: p.description,
      price: p.price,
      quantity: p.quantity,
      is_visible: p.is_visible,
      category: p.category?.name || 'Бытовые',
      type: p.type?.name || 'Светодиодная',
      shape: p.shape?.name || 'Грушевидная',
      socle: p.socle?.name || 'E27',
      rating: p.average_rating || 4.5,
      images: p.images?.length ? p.images.map(img => img.image_url) : ['/images/placeholder.png'],
      specs: p.specs?.reduce((acc, spec) => {
        acc[spec.spec_name] = spec.spec_value
        return acc
      }, {}) || {}
    }
  },

  async getCategories() {
    const response = await fetch(`${PRODUCT_API_BASE}/categories`)
    if (!response.ok) throw new Error('Failed to fetch categories')
    return response.json()
  },

  async getPromos() {
    const response = await fetch(`${PRODUCT_API_BASE}/promos?active_only=true`)
    if (!response.ok) throw new Error('Failed to fetch promos')
    return response.json()
  },

  async getProductReviews(productId) {
    const response = await fetch(`${PRODUCT_API_BASE}/products/${productId}/reviews`)
    if (!response.ok) throw new Error('Failed to fetch reviews')
    return response.json()
  },

  async createReview(productId, reviewData) {
    const response = await fetch(`${PRODUCT_API_BASE}/products/${productId}/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reviewData)
    })
    if (!response.ok) throw new Error('Failed to create review')
    return response.json()
  },

  // ========== Order Service ==========
  
  async createOrder(orderData) {
    const response = await fetch(`${ORDER_API_BASE}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData)
    })
    if (!response.ok) {
      const error = await response.text()
      throw new Error(error || 'Failed to create order')
    }
    return response.json()
  },

  async getOrders() {
    const response = await fetch(`${ORDER_API_BASE}/orders`)
    if (!response.ok) throw new Error('Failed to fetch orders')
    return response.json()
  },

  async getOrderStatistics() {
    const response = await fetch(`${ORDER_API_BASE}/analytics/statistics`)
    if (!response.ok) throw new Error('Failed to fetch statistics')
    return response.json()
  }
}