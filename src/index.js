import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // ✅ CSS CONNECTED HERE
import App from './App';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './store/cartSlice';
import productReducer from './store/productSlice';
import userReducer from './store/userSlice';

const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productReducer,
    user: userReducer,
  },
});

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Provider store={store}>
    <App />
  </Provider>
);
