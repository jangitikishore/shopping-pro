import React, { useState, useEffect } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../../firebase';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';
import ProductCard from '../../components/ProductCard/ProductCard';
import QuickViewModal from '../../components/ProductCard/QuickViewModal';
import { 
  FiUser, FiHeart, FiFileText, FiLogOut, 
  FiShoppingBag, FiCalendar, FiChevronDown, FiChevronUp, FiDollarSign 
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const Profile = () => {
  const { currentUser, logout } = useAuth();
  const { wishlistItems } = useWishlist();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [searchParams, setSearchParams] = useSearchParams();
  const activeTabQuery = searchParams.get('tab') || 'orders'; // orders, wishlist

  const [activeTab, setActiveTab] = useState(activeTabQuery);
  const [orders, setOrders] = useState([]);
  const [expandedOrder, setExpandedOrder] = useState(null); // For accordion in orders
  const [selectedProduct, setSelectedProduct] = useState(null); // For Quick View Modal

  // Keep state in sync with URL search query
  useEffect(() => {
    if (activeTabQuery) {
      setActiveTab(activeTabQuery);
    }
  }, [activeTabQuery]);

  useEffect(() => {
    const fetchUserOrders = async () => {
      if (currentUser) {
        try {
          const q = query(
            collection(db, 'orders'),
            where('userId', '==', currentUser.id)
          );
          const querySnapshot = await getDocs(q);
          const ordersList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
          // Sort by date descending
          ordersList.sort((a, b) => b.date.localeCompare(a.date));
          setOrders(ordersList);
        } catch (error) {
          console.error("Error fetching orders from Firestore:", error);
        }
      }
    };

    fetchUserOrders();
  }, [currentUser]);

  const handleTabChange = (tabName) => {
    setActiveTab(tabName);
    setSearchParams({ tab: tabName });
  };

  const handleLogout = () => {
    const res = logout();
    showToast(res.message, 'info');
    navigate('/');
  };

  const toggleExpandOrder = (orderId) => {
    setExpandedOrder(prev => (prev === orderId ? null : orderId));
  };

  return (
    <div className="bg-mesh min-h-screen text-slate-800 dark:text-white pb-20 pt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Grids Layout: Left Sidebar Profile Card & Right Content Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* ================= LEFT SIDEBAR PROFILE CARD ================= */}
          <div className="lg:col-span-1 space-y-4">
            <div className="glass-card rounded-2xl p-6 border border-white/5 shadow-lg flex flex-col items-center text-center space-y-4">
              <img 
                src={currentUser?.avatar} 
                alt={currentUser?.name} 
                className="w-24 h-24 rounded-full border-2 border-primary bg-white/10 p-1"
              />
              <div className="space-y-1 overflow-hidden w-full">
                <h2 className="font-display font-extrabold text-xl text-slate-850 dark:text-slate-100 truncate">{currentUser?.name}</h2>
                <p className="text-xs text-slate-400 truncate">{currentUser?.email}</p>
              </div>

              <div className="w-full h-px bg-slate-200 dark:bg-white/5" />

              <div className="w-full text-left space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-500 block">Account Status</span>
                <span className="text-xs text-slate-700 dark:text-slate-350 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" /> Verified Member
                </span>
              </div>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-rose-500/10 hover:bg-rose-500 text-rose-500 hover:text-white transition-all font-bold text-sm"
              >
                <FiLogOut /> Log Out Account
              </button>
            </div>

            {/* Selector list */}
            <div className="glass-card rounded-2xl p-4 border border-white/5 shadow-md flex flex-col gap-1">
              <button
                onClick={() => handleTabChange('orders')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-left transition-colors ${
                  activeTab === 'orders'
                    ? 'bg-primary/10 text-primary dark:bg-accent/10 dark:text-accent font-bold'
                    : 'text-slate-550 hover:bg-slate-200/50 dark:text-slate-300 dark:hover:bg-white/5'
                }`}
              >
                <FiFileText className="w-4.5 h-4.5" /> Order History ({orders.length})
              </button>
              
              <button
                onClick={() => handleTabChange('wishlist')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-left transition-colors ${
                  activeTab === 'wishlist'
                    ? 'bg-primary/10 text-primary dark:bg-accent/10 dark:text-accent font-bold'
                    : 'text-slate-550 hover:bg-slate-200/50 dark:text-slate-300 dark:hover:bg-white/5'
                }`}
              >
                <FiHeart className="w-4.5 h-4.5" /> Saved Wishlist ({wishlistItems.length})
              </button>
            </div>
          </div>

          {/* ================= RIGHT TABS CONTENT BLOCK ================= */}
          <div className="lg:col-span-3">
            
            {/* TABS 1: ORDERS SECTION */}
            {activeTab === 'orders' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-display font-extrabold text-2xl tracking-tight text-slate-800 dark:text-white">
                    Order History
                  </h3>
                  <p className="text-xs text-slate-500">Track and manage your past transactions.</p>
                </div>

                {orders.length > 0 ? (
                  <div className="space-y-4">
                    {orders.map((order) => {
                      const isExpanded = expandedOrder === order.orderId;
                      return (
                        <div 
                          key={order.orderId}
                          className="glass-card rounded-2xl border border-white/5 overflow-hidden shadow-md"
                        >
                          {/* Order Header Summary */}
                          <div 
                            onClick={() => toggleExpandOrder(order.orderId)}
                            className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 cursor-pointer hover:bg-slate-900/5 dark:hover:bg-white/2 transition-colors"
                          >
                            <div className="flex items-center gap-3.5">
                              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary dark:text-accent">
                                <FiShoppingBag className="w-5 h-5" />
                              </div>
                              <div>
                                <p className="text-sm font-extrabold text-slate-850 dark:text-slate-100">{order.orderId}</p>
                                <p className="text-xs text-slate-400 flex items-center gap-1">
                                  <FiCalendar /> {order.date}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-6">
                              <div className="text-right">
                                <p className="text-[10px] uppercase text-slate-500 font-semibold">Total Paid</p>
                                <p className="font-display font-extrabold text-slate-850 dark:text-white">${order.total.toFixed(2)}</p>
                              </div>

                              <div className="text-right">
                                <p className="text-[10px] uppercase text-slate-500 font-semibold">Status</p>
                                <span className="inline-block px-2.5 py-1 text-[10px] font-bold rounded-lg bg-emerald-500/10 text-emerald-400">
                                  {order.status}
                                </span>
                              </div>

                              {isExpanded ? <FiChevronUp className="text-slate-400" /> : <FiChevronDown className="text-slate-400" />}
                            </div>
                          </div>

                          {/* Order Collapsible Body details */}
                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="border-t border-slate-200/5 dark:border-white/5 bg-[#030510]/50 p-4 sm:p-5 space-y-4 overflow-hidden"
                              >
                                {/* Items list */}
                                <div className="space-y-3">
                                  <p className="text-xs font-bold uppercase text-slate-500 tracking-wider">Ordered Items</p>
                                  {order.items.map((item, idx) => {
                                    const discounted = item.price * (1 - (item.discount || 0) / 100);
                                    return (
                                      <div key={idx} className="flex items-center justify-between gap-3 text-xs sm:text-sm">
                                        <div className="flex items-center gap-3">
                                          <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover" />
                                          <div className="overflow-hidden">
                                            <p className="font-bold truncate text-slate-850 dark:text-slate-200 max-w-[200px] sm:max-w-md">{item.name}</p>
                                            <p className="text-[10px] text-slate-400">
                                              Qty: {item.quantity} | {item.selectedColor} | {item.selectedSize}
                                            </p>
                                          </div>
                                        </div>
                                        <span className="font-semibold text-slate-800 dark:text-slate-250">
                                          ${(discounted * item.quantity).toFixed(2)}
                                        </span>
                                      </div>
                                    );
                                  })}
                                </div>

                                <div className="h-px bg-slate-200/5 dark:bg-white/5" />

                                {/* Delivery Destination */}
                                <div className="text-xs space-y-1 bg-white/2 p-3.5 rounded-xl border border-white/5">
                                  <p className="font-bold text-slate-400 uppercase tracking-wider">Shipping Destination</p>
                                  <p className="font-semibold text-slate-850 dark:text-slate-200">{order.address.fullName}</p>
                                  <p className="text-slate-500 dark:text-slate-400">
                                    {order.address.addressLine}, {order.address.city}, {order.address.zipCode}, {order.address.country}
                                  </p>
                                  <p className="text-slate-500 dark:text-slate-400 pt-1.5">
                                    Payment Method: <strong className="text-slate-800 dark:text-slate-200 font-mono text-[10px] uppercase bg-slate-900/20 px-1.5 py-0.5 rounded border border-white/5">{order.paymentMethod}</strong>
                                  </p>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="glass-card rounded-2xl p-10 text-center border border-white/5 space-y-4 max-w-md mx-auto">
                    <FiFileText className="w-12 h-12 text-slate-500 mx-auto" />
                    <h4 className="font-display font-bold text-lg dark:text-white">No Orders Placed Yet</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      You haven't checked out any order yet. Browse our premium store catalog to make your first purchase.
                    </p>
                    <Link
                      to="/products"
                      className="inline-block px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold"
                    >
                      Shop Now
                    </Link>
                  </div>
                )}
              </div>
            )}

            {/* TABS 2: WISHLIST SECTION */}
            {activeTab === 'wishlist' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-display font-extrabold text-2xl tracking-tight text-slate-800 dark:text-white">
                    Saved Wishlist
                  </h3>
                  <p className="text-xs text-slate-500">View and manage your favorite items.</p>
                </div>

                {wishlistItems.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {wishlistItems.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onQuickView={(p) => setSelectedProduct(p)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="glass-card rounded-2xl p-10 text-center border border-white/5 space-y-4 max-w-md mx-auto">
                    <FiHeart className="w-12 h-12 text-slate-500 mx-auto" />
                    <h4 className="font-display font-bold text-lg dark:text-white">Your Wishlist is Empty</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      You haven't bookmarked any product yet. Keep track of items you like by clicking the Heart icon on cards.
                    </p>
                    <Link
                      to="/products"
                      className="inline-block px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold"
                    >
                      Explore Products
                    </Link>
                  </div>
                )}
              </div>
            )}

          </div>

        </div>

      </div>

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

export default Profile;
