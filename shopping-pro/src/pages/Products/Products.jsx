import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebase';
import { products } from '../../data/products';
import ProductCard from '../../components/ProductCard/ProductCard';
import QuickViewModal from '../../components/ProductCard/QuickViewModal';
import { ProductGridSkeleton } from '../../components/Loader/SkeletonLoader';
import { FiSearch, FiSliders, FiGrid, FiList, FiChevronDown, FiX, FiCheck } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = ["All", "Electronics", "Fashion", "Furniture", "Shoes", "Beauty", "Accessories"];

// Extract unique brands dynamically
const UNIQUE_BRANDS = Array.from(new Set(products.map(p => p.brand))).filter(Boolean).sort();

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const initialSearch = searchParams.get('search') || '';
  const initialBrand = searchParams.get('brand') || '';
  const initialCollection = searchParams.get('collection') || '';
  const initialOffer = searchParams.get('offer') || '';

  // Firestore products state
  const [dbProducts, setDbProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'products'));
        if (querySnapshot.empty) {
          console.warn("Firestore 'products' collection is empty. Falling back to static products.");
          setDbProducts(products);
        } else {
          const productsList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
          setDbProducts(productsList);
        }
      } catch (error) {
        console.error("Error loading products in Products.jsx, falling back to static products:", error);
        setDbProducts(products);
      }
    };
    fetchProducts();
  }, []);

  // Core Filter States
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [priceRange, setPriceRange] = useState(500);
  const [minRating, setMinRating] = useState(0);
  
  // Brand list filters (supports multi-select)
  const [selectedBrands, setSelectedBrands] = useState(initialBrand ? [initialBrand] : []);
  
  // Collections & Offers States
  const [onlySpring, setOnlySpring] = useState(initialCollection === 'Spring');
  const [onlyDiscount, setOnlyDiscount] = useState(initialOffer === 'deals');
  const [onlyFreeShipping, setOnlyFreeShipping] = useState(false);

  // Sorting State
  const [sortBy, setSortBy] = useState('popular');

  // View States
  const [visibleCount, setVisibleCount] = useState(8);
  const [loadingMore, setLoadingMore] = useState(false);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const loaderRef = useRef(null);

  // Listen to search query parameter modifications (e.g. from homepage banner click)
  useEffect(() => {
    const cat = searchParams.get('category');
    const query = searchParams.get('search');
    const brand = searchParams.get('brand');
    const collection = searchParams.get('collection');
    const offer = searchParams.get('offer');

    if (cat) setSelectedCategory(cat);
    if (query !== null) setSearchQuery(query);
    if (brand) setSelectedBrands([brand]);
    if (collection === 'Spring') setOnlySpring(true);
    if (offer === 'deals') setOnlyDiscount(true);
  }, [searchParams]);

  // Main Filtering and Sorting algorithm
  useEffect(() => {
    let result = [...dbProducts];

    // 1. Text keyword search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        p => p.name.toLowerCase().includes(q) || 
             p.category.toLowerCase().includes(q) ||
             p.brand.toLowerCase().includes(q) ||
             p.description.toLowerCase().includes(q)
      );
    }

    // 2. Category match
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // 3. Brand match (multi-select)
    if (selectedBrands.length > 0) {
      result = result.filter(p => selectedBrands.includes(p.brand));
    }

    // 4. Spring Collection toggle
    if (onlySpring) {
      result = result.filter(p => p.isSpringCollection === true);
    }

    // 5. Offers & Deals toggle (discount > 0)
    if (onlyDiscount) {
      result = result.filter(p => p.discount > 0);
    }

    // 6. Free Shipping toggle (explicit in offers list or price >= 150)
    if (onlyFreeShipping) {
      result = result.filter(p => 
        p.offers?.includes("Free Shipping") || 
        (p.price * (1 - (p.discount || 0) / 100)) >= 150
      );
    }

    // 7. Price slider threshold check
    result = result.filter(p => {
      const salePrice = p.price * (1 - (p.discount || 0) / 100);
      return salePrice <= priceRange;
    });

    // 8. Rating check
    if (minRating > 0) {
      result = result.filter(p => p.rating >= minRating);
    }

    // 9. Sorting checks
    if (sortBy === 'low-to-high') {
      result.sort((a, b) => {
        const pA = a.price * (1 - (a.discount || 0) / 100);
        const pB = b.price * (1 - (b.discount || 0) / 100);
        return pA - pB;
      });
    } else if (sortBy === 'high-to-low') {
      result.sort((a, b) => {
        const pA = a.price * (1 - (a.discount || 0) / 100);
        const pB = b.price * (1 - (b.discount || 0) / 100);
        return pB - pA;
      });
    } else if (sortBy === 'popular') {
      result.sort((a, b) => b.rating - a.rating);
    }

    setFilteredProducts(result);
    setVisibleCount(8); // Reset visible count on filter change
  }, [searchQuery, selectedCategory, selectedBrands, onlySpring, onlyDiscount, onlyFreeShipping, priceRange, minRating, sortBy, dbProducts]);

  // Infinite Scroll Trigger
  const handleObserver = useCallback((entries) => {
    const target = entries[0];
    if (target.isIntersecting && filteredProducts.length > visibleCount) {
      setLoadingMore(true);
      setTimeout(() => {
        setVisibleCount(prev => prev + 4);
        setLoadingMore(false);
      }, 800);
    }
  }, [filteredProducts.length, visibleCount]);

  useEffect(() => {
    const option = { root: null, rootMargin: "20px", threshold: 0.1 };
    const observer = new IntersectionObserver(handleObserver, option);
    if (loaderRef.current) observer.observe(loaderRef.current);
    
    return () => {
      if (loaderRef.current) observer.disconnect();
    };
  }, [handleObserver, visibleCount]);

  // Brand Toggle Multi-select
  const handleBrandToggle = (brandName) => {
    setSelectedBrands(prev => 
      prev.includes(brandName) 
        ? prev.filter(b => b !== brandName) 
        : [...prev, brandName]
    );
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedBrands([]);
    setOnlySpring(false);
    setOnlyDiscount(false);
    setOnlyFreeShipping(false);
    setPriceRange(500);
    setMinRating(0);
    setSortBy('popular');
    setSearchParams({});
  };

  return (
    <div className="bg-mesh min-h-screen text-slate-800 dark:text-white transition-colors duration-300">
      
      {/* Catalog Title */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6 border-b border-slate-200/5 dark:border-white/5">
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-slate-800 dark:text-white mb-2">
          Shop Sphere Catalog
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Showing {filteredProducts.length} items matching your filters.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row gap-8">
        
        {/* ================= DESKTOP SIDEBAR FILTERS ================= */}
        <aside className="hidden lg:block w-64 flex-shrink-0 space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-6">
            
            {/* Header controls */}
            <div className="flex items-center justify-between">
              <span className="font-display font-bold text-lg flex items-center gap-2">
                <FiSliders className="w-4 h-4 text-primary dark:text-accent" /> Filters
              </span>
              <button 
                onClick={handleResetFilters}
                className="text-xs font-semibold text-primary dark:text-accent hover:underline"
              >
                Clear All
              </button>
            </div>

            {/* 1. Collections & Seasonal */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Collections</label>
              <div className="flex flex-col gap-2 pt-1">
                <label className="flex items-center gap-2.5 text-sm text-slate-650 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={onlySpring}
                    onChange={(e) => setOnlySpring(e.target.checked)}
                    className="rounded text-primary focus:ring-primary w-4 h-4 cursor-pointer"
                  />
                  Spring Collection 🌸
                </label>
              </div>
            </div>

            {/* 2. Offers & Deals */}
            <div className="space-y-3 border-t border-slate-200/5 dark:border-white/5 pt-4">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Deals & Offers</label>
              <div className="flex flex-col gap-2.5 pt-1 text-sm text-slate-650 dark:text-slate-300">
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={onlyDiscount}
                    onChange={(e) => setOnlyDiscount(e.target.checked)}
                    className="rounded text-primary focus:ring-primary w-4 h-4 cursor-pointer"
                  />
                  On Sale / Discounted
                </label>
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={onlyFreeShipping}
                    onChange={(e) => setOnlyFreeShipping(e.target.checked)}
                    className="rounded text-primary focus:ring-primary w-4 h-4 cursor-pointer"
                  />
                  Free Shipping Eligible
                </label>
              </div>
            </div>

            {/* 3. Category selector */}
            <div className="space-y-2 border-t border-slate-200/5 dark:border-white/5 pt-4">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Category</label>
              <div className="flex flex-col gap-1.5 pt-1">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-left text-sm py-1.5 px-3 rounded-lg transition-colors font-medium ${
                      selectedCategory === cat
                        ? 'bg-primary/10 text-primary dark:bg-accent/10 dark:text-accent font-bold'
                        : 'text-slate-650 hover:text-slate-900 dark:text-slate-350 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-white/5'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Brand selector (workable checkboxes) */}
            <div className="space-y-2 border-t border-slate-200/5 dark:border-white/5 pt-4">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Brand</label>
              <div className="flex flex-col gap-2 pt-2 max-h-48 overflow-y-auto pr-1">
                {UNIQUE_BRANDS.map((brandName) => (
                  <label 
                    key={brandName} 
                    className="flex items-center gap-2.5 text-sm text-slate-650 dark:text-slate-300 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brandName)}
                      onChange={() => handleBrandToggle(brandName)}
                      className="rounded text-primary focus:ring-primary w-4 h-4 cursor-pointer"
                    />
                    {brandName}
                  </label>
                ))}
              </div>
            </div>

            {/* 5. Price slider */}
            <div className="space-y-2 border-t border-slate-200/5 dark:border-white/5 pt-4">
              <div className="flex justify-between items-baseline">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Max Price</label>
                <span className="font-display text-sm font-extrabold text-slate-850 dark:text-white">${priceRange}</span>
              </div>
              <input
                type="range"
                min="10"
                max="500"
                step="10"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full h-1 bg-slate-200 dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary dark:accent-accent"
              />
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>$10</span>
                <span>$500</span>
              </div>
            </div>

            {/* 6. Ratings dropdown */}
            <div className="space-y-2 border-t border-slate-200/5 dark:border-white/5 pt-4">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">Minimum Rating</label>
              <select
                value={minRating}
                onChange={(e) => setMinRating(Number(e.target.value))}
                className="w-full bg-slate-900/10 border border-slate-200 dark:border-white/5 px-3 py-2 rounded-xl text-sm focus:outline-none focus:border-primary dark:focus:border-accent text-slate-700 dark:text-slate-200"
              >
                <option value="0">All Ratings</option>
                <option value="4.7">★ 4.7 & Above</option>
                <option value="4.5">★ 4.5 & Above</option>
                <option value="4.0">★ 4.0 & Above</option>
              </select>
            </div>

          </div>
        </aside>

        {/* ================= PRODUCTS VIEW SECTION ================= */}
        <main className="flex-1 space-y-6">
          
          {/* Controls Bar */}
          <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between glass-card p-4 rounded-2xl border border-white/5">
            {/* Search Input bar */}
            <div className="relative flex-1">
              <FiSearch className="absolute left-3.5 top-3.5 text-slate-400 w-4.5 h-4.5" />
              <input
                type="text"
                placeholder="Search matching catalog..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900/10 border border-slate-200 dark:border-white/5 pl-10 pr-4 py-2.5 rounded-xl text-sm text-slate-800 dark:text-white focus:outline-none focus:border-primary dark:focus:border-accent placeholder-slate-400"
              />
            </div>

            <div className="flex items-center gap-3">
              {/* Mobile Filter toggle button */}
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden p-3 rounded-xl border border-slate-200 dark:border-white/5 hover:bg-slate-200/50 dark:hover:bg-white/5 flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-350"
              >
                <FiSliders className="w-4 h-4" /> Filters
              </button>

              {/* Sort selector */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-slate-900/10 border border-slate-200 dark:border-white/5 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:border-primary dark:focus:border-accent text-slate-700 dark:text-slate-200 font-semibold cursor-pointer appearance-none pr-8"
                >
                  <option value="popular">Sort: Popular</option>
                  <option value="low-to-high">Price: Low to High</option>
                  <option value="high-to-low">Price: High to Low</option>
                </select>
                <FiChevronDown className="absolute right-3 top-4 text-slate-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Grid Layout Cards */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-4 gap-6">
              {filteredProducts.slice(0, visibleCount).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={(p) => setSelectedProduct(p)}
                />
              ))}
            </div>
          ) : (
            <div className="glass-card rounded-3xl p-12 text-center border border-white/5 max-w-md mx-auto space-y-4">
              <div className="text-4xl text-slate-500">🔍</div>
              <h3 className="font-display font-bold text-xl dark:text-white">No products found</h3>
              <p className="text-sm text-slate-500">
                Try widening your price range, updating keywords, or resetting filters.
              </p>
              <button
                onClick={handleResetFilters}
                className="bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-xl font-semibold text-sm shadow-md"
              >
                Reset All Filters
              </button>
            </div>
          )}

          {/* Infinite Scroll / Loading Trigger */}
          {filteredProducts.length > visibleCount && (
            <div ref={loaderRef} className="pt-10 pb-6 flex justify-center">
              {loadingMore ? (
                <div className="w-full">
                  <ProductGridSkeleton count={4} />
                </div>
              ) : (
                <button
                  onClick={() => setVisibleCount(prev => prev + 4)}
                  className="px-6 py-3 rounded-xl bg-slate-900/30 hover:bg-slate-200/50 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-200/5 dark:border-white/5 text-sm font-bold tracking-wide transition-all"
                >
                  Load More Products
                </button>
              )}
            </div>
          )}

        </main>
      </div>

      {/* ================= MOBILE FILTERS DRAWER ================= */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 h-full w-80 bg-white dark:bg-[#080c25] border-r border-slate-200 dark:border-white/5 z-[999] p-6 overflow-y-auto lg:hidden"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="font-display font-bold text-lg flex items-center gap-2">
                  <FiSliders className="w-4 h-4 text-primary dark:text-accent" /> Filters
                </span>
                <button 
                  onClick={() => setMobileFiltersOpen(false)}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-white/5 rounded-lg text-slate-500"
                >
                  <FiX className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6">
                {/* 1. Collections */}
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Collections</label>
                  <div className="flex flex-col gap-2 pt-1 text-sm text-slate-650 dark:text-slate-350">
                    <label className="flex items-center gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={onlySpring}
                        onChange={(e) => {
                          setOnlySpring(e.target.checked);
                          setMobileFiltersOpen(false);
                        }}
                        className="rounded text-primary w-4 h-4"
                      />
                      Spring Collection 🌸
                    </label>
                  </div>
                </div>

                {/* 2. Offers & Deals */}
                <div className="space-y-2 border-t border-slate-200/5 dark:border-white/5 pt-4">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Deals & Offers</label>
                  <div className="flex flex-col gap-2.5 pt-1 text-sm text-slate-650 dark:text-slate-300">
                    <label className="flex items-center gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={onlyDiscount}
                        onChange={(e) => setOnlyDiscount(e.target.checked)}
                        className="rounded text-primary w-4 h-4"
                      />
                      On Sale / Discounted
                    </label>
                    <label className="flex items-center gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={onlyFreeShipping}
                        onChange={(e) => setOnlyFreeShipping(e.target.checked)}
                        className="rounded text-primary w-4 h-4"
                      />
                      Free Shipping Eligible
                    </label>
                  </div>
                </div>

                {/* 3. Category */}
                <div className="space-y-2 border-t border-slate-200/5 dark:border-white/5 pt-4">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Category</label>
                  <div className="flex flex-col gap-1.5 pt-1">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => {
                          setSelectedCategory(cat);
                          setMobileFiltersOpen(false);
                        }}
                        className={`text-left text-sm py-1.5 px-3 rounded-lg transition-colors font-medium ${
                          selectedCategory === cat
                            ? 'bg-primary/10 text-primary dark:bg-accent/10 dark:text-accent font-bold'
                            : 'text-slate-650 hover:text-slate-900 dark:text-slate-350 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-white/5'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 4. Brand selector */}
                <div className="space-y-2 border-t border-slate-200/5 dark:border-white/5 pt-4">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Brand</label>
                  <div className="flex flex-col gap-2 pt-2 max-h-48 overflow-y-auto pr-1">
                    {UNIQUE_BRANDS.map((brandName) => (
                      <label 
                        key={brandName} 
                        className="flex items-center gap-2.5 text-sm text-slate-650 dark:text-slate-300 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={selectedBrands.includes(brandName)}
                          onChange={() => handleBrandToggle(brandName)}
                          className="rounded text-primary w-4 h-4 cursor-pointer"
                        />
                        {brandName}
                      </label>
                    ))}
                  </div>
                </div>

                {/* 5. Price Range */}
                <div className="space-y-2 border-t border-slate-200/5 dark:border-white/5 pt-4">
                  <div className="flex justify-between items-baseline">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Max Price</label>
                    <span className="font-display text-sm font-extrabold text-slate-850 dark:text-white">${priceRange}</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="500"
                    step="10"
                    value={priceRange}
                    onChange={(e) => setPriceRange(Number(e.target.value))}
                    className="w-full h-1 bg-slate-200 dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary dark:accent-accent"
                  />
                </div>

                {/* Clear all */}
                <button
                  onClick={() => {
                    handleResetFilters();
                    setMobileFiltersOpen(false);
                  }}
                  className="w-full py-3 rounded-xl bg-slate-100 dark:bg-white/5 text-center text-xs font-bold uppercase border border-slate-200/5 dark:border-white/5 text-slate-700 dark:text-slate-350 hover:bg-slate-200/50"
                >
                  Clear All Filters
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Quick View Portal Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <QuickViewModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
          />
        )}
      </AnimatePresence>

    </div>
  );
};

export default Products;
