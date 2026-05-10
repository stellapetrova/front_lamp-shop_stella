import { createSlice } from '@reduxjs/toolkit'

const loadCartFromStorage = () => {
  const savedCart = localStorage.getItem('lamp_cart')
  return savedCart ? JSON.parse(savedCart) : []
}

const saveCartToStorage = (cart) => {
  localStorage.setItem('lamp_cart', JSON.stringify(cart))
}

const initialState = {
  items: loadCartFromStorage(),
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { product, quantity = 1 } = action.payload
      const existingItem = state.items.find(item => item.product_id === product.product_id)
      
      if (existingItem) {
        existingItem.quantity += quantity
      } else {
        state.items.push({ ...product, quantity })
      }
      saveCartToStorage(state.items)
    },
    
    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item.product_id !== action.payload)
      saveCartToStorage(state.items)
    },
    
    updateQuantity: (state, action) => {
      const { productId, quantity } = action.payload
      const item = state.items.find(item => item.product_id === productId)
      if (item) {
        if (quantity <= 0) {
          state.items = state.items.filter(i => i.product_id !== productId)
        } else {
          item.quantity = quantity
        }
      }
      saveCartToStorage(state.items)
    },
    
    clearCart: (state) => {
      state.items = []
      saveCartToStorage(state.items)
    }
  }
})

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions

export const selectCartItems = (state) => state.cart.items
export const selectCartTotal = (state) => 
  state.cart.items.reduce((total, item) => total + item.price * item.quantity, 0)
export const selectCartItemCount = (state) =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0)

export default cartSlice.reducer