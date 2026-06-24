import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { 
  FiMapPin, FiCreditCard, FiCheckCircle, 
  FiAlertTriangle, FiShoppingBag, FiHome, FiChevronLeft 
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const Checkout = () => {
  const { cartItems, total, clearCart, subtotal, discountAmount, shipping, tax } = useCart();
  const { currentUser } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  // Address Form States
  const [addressData, setAddressData] = useState({
    fullName: currentUser?.name || '',
    addressLine: '',
    city: '',
    zipCode: '',
    country: ''
  });
  const [addressErrors, setAddressErrors] = useState({});

  // Payment States
  const [paymentMethod, setPaymentMethod] = useState('card'); // card, upi, cash
  const [paymentAmountInput, setPaymentAmountInput] = useState('');
  const [checkoutStep, setCheckoutStep] = useState('shipping'); // shipping, payment, success
  const [orderId, setOrderId] = useState('');

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setAddressData(prev => ({ ...prev, [name]: value }));
    if (addressErrors[name]) {
      setAddressErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateAddress = () => {
    const errors = {};
    if (!addressData.fullName.trim()) errors.fullName = 'Name is required';
    if (!addressData.addressLine.trim()) errors.addressLine = 'Address is required';
    if (!addressData.city.trim()) errors.city = 'City is required';
    if (!addressData.zipCode.trim()) errors.zipCode = 'ZIP Code is required';
    if (!addressData.country.trim()) errors.country = 'Country is required';

    setAddressErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleProceedToPayment = (e) => {
    e.preventDefault();
    if (!validateAddress()) {
      showToast('Please fill out all address details.', 'warning');
      return;
    }
    setCheckoutStep('payment');
  };

  const handleProcessPayment = async (e) => {
    e.preventDefault();
    
    const parsedInput = parseFloat(paymentAmountInput);
    const expectedTotal = parseFloat(total.toFixed(2));

    if (isNaN(parsedInput)) {
      showToast('Please enter a valid numeric payment amount.', 'warning');
      return;
    }

    // Match validation
    if (Math.abs(parsedInput - expectedTotal) > 0.01) {
      showToast(`Payment Failed: Entered amount ($${parsedInput.toFixed(2)}) does not match total ($${expectedTotal.toFixed(2)})`, 'error');
      return;
    }

    // Success flow
    const mockOrderId = `ORD-${Date.now().toString().slice(-8).toUpperCase()}`;
    
    try {
      // Save order details to Firestore orders collection
      await addDoc(collection(db, 'orders'), {
        orderId: mockOrderId,
        userId: currentUser?.id || 'guest',
        email: currentUser?.email || 'guest',
        date: new Date().toISOString().split('T')[0],
        items: cartItems,
        total: expectedTotal,
        address: addressData,
        paymentMethod: paymentMethod.toUpperCase(),
        status: 'Processing'
      });

      setOrderId(mockOrderId);

      // Clear cart & advance to success step
      clearCart();
      setCheckoutStep('success');
      showToast('Payment Successful! Thank you for your purchase.', 'success');
    } catch (error) {
      console.error("Error creating order document in Firestore:", error);
      showToast('Payment succeeded, but we failed to record the order. Please contact support.', 'error');
    }
  };

  // If cart is empty and user isn't on success screen, send them home/cart
  if (cartItems.length === 0 && checkoutStep !== 'success') {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-4 text-center max-w-md mx-auto space-y-4">
        <FiShoppingBag className="w-16 h-16 text-slate-500" />
        <h2 className="font-display font-extrabold text-2xl dark:text-white">Your Cart is Empty</h2>
        <p className="text-sm text-slate-550">Please add items to your cart before proceeding to checkout.</p>
        <Link to="/products" className="bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded-xl font-bold text-sm">
          Return To Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-mesh min-h-screen text-slate-800 dark:text-white pb-20 pt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ================= STEP 3: SUCCESS ANIMATION STATE ================= */}
        {checkoutStep === 'success' ? (
          <div className="max-w-2xl mx-auto text-center py-12">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', damping: 15 }}
              className="glass-card rounded-3xl p-8 sm:p-12 border border-emerald-500/25 space-y-6 shadow-2xl relative overflow-hidden"
            >
              {/* Pulsing Success Glow */}
              <div className="absolute inset-0 bg-radial-gradient from-emerald-500/5 via-transparent to-transparent pointer-events-none" />

              <div className="w-20 h-20 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 mx-auto animate-pulse">
                <FiCheckCircle className="w-12 h-12" />
              </div>
              
              <div className="space-y-2">
                <h2 className="font-display font-extrabold text-3xl text-emerald-400 text-glow-primary">
                  Order Placed Successfully!
                </h2>
                <p className="text-sm text-slate-400">
                  Your payment has been validated. Order ID: <strong className="text-white font-mono">{orderId}</strong>
                </p>
                <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                  We have received your payment. Our automated shipping nodes are prepping your package for transit. Check history in profile.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Link
                  to="/profile"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-900 border border-slate-700 hover:bg-slate-800 text-white font-bold text-sm tracking-wide transition-all"
                >
                  View Order History
                </Link>
                <Link
                  to="/"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold text-sm tracking-wide shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2"
                >
                  <FiHome /> Back To Home
                </Link>
              </div>
            </motion.div>
          </div>
        ) : (
          /* ================= LAYOUT FOR SHIPPING AND PAYMENT ================= */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Form Column */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Back to Cart link */}
              {checkoutStep === 'payment' && (
                <button
                  onClick={() => setCheckoutStep('shipping')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-primary dark:hover:text-accent mb-2"
                >
                  <FiChevronLeft /> Back to Shipping Address
                </button>
              )}

              {/* Step Title Header */}
              <div className="flex items-center gap-4 mb-4">
                <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold ${
                  checkoutStep === 'shipping' ? 'bg-primary text-white' : 'bg-emerald-500/20 text-emerald-400'
                }`}>
                  1
                </div>
                <div className="h-0.5 w-10 bg-slate-200 dark:bg-white/5" />
                <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold ${
                  checkoutStep === 'payment' ? 'bg-primary text-white' : 'bg-slate-900/40 text-slate-500'
                }`}>
                  2
                </div>
                <span className="font-display font-bold text-sm uppercase tracking-wider text-slate-400">
                  Step: {checkoutStep}
                </span>
              </div>

              {/* STEP 1: SHIPPING ADDRESS */}
              <AnimatePresence mode="wait">
                {checkoutStep === 'shipping' && (
                  <motion.div
                    key="shipping-step"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="glass-card rounded-2xl p-6 sm:p-8 border border-white/5 shadow-lg space-y-5"
                  >
                    <h3 className="font-display font-bold text-lg dark:text-white flex items-center gap-2">
                      <FiMapPin className="text-primary dark:text-accent" /> Shipping Address
                    </h3>
                    
                    <form onSubmit={handleProceedToPayment} className="space-y-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Full Name</label>
                        <input
                          type="text"
                          name="fullName"
                          value={addressData.fullName}
                          onChange={handleAddressChange}
                          className={`w-full bg-slate-900/10 border px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-primary dark:focus:border-accent text-slate-800 dark:text-white ${
                            addressErrors.fullName ? 'border-rose-500' : 'border-slate-200/10 dark:border-white/5'
                          }`}
                          placeholder="Recipient name"
                        />
                        {addressErrors.fullName && <p className="text-rose-500 text-xs mt-1 font-medium">{addressErrors.fullName}</p>}
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Address Line</label>
                        <input
                          type="text"
                          name="addressLine"
                          value={addressData.addressLine}
                          onChange={handleAddressChange}
                          className={`w-full bg-slate-900/10 border px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-primary dark:focus:border-accent text-slate-800 dark:text-white ${
                            addressErrors.addressLine ? 'border-rose-500' : 'border-slate-200/10 dark:border-white/5'
                          }`}
                          placeholder="Street name, flat, house no."
                        />
                        {addressErrors.addressLine && <p className="text-rose-500 text-xs mt-1 font-medium">{addressErrors.addressLine}</p>}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">City</label>
                          <input
                            type="text"
                            name="city"
                            value={addressData.city}
                            onChange={handleAddressChange}
                            className={`w-full bg-slate-900/10 border px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-primary dark:focus:border-accent text-slate-800 dark:text-white ${
                              addressErrors.city ? 'border-rose-500' : 'border-slate-200/10 dark:border-white/5'
                            }`}
                            placeholder="San Francisco"
                          />
                          {addressErrors.city && <p className="text-rose-500 text-xs mt-1 font-medium">{addressErrors.city}</p>}
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">ZIP / Postal Code</label>
                          <input
                            type="text"
                            name="zipCode"
                            value={addressData.zipCode}
                            onChange={handleAddressChange}
                            className={`w-full bg-slate-900/10 border px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-primary dark:focus:border-accent text-slate-800 dark:text-white ${
                              addressErrors.zipCode ? 'border-rose-500' : 'border-slate-200/10 dark:border-white/5'
                            }`}
                            placeholder="94103"
                          />
                          {addressErrors.zipCode && <p className="text-rose-500 text-xs mt-1 font-medium">{addressErrors.zipCode}</p>}
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Country</label>
                          <input
                            type="text"
                            name="country"
                            value={addressData.country}
                            onChange={handleAddressChange}
                            className={`w-full bg-slate-900/10 border px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-primary dark:focus:border-accent text-slate-800 dark:text-white ${
                              addressErrors.country ? 'border-rose-500' : 'border-slate-200/10 dark:border-white/5'
                            }`}
                            placeholder="United States"
                          />
                          {addressErrors.country && <p className="text-rose-500 text-xs mt-1 font-medium">{addressErrors.country}</p>}
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-primary hover:bg-primary-hover text-white py-3.5 rounded-xl font-bold text-sm tracking-wide shadow-md transition-all mt-4"
                      >
                        Proceed To Payment
                      </button>
                    </form>
                  </motion.div>
                )}

                {/* STEP 2: PAYMENT METHOD & VALIDATION */}
                {checkoutStep === 'payment' && (
                  <motion.div
                    key="payment-step"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="glass-card rounded-2xl p-6 sm:p-8 border border-white/5 shadow-lg space-y-6"
                  >
                    <h3 className="font-display font-bold text-lg dark:text-white flex items-center gap-2">
                      <FiCreditCard className="text-primary dark:text-accent" /> Payment Details
                    </h3>

                    {/* Method picker toggles */}
                    <div className="space-y-3">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Select Mode</label>
                      <div className="grid grid-cols-3 gap-3">
                        {['card', 'upi', 'cash'].map((mode) => (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => setPaymentMethod(mode)}
                            className={`py-3.5 rounded-xl border font-bold text-xs uppercase transition-all tracking-wider ${
                              paymentMethod === mode
                                ? 'border-primary dark:border-accent bg-primary/10 dark:bg-accent/10 text-primary dark:text-accent'
                                : 'border-slate-200 dark:border-white/5 hover:border-slate-400 dark:hover:border-white/10 text-slate-650 dark:text-slate-300'
                            }`}
                          >
                            {mode}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Amount Check Box */}
                    <form onSubmit={handleProcessPayment} className="space-y-5">
                      <div className="p-4 rounded-xl border border-amber-500/25 bg-amber-500/5 text-amber-600 dark:text-amber-400 space-y-2">
                        <span className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                          <FiAlertTriangle /> Security Challenge Payment Validation
                        </span>
                        <p className="text-xs leading-relaxed">
                          To validate this dummy transaction, you must type the exact total payable amount: 
                          <strong className="text-slate-800 dark:text-slate-100 font-mono text-sm ml-1 bg-slate-900/10 px-2 py-0.5 rounded-lg border border-black/5 dark:border-white/10">
                            ${total.toFixed(2)}
                          </strong>
                        </p>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Confirm Amount ($)</label>
                        <input
                          type="text"
                          required
                          value={paymentAmountInput}
                          onChange={(e) => setPaymentAmountInput(e.target.value)}
                          className="w-full bg-slate-900/10 border border-slate-200 dark:border-white/5 px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-primary dark:focus:border-accent font-mono text-slate-800 dark:text-white"
                          placeholder={`Enter ${total.toFixed(2)}`}
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3.5 rounded-xl font-bold text-sm tracking-wide shadow-lg shadow-emerald-500/10 transition-all hover:scale-102 mt-4"
                      >
                        Authorize & Pay ${total.toFixed(2)}
                      </button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Sidebar Column: Order Summary */}
            <div className="glass-card rounded-2xl p-6 border border-white/5 shadow-lg space-y-5">
              <h3 className="font-display font-bold text-base dark:text-white">Order Summary</h3>
              
              {/* Mini items list */}
              <div className="max-h-60 overflow-y-auto space-y-3.5 border-b border-slate-200/5 dark:border-white/5 pb-4 pr-1">
                {cartItems.map((item) => {
                  const discPrice = item.price * (1 - (item.discount || 0) / 100);
                  return (
                    <div key={`${item.id}-${item.selectedColor}-${item.selectedSize}`} className="flex items-center gap-3">
                      <img src={item.image} alt={item.name} className="w-11 w-11 rounded-lg object-cover" />
                      <div className="flex-1 overflow-hidden">
                        <p className="text-xs font-bold text-slate-850 dark:text-slate-100 truncate">{item.name}</p>
                        <p className="text-[10px] text-slate-500">
                          {item.quantity}x {item.selectedColor} | {item.selectedSize}
                        </p>
                      </div>
                      <span className="font-display text-xs font-bold text-slate-850 dark:text-slate-200">
                        ${(discPrice * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 text-xs text-slate-550 dark:text-slate-400 border-b border-slate-200/5 dark:border-white/5 pb-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-250">${subtotal.toFixed(2)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Discount</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-250">
                    {shipping === 0 ? <strong className="text-emerald-400 font-bold">FREE</strong> : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (8%)</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-250">${tax.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex items-baseline justify-between font-display text-base">
                <span className="font-bold text-slate-800 dark:text-white">Grand Total</span>
                <span className="font-extrabold text-xl text-primary dark:text-accent">
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default Checkout;
