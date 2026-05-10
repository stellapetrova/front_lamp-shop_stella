import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiClient } from '../api/apiClient'

export const createOrder = createAsyncThunk(
  'orders/createOrder',
  async (orderData) => {
    return await apiClient.createOrder(orderData)
  }
)

export const fetchOrders = createAsyncThunk(
  'orders/fetchOrders',
  async () => {
    return await apiClient.getOrders()
  }
)

const initialState = {
  currentOrder: null,
  orders: [],
  status: 'idle',
  error: null
}

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    clearCurrentOrder: (state) => {
      state.currentOrder = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(createOrder.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.currentOrder = action.payload
        state.orders.push(action.payload)
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.orders = action.payload
      })
  }
})

export const { clearCurrentOrder } = ordersSlice.actions
export default ordersSlice.reducer