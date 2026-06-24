import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { 
  FiTrash2, FiPlus, FiMinus, FiShoppingBag, 
  FiChevronLeft, FiGift, FiX, FiArrowRight 
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const Cart = () => {
  const { 
    cartItems, 
    appliedCoupon, 
    removeFromCart, 
    updateQuantity, 
    applyCoupon, 
    removeCoupon, 
    subtotal, 
    discountAmount, 
    shipping, 
    tax, 
    total 
  } = useCart();

  const { showToast } = useToast();
  const navigate = useNavigate();
  const [couponInput, setCouponInput] = useState('');

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;

    const res = applyCoupon(couponInput);
    if (res.success) {
      showToast(res.message, 'success');
      setCouponInput('');
    } else {
      showToast(res.message, 'error');
    }
  };

  const handleCheckoutClick = () => {
    navigate('/checkout');
  };

  // If cart is empty, show modern illustrations and actions
  if (cartItems.length === 0) {
    return (
      <div className="bg-mesh min-h-[80vh] flex flex-col items-center justify-center p-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="max-w-md glass-card rounded-3xl p-8 sm:p-12 border border-white/5 space-y-6 shadow-2xl"
        >
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary dark:text-accent mx-auto">
            <FiShoppingBag className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h2 className="font-display font-extrabold text-2xl dark:text-white">Your Cart is Empty</h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              Looks like you haven't added anything to your cart yet. Browse our premium catalogue to find what you love!
            </p>
          </div>
          <Link
            to="/products"
            className="w-full inline-block py-3.5 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold text-sm tracking-wide shadow-lg shadow-primary/20 hover:scale-102 transition-transform"
          >
            Start Shopping
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-mesh min-h-screen text-slate-800 dark:text-white pb-20 pt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-slate-800 dark:text-white mb-8">
          Shopping Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* ================= LEFT COLUMN: CART ITEMS LIST ================= */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {cartItems.map((item) => {
                const discountedPrice = item.price * (1 - (item.discount || 0) / 100);
                const itemTotal = (discountedPrice * item.quantity).toFixed(2);
                
                return (
                  <motion.div
                    key={`${item.id}-${item.selectedColor}-${item.selectedSize}`}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, x: -30, transition: { duration: 0.2 } }}
                    layout
                    className="glass-card rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 border border-white/5 shadow-md"
                  >
                    {/* Item Image */}
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-slate-900/5 dark:bg-white/5 flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>

                    {/* Item Info details */}
                    <div className="flex-1 text-center sm:text-left space-y-1">
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">{item.category}</span>
                      <Link 
                        to={`/product/${item.id}`} 
                        className="font-display font-bold text-base text-slate-850 dark:text-slate-100 hover:text-primary dark:hover:text-accent transition-colors line-clamp-1"
                      >
                        {item.name}
                      </Link>
                      
                      {/* Meta selections */}
                      <div className="flex flex-wrap justify-center sm:justify-start gap-3 text-xs text-slate-500 font-medium">
                        <span>Color: <strong className="text-slate-700 dark:text-slate-350 font-bold">{item.selectedColor}</strong></span>
                        <div className="w-px h-3 bg-slate-200 dark:bg-white/10 align-middle" />
                        <span>Size: <strong className="text-slate-700 dark:text-slate-350 font-bold">{item.selectedSize}</strong></span>
                      </div>
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-3 border border-slate-200 dark:border-white/5 rounded-xl px-2 py-1 bg-slate-900/5 dark:bg-white/5">
                      <button
                        onClick={() => updateQuantity(item.id, item.selectedColor, item.selectedSize, item.quantity - 1)}
                        className="p-1 hover:text-primary dark:hover:text-accent transition-colors"
                      >
                        <FiMinus className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-bold text-sm px-1.5 w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.selectedColor, item.selectedSize, item.quantity + 1)}
                        className="p-1 hover:text-primary dark:hover:text-accent transition-colors"
                      >
                        <FiPlus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Price total & Action trash */}
                    <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center w-full sm:w-auto gap-4 sm:gap-2">
                      <div className="text-right">
                        <p className="text-xs text-slate-400">Total Price</p>
                        <p className="font-display font-extrabold text-base text-slate-800 dark:text-white">${itemTotal}</p>
                      </div>
                      
                      <button
                        onClick={() => {
                          removeFromCart(item.id, item.selectedColor, item.selectedSize);
                          showToast(`Removed ${item.name} from cart.`, 'info');
                        }}
                        className="p-2 text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 rounded-xl hover:bg-slate-200/50 dark:hover:bg-white/5 transition-all"
                        title="Remove Item"
                      >
                        <FiTrash2 className="w-4.5 h-4.5" />
                      </button>
                    </div>

                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Back action */}
            <div className="pt-2">
              <Link 
                to="/products"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-primary dark:hover:text-accent"
              >
                <FiChevronLeft /> Continue Shopping
              </Link>
            </div>
          </div>

          {/* ================= RIGHT COLUMN: ORDER SUMMARY & COUPONS ================= */}
          <div className="space-y-6">
            
            {/* Coupon Card */}
            <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-4">
              <h3 className="font-display font-bold text-base dark:text-white flex items-center gap-2">
                <FiGift className="text-primary dark:text-accent w-5 h-5" /> Promo Coupon
              </h3>
              
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  placeholder="SAVE10, SPHERE20"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  className="flex-1 bg-slate-900/10 border border-slate-200 dark:border-white/5 px-3.5 py-2.5 rounded-xl text-sm focus:outline-none focus:border-primary dark:focus:border-accent text-slate-800 dark:text-white uppercase placeholder-slate-400 font-semibold"
                />
                <button
                  type="submit"
                  className="bg-primary hover:bg-primary-hover text-white px-4 py-2.5 rounded-xl text-xs uppercase font-extrabold tracking-wide"
                >
                  Apply
                </button>
              </form>

              {appliedCoupon && (
                <div className="flex items-center justify-between bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-xl">
                  <div className="text-xs">
                    <p className="font-bold text-emerald-400">Coupon Active: {appliedCoupon.code}</p>
                    <p className="text-slate-400">-{appliedCoupon.discount}% discount applied</p>
                  </div>
                  <button
                    onClick={() => {
                      removeCoupon();
                      showToast('Coupon code removed.', 'info');
                    }}
                    className="text-slate-400 hover:text-rose-500 p-1 hover:bg-white/5 rounded-lg transition-colors"
                  >
                    <FiX className="w-4.5 h-4.5" />
                  </button>
                </div>
              )}
            </div>

            {/* Breakdown Price Summary Card */}
            <div className="glass-card rounded-2xl p-6 border border-white/5 space-y-5">
              <h3 className="font-display font-bold text-base dark:text-white">Order Summary</h3>
              
              <div className="space-y-3.5 text-sm text-slate-650 dark:text-slate-400 border-b border-slate-200/5 dark:border-white/5 pb-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-250">${subtotal.toFixed(2)}</span>
                </div>
                {appliedCoupon && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Discount ({appliedCoupon.code})</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Estimated Shipping</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-250">
                    {shipping === 0 ? <strong className="text-emerald-400 font-bold">FREE</strong> : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Tax (8%)</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-250">${tax.toFixed(2)}</span>
                </div>
              </div>

              {/* Grand Total */}
              <div className="flex items-baseline justify-between font-display text-lg">
                <span className="font-bold text-slate-800 dark:text-white">Grand Total</span>
                <span className="font-extrabold text-2xl text-primary dark:text-accent text-glow-accent">
                  ${total.toFixed(2)}
                </span>
              </div>

              {/* Shipping free progress tag */}
              {shipping > 0 && (
                <p className="text-[11px] bg-slate-900/10 p-2.5 rounded-lg border border-slate-200/5 dark:border-white/5 text-slate-400 text-center">
                  Add <strong className="text-primary dark:text-accent font-bold">${(150 - subtotal).toFixed(2)}</strong> more to unlock <strong className="text-emerald-400 font-bold">FREE SHIPPING</strong>!
                </p>
              )}

              {/* Checkout Action CTA */}
              <button
                onClick={handleCheckoutClick}
                className="w-full bg-primary hover:bg-primary-hover text-white py-4 rounded-xl font-bold text-sm tracking-wide shadow-lg shadow-primary/20 hover:scale-102 transition-all active:scale-98 flex items-center justify-center gap-2 group"
              >
                Proceed To Checkout <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Cart;
