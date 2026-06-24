import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiX, FiShoppingCart, FiStar, FiHeart, FiMinus, FiPlus } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';

const QuickViewModal = ({ product, onClose }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();

  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0]?.name || '');
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || '');

  if (!product) return null;

  const isFavorited = isInWishlist(product.id);
  const discountMultiplier = 1 - (product.discount || 0) / 100;
  const salePrice = (product.price * discountMultiplier).toFixed(2);

  const incrementQty = () => setQuantity(prev => prev + 1);
  const decrementQty = () => setQuantity(prev => Math.max(1, prev - 1));

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor, selectedSize);
    showToast(`Added ${quantity}x ${product.name} (${selectedColor}, ${selectedSize}) to cart!`, 'success');
    onClose();
  };

  const handleWishlistToggle = () => {
    toggleWishlist(product);
    showToast(
      isFavorited 
        ? `Removed ${product.name} from wishlist.` 
        : `Added ${product.name} to wishlist!`, 
      'info'
    );
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Dark Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm"
      />

      {/* Modal Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
        className="relative w-full max-w-4xl rounded-3xl glass-modal shadow-2xl overflow-hidden z-10 border border-slate-200/10 dark:border-white/10 text-slate-800 dark:text-white max-h-[90vh] overflow-y-auto"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2.5 rounded-xl hover:bg-slate-200/50 dark:hover:bg-white/5 transition-colors z-20 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
        >
          <FiX className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 sm:p-8">
          
          {/* Left Side: Product Image Display */}
          <div className="flex items-center justify-center rounded-2xl bg-slate-900/5 dark:bg-white/5 overflow-hidden aspect-square">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Side: Options & Actions */}
          <div className="flex flex-col justify-between">
            <div>
              {/* Category Tag */}
              <span className="text-xs uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider">
                {product.category}
              </span>
              
              {/* Product Title */}
              <h2 className="font-display font-bold text-xl sm:text-2xl mt-1 tracking-tight text-slate-800 dark:text-slate-100">
                {product.name}
              </h2>

              {/* Rating stars & counts */}
              <div className="flex items-center gap-1 mt-2 mb-4">
                <div className="flex items-center text-amber-400">
                  <FiStar className="w-4 h-4 fill-current" />
                </div>
                <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{product.rating}</span>
                <span className="text-xs text-slate-400">({product.reviews.length} reviews)</span>
              </div>

              {/* Price Tag */}
              <div className="flex items-baseline gap-3 mb-4">
                <span className="font-display font-extrabold text-2xl text-slate-800 dark:text-white">
                  ${salePrice}
                </span>
                {product.discount > 0 && (
                  <>
                    <span className="text-sm line-through text-slate-400 dark:text-slate-500">
                      ${product.price}
                    </span>
                    <span className="bg-rose-500/10 text-rose-500 text-xs font-bold px-2 py-0.5 rounded-md">
                      Save {product.discount}%
                    </span>
                  </>
                )}
              </div>

              {/* Description */}
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                {product.description}
              </p>

              {/* Available Colors Option */}
              {product.colors && product.colors.length > 0 && (
                <div className="mb-4">
                  <span className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 block mb-2">
                    Color: <span className="text-slate-800 dark:text-slate-100 normal-case">{selectedColor}</span>
                  </span>
                  <div className="flex gap-2">
                    {product.colors.map((c) => (
                      <button
                        key={c.name}
                        onClick={() => setSelectedColor(c.name)}
                        className={`w-7 h-7 rounded-full border-2 transition-all hover:scale-110 ${
                          selectedColor === c.name 
                            ? 'border-primary dark:border-accent scale-105' 
                            : 'border-transparent'
                        }`}
                        style={{ backgroundColor: c.hex }}
                        title={c.name}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Available Sizes Option */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="mb-6">
                  <span className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 block mb-2">
                    Size: <span className="text-slate-800 dark:text-slate-100 normal-case">{selectedSize}</span>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSelectedSize(s)}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-bold transition-all ${
                          selectedSize === s 
                            ? 'border-primary dark:border-accent bg-primary/10 dark:bg-accent/10 text-primary dark:text-accent font-extrabold' 
                            : 'border-slate-200 dark:border-white/5 hover:border-slate-400 dark:hover:border-slate-500 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Section: Quantity Counter & Buy Actions */}
            <div className="border-t border-slate-200/5 dark:border-white/5 pt-4">
              <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                {/* Quantity adjustments */}
                <div className="flex items-center justify-between border border-slate-200 dark:border-white/5 rounded-xl px-2 py-1 bg-slate-900/5 dark:bg-white/5">
                  <button
                    onClick={decrementQty}
                    className="p-2 hover:text-primary dark:hover:text-accent transition-colors"
                  >
                    <FiMinus className="w-4 h-4" />
                  </button>
                  <span className="px-4 font-bold text-sm">{quantity}</span>
                  <button
                    onClick={incrementQty}
                    className="p-2 hover:text-primary dark:hover:text-accent transition-colors"
                  >
                    <FiPlus className="w-4 h-4" />
                  </button>
                </div>

                {/* Add to Cart CTA */}
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-primary hover:bg-primary-hover text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-primary/20 transition-all hover:scale-102"
                >
                  <FiShoppingCart className="w-5 h-5" /> Add to Cart
                </button>

                {/* Direct Wishlist heart */}
                <button
                  onClick={handleWishlistToggle}
                  className={`p-3.5 rounded-xl border flex items-center justify-center transition-all ${
                    isFavorited 
                      ? 'border-rose-500/20 bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white' 
                      : 'border-slate-200 dark:border-white/5 hover:bg-slate-100 dark:hover:bg-white/5 text-slate-400 dark:text-slate-500'
                  }`}
                  title={isFavorited ? "Remove from Wishlist" : "Add to Wishlist"}
                >
                  <FiHeart className="w-5 h-5 fill-current" />
                </button>
              </div>

              {/* View Full Details Button */}
              <div className="text-center mt-5">
                <Link
                  to={`/product/${product.id}`}
                  onClick={onClose}
                  className="text-xs font-semibold text-primary dark:text-accent hover:underline hover:text-glow-accent"
                >
                  View full details, reviews & technical specifications →
                </Link>
              </div>
            </div>

          </div>

        </div>

      </motion.div>
    </div>
  );
};

export default QuickViewModal;
