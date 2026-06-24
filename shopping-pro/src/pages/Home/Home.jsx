import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebase';
import ProductCard from '../../components/ProductCard/ProductCard';
import QuickViewModal from '../../components/ProductCard/QuickViewModal';
import { products as staticProducts } from '../../data/products';
import { useToast } from '../../context/ToastContext';
import { 
  FiSmartphone, FiShoppingBag, FiLayers, 
  FiTag, FiCompass, FiEye, FiCopy, FiCheckCircle, FiStar 
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

// Category mapping metadata
const categoryIcons = {
  Electronics: <FiSmartphone className="w-6 h-6" />,
  Fashion: <FiShoppingBag className="w-6 h-6" />,
  Furniture: <FiLayers className="w-6 h-6" />,
  Shoes: <FiCompass className="w-6 h-6" />,
  Beauty: <FiTag className="w-6 h-6" />,
  Accessories: <FiCompass className="w-6 h-6" />
};

const categoryImages = {
  Electronics: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&auto=format&fit=crop&q=60",
  Fashion: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=60",
  Furniture: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&auto=format&fit=crop&q=60",
  Shoes: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&auto=format&fit=crop&q=60",
  Beauty: "https://images.unsplash.com/photo-1608248597481-496100c80836?w=400&auto=format&fit=crop&q=60",
  Accessories: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&auto=format&fit=crop&q=60"
};

// Brand partner logs list
const BRAND_PARTNERS = [
  { name: "AeroSound", desc: "Acoustics" },
  { name: "Spherical", desc: "Wearables" },
  { name: "Horizon", desc: "Keyboards" },
  { name: "NomadStyle", desc: "Apparel" },
  { name: "BreezeApparel", desc: "Spring Wear" },
  { name: "ScandiHome", desc: "Furniture" },
  { name: "ApexFootwear", desc: "Shoes" },
  { name: "FloraBeauty", desc: "Cosmetics" },
  { name: "VachettaLux", desc: "Leather Accessories" }
];

const Home = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null); // For Quick View Modal
  const [recentProducts, setRecentProducts] = useState([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      let productsList = [];
      try {
        const querySnapshot = await getDocs(collection(db, 'products'));
        if (querySnapshot.empty) {
          console.warn("Firestore 'products' collection is empty. Falling back to static products in Home.jsx.");
          productsList = staticProducts;
        } else {
          productsList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        }
      } catch (error) {
        console.error("Error loading products from Firestore in Home.jsx, falling back to static products:", error);
        productsList = staticProducts;
      }

      // Get featured/trending products
      const featured = productsList.filter(p => p.isFeatured).slice(0, 8);
      setTrendingProducts(featured);

      // Fetch recently viewed items from local storage
      const recentIds = localStorage.getItem('shopsphere_recent_views');
      if (recentIds) {
        const parsedIds = JSON.parse(recentIds);
        const items = productsList.filter(p => parsedIds.includes(p.id));
        setRecentProducts(items);
      }
    };

    fetchProducts();
  }, []);

  const handleCopyCoupon = () => {
    navigator.clipboard.writeText('SPHERE20');
    setCopied(true);
    showToast('Coupon code "SPHERE20" copied to clipboard!', 'success');
    setTimeout(() => setCopied(false), 3000);
  };

  const handleCategoryClick = (catName) => {
    navigate(`/products?category=${encodeURIComponent(catName)}`);
  };

  const handleBrandClick = (brandName) => {
    navigate(`/products?brand=${encodeURIComponent(brandName)}`);
    showToast(`Filtering catalogue by brand: ${brandName}`, 'info');
  };

  return (
    <div className="bg-mesh pb-20 text-slate-800 dark:text-white transition-colors duration-300">
      
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden min-h-[75vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 text-center pt-8">
        <div className="absolute inset-0 bg-radial-gradient from-primary/10 via-transparent to-transparent pointer-events-none" />
        
        <div className="max-w-4xl mx-auto space-y-6 z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="bg-primary/15 text-primary dark:bg-accent/15 dark:text-accent font-display font-extrabold text-xs uppercase tracking-widest px-4 py-2 rounded-full border border-primary/20 dark:border-accent/20">
              Introducing ShopSphere E-Commerce
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl tracking-tight leading-[1.1] text-slate-800 dark:text-white"
          >
            Discover Premium <br />
            <span className="bg-gradient-to-r from-primary via-purple-500 to-accent bg-clip-text text-transparent text-glow-accent">
              Shopping Experience
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base sm:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed"
          >
            Explore high-fidelity electronics, designer fashion, luxury furniture, organic cosmetics, and custom travel accessories built for the modern voyager.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Link
              to="/products"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold tracking-wide shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
            >
              Shop Now
            </Link>
            <Link
              to="/products?offer=deals"
              className="w-full sm:w-auto px-8 py-4 rounded-xl border border-slate-200 dark:border-white/10 hover:bg-slate-200/50 dark:hover:bg-white/5 font-bold tracking-wide transition-all active:scale-95 text-slate-700 dark:text-slate-200 flex items-center justify-center"
            >
              Explore Deals
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. Copyable Coupon Promotion Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden glass-card p-6 sm:p-10 border border-primary/25 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
          <div className="space-y-2 text-center md:text-left">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-accent bg-accent/15 px-3 py-1 rounded-md border border-accent/10">
              Limited Time Launch Offer
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-800 dark:text-white tracking-tight">
              Get an Extra <span className="text-primary dark:text-accent font-extrabold text-glow-accent">20% Off</span> Storewide
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Use code at checkout. Valid on all orders above $50. Free shipping included!
            </p>
          </div>
          
          <button
            onClick={handleCopyCoupon}
            className="flex items-center gap-3 bg-[#0c102b] hover:bg-slate-800/80 dark:bg-white/10 dark:hover:bg-white/15 px-6 py-4 rounded-2xl border border-white/5 font-mono font-bold tracking-wider hover:scale-105 active:scale-98 transition-all group"
          >
            <span className="text-white">SPHERE20</span>
            <div className="h-5 w-px bg-white/10" />
            {copied ? (
              <FiCheckCircle className="text-emerald-400 w-4 h-4 animate-bounce" />
            ) : (
              <FiCopy className="text-slate-400 group-hover:text-white w-4 h-4" />
            )}
          </button>
        </motion.div>
      </section>

      {/* 3. SPRING COLLECTION HERO CARD BANNER (🌸 NEW FEATURE 🌸) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden glass-card border border-accent/20 overflow-hidden shadow-xl"
        >
          <div className="absolute inset-0 bg-cover bg-center brightness-[0.35]" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1200&auto=format&fit=crop&q=80")' }} />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/60 to-transparent" />
          
          <div className="relative z-10 max-w-xl p-8 sm:p-14 space-y-6 text-white">
            <span className="bg-accent text-slate-900 font-display font-extrabold text-[10px] sm:text-xs px-3 py-1.5 rounded-lg uppercase tracking-wider block w-fit">
              Spring collection 2026 🌸
            </span>
            <div className="space-y-3">
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight leading-none">
                Embrace Pastel <br />Tones & Light Fibers
              </h2>
              <p className="text-sm text-slate-350 max-w-sm leading-relaxed">
                Discover 20+ specialized Spring apparel, lightweight mechanics, fresh cosmetics, and woven outdoor furniture items curated to welcome the solar turn.
              </p>
            </div>
            <Link
              to="/products?collection=Spring"
              className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-slate-900 font-bold px-6 py-3.5 rounded-xl hover:scale-105 active:scale-95 transition-all text-sm shadow-md"
            >
              Shop Spring Items
            </Link>
          </div>
        </motion.div>
      </section>

      {/* 4. Featured Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="flex flex-col sm:flex-row justify-between items-baseline mb-8 gap-2">
          <div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-slate-800 dark:text-white">
              Featured Categories
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Shop curated ranges matching your aesthetic.</p>
          </div>
          <Link to="/products" className="text-sm font-semibold text-primary dark:text-accent hover:underline">
            View all categories →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {Object.keys(categoryIcons).map((catName) => (
            <motion.button
              key={catName}
              whileHover={{ y: -6, scale: 1.02 }}
              onClick={() => handleCategoryClick(catName)}
              className="group relative h-44 rounded-2xl overflow-hidden glass-card flex flex-col justify-end p-4 border border-white/5 text-left text-white"
            >
              {/* background photo */}
              <div className="absolute inset-0 z-0">
                <img 
                  src={categoryImages[catName]} 
                  alt={catName} 
                  className="w-full h-full object-cover brightness-[0.4] group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
              </div>

              <div className="relative z-10 space-y-2">
                <div className="p-2 w-fit rounded-xl bg-white/10 backdrop-blur-md border border-white/10 group-hover:bg-primary group-hover:border-primary transition-colors">
                  {categoryIcons[catName]}
                </div>
                <span className="font-display font-bold text-base tracking-tight block">
                  {catName}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* 5. BRAND PARTNERS GRID (🏷️ NEW WORKABLE BRAND FEATURE 🏷️) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="mb-8">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-slate-800 dark:text-white">
            Curated Brand Partners
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Click a brand partner to filter and explore their boutique product range.</p>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-4">
          {BRAND_PARTNERS.map((brand) => (
            <motion.button
              key={brand.name}
              whileHover={{ scale: 1.05, y: -4 }}
              onClick={() => handleBrandClick(brand.name)}
              className="glass-card rounded-2xl p-4 border border-white/5 flex flex-col items-center justify-center text-center hover:border-primary/30 transition-all cursor-pointer h-24"
            >
              <span className="font-display font-bold text-sm text-slate-800 dark:text-slate-200 block truncate w-full">
                {brand.name}
              </span>
              <span className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase block mt-1">
                {brand.desc}
              </span>
            </motion.button>
          ))}
        </div>
      </section>

      {/* 6. Trending Products Section */}
      <section id="trending" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="flex flex-col sm:flex-row justify-between items-baseline mb-8 gap-2">
          <div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-slate-800 dark:text-white">
              Trending Products
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Discover hot items loved by the ShopSphere community.</p>
          </div>
          <Link to="/products" className="text-sm font-semibold text-primary dark:text-accent hover:underline">
            View full catalogue →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={(p) => setSelectedProduct(p)}
            />
          ))}
        </div>
      </section>

      {/* 7. Recently Viewed Section */}
      {recentProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
          <div className="mb-8">
            <h2 className="font-display font-extrabold text-2xl tracking-tight text-slate-800 dark:text-white">
              Recently Viewed
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Pick up right where you left off.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recentProducts.slice(0, 4).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={(p) => setSelectedProduct(p)}
              />
            ))}
          </div>
        </section>
      )}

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

export default Home;
