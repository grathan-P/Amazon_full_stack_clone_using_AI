import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setAuthSession } from './redux/slices/authSlice.js';
import { LanguageProvider } from './context/LanguageContext.jsx';

import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

import HomePage from './pages/HomePage.jsx';
import SearchPage from './pages/SearchPage.jsx';
import ProductDetailPage from './pages/ProductDetailPage.jsx';
import CartPage from './pages/CartPage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';
import OrderSuccessPage from './pages/OrderSuccessPage.jsx';
import OrdersPage from './pages/OrdersPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import AuthPage from './pages/AuthPage.jsx';
import AdminProductUploadPage from './pages/AdminProductUploadPage.jsx';

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const rawSession = localStorage.getItem('session');
    if (rawSession) {
      dispatch(setAuthSession(JSON.parse(rawSession)));
    }
  }, [dispatch]);

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
          <Route path="/" element={<HomePage />} />
          
          <Route path="/search" element={<SearchPage />} />
          
          <Route path="/product/:slug" element={
            <div className="container mx-auto p-4">
              <ProductDetailPage />
            </div>
          } />
          
          <Route path="/cart" element={
            <div className="container mx-auto p-4">
              <CartPage />
            </div>
          } />
          
          <Route path="/auth" element={
            <div className="container mx-auto p-4">
              <AuthPage />
            </div>
          } />

          <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={
              <div className="container mx-auto p-4">
                <ProfilePage />
              </div>
            } />
            
            <Route path="/orders" element={
              <div className="container mx-auto p-4">
                <OrdersPage />
              </div>
            } />
            
            <Route path="/checkout" element={
              <div className="container mx-auto p-4">
                <CheckoutPage />
              </div>
            } />
            
            <Route path="/order-success/:orderId" element={
              <div className="container mx-auto p-4">
                <OrderSuccessPage />
              </div>
            } />
            
            <Route path="/admin/upload" element={
              <div className="container mx-auto p-4">
                <AdminProductUploadPage />
              </div>
            } />
            
            <Route path="/admin/products" element={
              <div className="container mx-auto p-4">
                <AdminProductUploadPage />
              </div>
            } />
          </Route>
          </Routes>
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
