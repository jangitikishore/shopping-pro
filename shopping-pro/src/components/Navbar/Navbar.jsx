import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useCompare } from '../../context/CompareContext';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import { 
  FiShoppingCart, FiHeart, FiSearch, FiSun, FiMoon, 
  FiUser, FiLogOut, FiMenu, FiX, FiRefreshCw, FiGrid
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const { currentUser, isAuthenticated, logout } = useAuth();
  const { totalItemsCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { compareCount } = useCompare();
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const handleLogout = () => {
    const res = logout();
    showToast(res.message, 'info');
    setUserDropdownOpen(false);
    navigate('/');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const activeStyle = ({ isActive }) => 
    `text-sm font-semibold tracking-wide transition-colors ${
      isActive 
        ? 'text-primary dark:text-accent font-bold text-glow-accent' 
        : 'text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-accent'
    }`;

  return (
    <>
      <header className="sticky top-0 z-[50] w-full glass-nav transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold shadow-md shadow-primary/20 group-hover:scale-105 transition-transform">
              S
            </div>
            <span className="font-display font-extrabold text-2xl tracking-tight bg-gradient-to-r from-slate-800 to-slate-500 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
              Shop<span className="text-primary dark:text-accent">Sphere</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            <NavLink to="/" className={activeStyle}>Home</NavLink>
            <NavLink to="/products" className={activeStyle}>Shop</NavLink>
            <NavLink to="/compare" className={activeStyle}>
              <span className="flex items-center gap-1.5">
                Compare
                {compareCount > 0 && (
                  <span className="bg-primary/20 dark:bg-accent/20 text-primary dark:text-accent text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                    {compareCount}
                  </span>
                )}
              </span>
            </NavLink>
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-2 sm:gap-4">
            
            {/* Search Icon Toggle */}
            <button 
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2.5 rounded-xl hover:bg-slate-200/50 dark:hover:bg-white/5 text-slate-600 dark:text-slate-300 transition-colors"
              aria-label="Toggle Search"
            >
              <FiSearch className="w-5 h-5" />
            </button>

            {/* Dark Mode Toggle */}
            <button 
              onClick={toggleTheme}
              className="p-2.5 rounded-xl hover:bg-slate-200/50 dark:hover:bg-white/5 text-slate-600 dark:text-slate-300 transition-colors"
              aria-label="Toggle Dark/Light Mode"
            >
              {theme === 'dark' ? <FiSun className="w-5 h-5" /> : <FiMoon className="w-5 h-5" />}
            </button>

            {/* Wishlist Link */}
            <Link 
              to="/profile?tab=wishlist" 
              className="relative p-2.5 rounded-xl hover:bg-slate-200/50 dark:hover:bg-white/5 text-slate-600 dark:text-slate-300 transition-colors"
              aria-label="View Wishlist"
            >
              <FiHeart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] flex items-center justify-center font-bold border-2 border-white dark:border-dark-bg animate-pulse">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart Link */}
            <Link 
              to="/cart" 
              className="relative p-2.5 rounded-xl hover:bg-slate-200/50 dark:hover:bg-white/5 text-slate-600 dark:text-slate-300 transition-colors"
              aria-label="View Cart"
            >
              <FiShoppingCart className="w-5 h-5" />
              {totalItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-white text-[10px] flex items-center justify-center font-bold border-2 border-white dark:border-dark-bg">
                  {totalItemsCount}
                </span>
              )}
            </Link>

            {/* User Auth Dropdown */}
            <div className="relative">
              {isAuthenticated ? (
                <>
                  <button 
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-200/50 dark:hover:bg-white/5 text-slate-700 dark:text-slate-200 transition-colors"
                  >
                    <img 
                      src={currentUser.avatar} 
                      alt={currentUser.name} 
                      className="w-8 h-8 rounded-full border border-primary/40 bg-white/10"
                    />
                    <span className="hidden lg:block text-sm font-medium">{currentUser.name.split(' ')[0]}</span>
                  </button>

                  <AnimatePresence>
                    {userDropdownOpen && (
                      <>
                        {/* Overlay backdrop to close dropdown */}
                        <div 
                          className="fixed inset-0 z-40" 
                          onClick={() => setUserDropdownOpen(false)}
                        />
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          transition={{ duration: 0.15 }}
                          className="absolute right-0 mt-2 w-52 rounded-2xl glass-modal shadow-xl py-2 z-50 border border-black/5 dark:border-white/5"
                        >
                          <div className="px-4 py-2 border-b border-slate-200 dark:border-white/5">
                            <p className="text-xs text-slate-400">Signed in as</p>
                            <p className="text-sm font-bold text-slate-800 dark:text-slate-100 truncate">{currentUser.name}</p>
                          </div>
                          
                          <Link 
                            to="/profile" 
                            onClick={() => setUserDropdownOpen(false)}
                            className="flex items-center gap-2.5 px-4 py-3 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
                          >
                            <FiUser className="w-4 h-4 text-primary dark:text-accent" />
                            My Profile
                          </Link>
                          
                          <button 
                            onClick={handleLogout}
                            className="w-full flex items-center gap-2.5 px-4 py-3 text-sm text-rose-500 hover:bg-rose-500/10 dark:hover:bg-rose-500/5 transition-colors border-t border-slate-200 dark:border-white/5"
                          >
                            <FiLogOut className="w-4 h-4" />
                            Logout
                          </button>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </>
              ) : (
                <div className="hidden sm:flex items-center gap-2">
                  <Link 
                    to="/login"
                    className="text-xs font-semibold px-4 py-2 rounded-xl text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-accent transition-colors"
                  >
                    Log In
                  </Link>
                  <Link 
                    to="/signup"
                    className="text-xs font-bold px-4 py-2 rounded-xl bg-primary hover:bg-primary-hover text-white shadow-sm hover:scale-102 transition-all"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Hamburger menu */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl hover:bg-slate-200/50 dark:hover:bg-white/5 text-slate-600 dark:text-slate-300 md:hidden transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
            </button>

          </div>
        </div>
      </header>

      {/* Floating Search Bar Panel */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-0 w-full z-40 bg-white/95 dark:bg-[#050816]/95 backdrop-blur-md border-b border-slate-200 dark:border-white/5 py-4 px-4 shadow-lg"
          >
            <form onSubmit={handleSearchSubmit} className="max-w-3xl mx-auto flex items-center gap-3">
              <input 
                type="text" 
                placeholder="Search products, brands, categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
                className="flex-1 bg-slate-100 dark:bg-white/5 px-4 py-3 rounded-xl border border-slate-200 dark:border-white/5 text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:border-primary dark:focus:border-accent"
              />
              <button 
                type="submit" 
                className="bg-primary hover:bg-primary-hover text-white px-5 py-3 rounded-xl font-bold flex items-center gap-2"
              >
                <FiSearch className="w-4 h-4" /> Search
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer Navigation Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 md:hidden"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-72 bg-white dark:bg-[#080c25] border-l border-slate-200 dark:border-white/5 z-50 p-6 flex flex-col justify-between md:hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="font-display font-bold text-xl text-slate-800 dark:text-white">ShopSphere Menu</span>
                  <button 
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 hover:bg-slate-100 dark:hover:bg-white/5 rounded-lg text-slate-500"
                  >
                    <FiX className="w-5 h-5" />
                  </button>
                </div>

                <nav className="flex flex-col gap-5">
                  <NavLink to="/" onClick={() => setMobileMenuOpen(false)} className={({ isActive }) => `text-lg font-medium flex items-center gap-3 ${isActive ? 'text-primary dark:text-accent font-bold' : 'text-slate-600 dark:text-slate-300'}`}>
                    <FiGrid className="w-5 h-5" /> Home
                  </NavLink>
                  <NavLink to="/products" onClick={() => setMobileMenuOpen(false)} className={({ isActive }) => `text-lg font-medium flex items-center gap-3 ${isActive ? 'text-primary dark:text-accent font-bold' : 'text-slate-600 dark:text-slate-300'}`}>
                    <FiShoppingCart className="w-5 h-5" /> Shop
                  </NavLink>
                  <NavLink to="/compare" onClick={() => setMobileMenuOpen(false)} className={({ isActive }) => `text-lg font-medium flex items-center gap-3 ${isActive ? 'text-primary dark:text-accent font-bold' : 'text-slate-600 dark:text-slate-300'}`}>
                    <FiRefreshCw className="w-5 h-5" /> Compare ({compareCount})
                  </NavLink>
                </nav>
              </div>

              {/* Mobile Auth options */}
              <div className="border-t border-slate-200 dark:border-white/5 pt-6">
                {isAuthenticated ? (
                  <div className="space-y-4">
                    <Link 
                      to="/profile"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-3 p-2 rounded-xl bg-slate-100 dark:bg-white/5"
                    >
                      <img src={currentUser.avatar} alt={currentUser.name} className="w-10 h-10 rounded-full bg-white/10" />
                      <div className="overflow-hidden">
                        <p className="text-sm font-bold truncate dark:text-white">{currentUser.name}</p>
                        <p className="text-xs text-slate-400 truncate">{currentUser.email}</p>
                      </div>
                    </Link>
                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-rose-500/10 hover:bg-rose-500 text-rose-500 hover:text-white transition-all font-bold text-sm"
                    >
                      <FiLogOut className="w-4 h-4" /> Logout
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2">
                    <Link 
                      to="/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full py-3 rounded-xl border border-slate-200 dark:border-white/5 text-center text-slate-700 dark:text-slate-300 font-bold text-sm"
                    >
                      Log In
                    </Link>
                    <Link 
                      to="/signup"
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full py-3 rounded-xl bg-primary hover:bg-primary-hover text-white text-center font-bold text-sm"
                    >
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
