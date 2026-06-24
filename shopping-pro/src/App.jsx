import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';

// Providers
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { CompareProvider } from './context/CompareContext';
import { ToastProvider } from './context/ToastContext';

// Layout Components
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import AnimatedCursor from './components/Loader/AnimatedCursor';
import ProtectedRoute from './components/Auth/ProtectedRoute';

// Pages
import Home from './pages/Home/Home';
import Products from './pages/Products/Products';
import Details from './pages/Details/Details';
import Cart from './pages/Cart/Cart';
import Checkout from './pages/Checkout/Checkout';
import Profile from './pages/Profile/Profile';
import Login from './pages/Login/Login';
import Signup from './pages/Signup/Signup';
import Compare from './pages/Compare/Compare';

// Seeder Utility
import { seedProducts } from './utils/firebaseSeeder';

// Global Stylesheet
import './App.css';

function App() {
  useEffect(() => {
    seedProducts();
  }, []);

  return (
    <Router>
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>
            <CartProvider>
              <WishlistProvider>
                <CompareProvider>
                  
                  {/* Floating Animated Pointer Cursor */}
                  <AnimatedCursor />

                  {/* Main App Layout Grid */}
                  <div className="min-h-screen flex flex-col justify-between bg-dark-bg text-slate-800 dark:text-white dark:bg-mesh font-sans transition-colors duration-300">
                    
                    {/* Header Nav bar */}
                    <Navbar />

                    {/* Routing Content Body */}
                    <main className="flex-1 w-full">
                      <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/products" element={<Products />} />
                        <Route path="/product/:id" element={<Details />} />
                        <Route path="/cart" element={<Cart />} />
                        <Route path="/compare" element={<Compare />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/signup" element={<Signup />} />
                        
                        {/* Protected Checkout view */}
                        <Route 
                          path="/checkout" 
                          element={
                            <ProtectedRoute>
                              <Checkout />
                            </ProtectedRoute>
                          } 
                        />
                        
                        {/* Protected Profile View */}
                        <Route 
                          path="/profile" 
                          element={
                            <ProtectedRoute>
                              <Profile />
                            </ProtectedRoute>
                          } 
                        />

                        {/* Fallback Route to Home */}
                        <Route path="*" element={<Home />} />
                      </Routes>
                    </main>

                    {/* Footer bar */}
                    <Footer />

                  </div>

                </CompareProvider>
              </WishlistProvider>
            </CartProvider>
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;
