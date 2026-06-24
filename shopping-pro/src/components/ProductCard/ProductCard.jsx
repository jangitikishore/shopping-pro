import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useCompare } from '../../context/CompareContext';
import { useToast } from '../../context/ToastContext';
import { FiHeart, FiShoppingCart, FiEye, FiRefreshCw, FiStar } from 'react-icons/fi';
import { motion } from 'framer-motion';

const ProductCard = ({ product, onQuickView }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();
  const { showToast } = useToast();

  const isFavorited = isInWishlist(product.id);
  const isCompared = isInCompare(product.id);

  // Calculate discount price
  const discountMultiplier = 1 - (product.discount || 0) / 100;
  const salePrice = (product.price * discountMultiplier).toFixed(2);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    showToast(`Added ${product.name} to cart!`, 'success');
  };

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    showToast(
      isFavorited 
        ? `Removed ${product.name} from wishlist.` 
        : `Added ${product.name} to wishlist!`, 
      'info'
    );
  };

  const handleCompareToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isCompared) {
      removeFromCompare(product.id);
      showToast(`Removed ${product.name} from comparison list.`, 'info');
    } else {
      const result = addToCompare(product);
      showToast(result.message, result.success ? 'success' : 'warning');
    }
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4 }}
      className="group relative glass-card rounded-2xl p-4 flex flex-col justify-between overflow-hidden hover:shadow-[0_0_30px_rgba(109,94,248,0.15)] dark:hover:border-primary/20 border transition-all duration-300 h-full"
    >
      
      {/* Badges & Actions Overlay */}
      <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-slate-900/5 dark:bg-white/5 flex items-center justify-center">
        {/* Discount Badge */}
        {product.discount > 0 && (
          <span className="absolute top-2 left-2 z-10 bg-rose-500 text-white font-display font-extrabold text-[10px] sm:text-xs px-2.5 py-1 rounded-lg uppercase tracking-wider">
            -{product.discount}%
          </span>
        )}

        {/* New Arrival Badge */}
        {product.isNew && (
          <span className="absolute top-2 right-2 z-10 bg-accent text-slate-900 font-display font-extrabold text-[10px] sm:text-xs px-2.5 py-1 rounded-lg uppercase tracking-wider">
            New
          </span>
        )}

        {/* Product Image with Zoom */}
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          loading="lazy"
        />

        {/* Hover Action Bar */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
          {/* Quick View Button */}
          <button
            onClick={handleQuickView}
            className="p-3 bg-white hover:bg-accent text-slate-900 rounded-xl shadow-md hover:scale-110 active:scale-95 transition-all duration-200"
            title="Quick View"
          >
            <FiEye className="w-5 h-5" />
          </button>
          
          {/* Wishlist Button */}
          <button
            onClick={handleWishlistToggle}
            className={`p-3 rounded-xl shadow-md hover:scale-110 active:scale-95 transition-all duration-200 ${
              isFavorited 
                ? 'bg-rose-500 text-white hover:bg-rose-600' 
                : 'bg-white hover:bg-rose-500 text-slate-900 hover:text-white'
            }`}
            title={isFavorited ? "Remove from Wishlist" : "Add to Wishlist"}
          >
            <FiHeart className="w-5 h-5" />
          </button>

          {/* Compare Button */}
          <button
            onClick={handleCompareToggle}
            className={`p-3 rounded-xl shadow-md hover:scale-110 active:scale-95 transition-all duration-200 ${
              isCompared 
                ? 'bg-primary text-white hover:bg-primary-hover' 
                : 'bg-white hover:bg-primary text-slate-900 hover:text-white'
            }`}
            title={isCompared ? "Remove from Compare" : "Compare Product"}
          >
            <FiRefreshCw className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Info Details Section */}
      <div className="mt-4 flex-1 flex flex-col justify-between">
        
        <div>
          {/* Category Tag */}
          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500 block mb-1">
            {product.category}
          </span>

          {/* Title */}
          <Link to={`/product/${product.id}`} className="hover:text-primary dark:hover:text-accent transition-colors">
            <h3 className="font-display font-bold text-slate-800 dark:text-slate-100 text-sm sm:text-base tracking-tight leading-snug line-clamp-2">
              {product.name}
            </h3>
          </Link>

          {/* Ratings Star row */}
          <div className="flex items-center gap-1 mt-1.5 mb-3">
            <div className="flex items-center text-amber-400">
              <FiStar className="w-3.5 h-3.5 fill-current" />
            </div>
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{product.rating}</span>
            <span className="text-[10px] text-slate-400">({product.reviews.length})</span>
          </div>
        </div>

        {/* Pricing & Add To Cart Button */}
        <div className="flex items-center justify-between mt-auto pt-2 border-t border-slate-200/5 dark:border-white/5">
          <div className="flex flex-col">
            {product.discount > 0 && (
              <span className="text-xs line-through text-slate-400 dark:text-slate-500">
                ${product.price}
              </span>
            )}
            <span className="font-display font-extrabold text-base sm:text-lg text-slate-800 dark:text-white">
              ${salePrice}
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            className="flex items-center justify-center p-2.5 rounded-xl bg-primary/10 hover:bg-primary text-primary hover:text-white dark:bg-accent/10 dark:hover:bg-accent dark:text-accent dark:hover:text-slate-900 transition-all duration-200 hover:shadow-lg"
            title="Add To Cart"
          >
            <FiShoppingCart className="w-5 h-5" />
          </button>
        </div>

      </div>

    </motion.div>
  );
};

export default ProductCard;
