import { configureStore } from '@reduxjs/toolkit';
import pizzaReducer from '../features/pizza/pizzaSlice.js';
import burgerReducer from '../features/burger/burgerSlice.js';
import productsReducer from '../features/products/productSlice.js';
import pkg from 'redux-logger';
const { createLogger } = pkg;

const logger = createLogger();

const store = configureStore({
  reducer: {
    pizza: pizzaReducer,
    burger: burgerReducer,
    product: productsReducer
  },
  middleware:(getDefaultMiddleware) => getDefaultMiddleware().concat(logger),
});

export default store;