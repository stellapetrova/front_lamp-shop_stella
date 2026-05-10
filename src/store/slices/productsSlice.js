import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiClient } from '../api/apiClient'

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async () => {
    return await apiClient.getProducts()
  }
)

export const fetchProductById = createAsyncThunk(
  'products/fetchProductById',
  async (id) => {
    return await apiClient.getProductById(id)
  }
)

export const fetchPromos = createAsyncThunk(
  'products/fetchPromos',
  async () => {
    return await apiClient.getPromos()
  }
)

export const fetchProductReviews = createAsyncThunk(
  'products/fetchProductReviews',
  async (productId) => {
    return await apiClient.getProductReviews(productId)
  }
)

export const createReview = createAsyncThunk(
  'products/createReview',
  async ({ productId, reviewData }) => {
    return await apiClient.createReview(productId, reviewData)
  }
)

const initialState = {
  items: [],
  selectedProduct: null,
  promos: [],
  reviews: {},
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null
}

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetchProducts
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      // fetchProductById
      .addCase(fetchProductById.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.selectedProduct = action.payload
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      // fetchPromos
      .addCase(fetchPromos.fulfilled, (state, action) => {
        state.promos = action.payload
      })
      // fetchProductReviews
      .addCase(fetchProductReviews.fulfilled, (state, action) => {
        const productId = action.meta.arg
        state.reviews[productId] = action.payload
      })
      // createReview
      .addCase(createReview.fulfilled, (state, action) => {
        const productId = action.meta.arg.productId
        if (state.reviews[productId]) {
          state.reviews[productId].push(action.payload)
        } else {
          state.reviews[productId] = [action.payload]
        }
      })
  }
})

export default productsSlice.reducer