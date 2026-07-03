import axios from 'axios';
import { Routes, Route } from 'react-router';
import { useState, useEffect } from 'react';
import { LandingPage } from './pages/LandingPage';
import { HomePage } from './pages/home/HomePage';
import { CheckoutPage } from './pages/checkout/CheckoutPage';
import { OrdersPage } from './pages/orders/OrdersPage';
import { ProductDetailPage } from './pages/product/ProductDetailPage';
import { LoginPage } from './pages/login/LoginPage';
import { SignupPage } from './pages/login/SignupPage';
import './App.css'

function App() {
  const [cart, setCart] = useState([]);

  const loadCart = async () => {
    const response = await axios.get('/api/cart-items?expand=product');
    setCart(response.data);
  };

  useEffect(() => {
    loadCart();
  }, []);

  return (
    <Routes>
      {/* Landing page is the new entry point */}
      <Route index element={<LandingPage cart={cart} />} />

      {/* /shop shows the full product grid (previously at /) */}
      <Route path="shop" element={<HomePage cart={cart} loadCart={loadCart} />} />

      <Route path="checkout" element={<CheckoutPage cart={cart} loadCart={loadCart} />} />
      <Route path="orders" element={<OrdersPage cart={cart} />} />
      <Route path="product/:productId" element={<ProductDetailPage cart={cart} loadCart={loadCart} />} />

      {/* Auth routes */}
      <Route path="login" element={<LoginPage />} />
      <Route path="signup" element={<SignupPage />} />
    </Routes>
  )
}

export default App