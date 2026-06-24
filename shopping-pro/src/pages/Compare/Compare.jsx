import React from 'react';
import { Link } from 'react-router-dom';
import { useCompare } from '../../context/CompareContext';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { FiX, FiShoppingCart, FiRefreshCw, FiStar, FiChevronRight } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Compare = () => {
  const { compareItems, removeFromCompare, clearCompare } = useCompare();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    showToast(`Added ${product.name} to cart!`, 'success');
  };

  // If list is empty, show empty state
  if (compareItems.length === 0) {
    return (
      <div className="bg-mesh min-h-[85vh] flex flex-col items-center justify-center p-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md glass-card rounded-3xl p-8 sm:p-12 border border-white/5 space-y-6 shadow-2xl"
        >
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary dark:text-accent mx-auto">
            <FiRefreshCw className="w-9 h-9" />
          </div>
          <div className="space-y-2">
            <h2 className="font-display font-extrabold text-2xl dark:text-white">No Products to Compare</h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              Add products to the comparison list while browsing cards to see their pricing, ratings, and features side-by-side.
            </p>
          </div>
          <Link
            to="/products"
            className="w-full inline-block py-3.5 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold text-sm tracking-wide shadow-lg shadow-primary/20 hover:scale-102 transition-transform"
          >
            Browse Products Catalogue
          </Link>
        </motion.div>
      </div>
    );
  }

  // Compile all unique specification keys across all compared items
  const uniqueSpecKeys = Array.from(
    new Set(compareItems.flatMap((item) => Object.keys(item.specs || {})))
  );

  return (
    <div className="bg-mesh min-h-screen text-slate-800 dark:text-white pb-20 pt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title & Clear Action */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-slate-800 dark:text-white">
              Product Comparison
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Comparing {compareItems.length} products side-by-side.
            </p>
          </div>
          <button
            onClick={clearCompare}
            className="px-4 py-2 text-xs font-bold uppercase bg-slate-900 border border-slate-200 dark:border-white/5 text-slate-700 dark:text-slate-300 hover:bg-slate-850 rounded-xl"
          >
            Clear Comparison List
          </button>
        </div>

        {/* Dynamic Comparison Grid Table */}
        <div className="glass-card rounded-3xl border border-white/5 shadow-xl overflow-x-auto">
          <table className="w-full min-w-[700px] border-collapse text-left text-sm">
            
            {/* Headers row: Image Cards */}
            <thead>
              <tr className="border-b border-slate-200/5 dark:border-white/5 bg-[#030510]/30">
                <th className="p-6 font-display font-bold text-base text-slate-500 w-1/4">Feature Details</th>
                {compareItems.map((item) => {
                  const discounted = item.price * (1 - (item.discount || 0) / 100);
                  return (
                    <th key={item.id} className="p-6 relative group w-1/4 border-l border-slate-200/5 dark:border-white/5">
                      {/* Remove Button */}
                      <button
                        onClick={() => {
                          removeFromCompare(item.id);
                          showToast(`Removed ${item.name} from comparison.`, 'info');
                        }}
                        className="absolute top-4 right-4 p-2 hover:bg-slate-200/50 dark:hover:bg-white/5 rounded-lg text-slate-400 hover:text-rose-500"
                        title="Remove from comparison"
                      >
                        <FiX className="w-4 h-4" />
                      </button>

                      {/* Info Card */}
                      <div className="flex flex-col items-center text-center space-y-4 pt-4">
                        <img src={item.images[0]} alt={item.name} className="w-28 h-28 object-cover rounded-xl shadow-md" />
                        <div className="space-y-1 w-full">
                          <Link 
                            to={`/product/${item.id}`} 
                            className="font-display font-bold text-sm block dark:text-slate-100 hover:text-primary dark:hover:text-accent transition-colors truncate"
                          >
                            {item.name}
                          </Link>
                          <span className="text-[10px] uppercase font-bold text-slate-500 block">{item.category}</span>
                        </div>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>

            {/* Table Rows Body comparisons */}
            <tbody>
              
              {/* Row 1: Pricing */}
              <tr className="border-b border-slate-200/5 dark:border-white/5 hover:bg-slate-900/5 dark:hover:bg-white/2 transition-colors">
                <td className="p-5 font-bold text-slate-500">Discounted Price</td>
                {compareItems.map((item) => {
                  const salePrice = (item.price * (1 - (item.discount || 0) / 100)).toFixed(2);
                  return (
                    <td key={item.id} className="p-5 border-l border-slate-200/5 dark:border-white/5 font-display font-extrabold text-base text-slate-800 dark:text-white text-glow-accent">
                      ${salePrice}
                      {item.discount > 0 && (
                        <span className="text-xs text-rose-500 ml-2 font-bold font-sans">(-{item.discount}%)</span>
                      )}
                    </td>
                  );
                })}
              </tr>

              {/* Row 2: Ratings */}
              <tr className="border-b border-slate-200/5 dark:border-white/5 hover:bg-slate-900/5 dark:hover:bg-white/2 transition-colors">
                <td className="p-5 font-bold text-slate-500">Customer Rating</td>
                {compareItems.map((item) => (
                  <td key={item.id} className="p-5 border-l border-slate-200/5 dark:border-white/5">
                    <div className="flex items-center gap-1">
                      <FiStar className="text-amber-400 fill-current w-4.5 h-4.5" />
                      <span className="font-bold">{item.rating}</span>
                      <span className="text-xs text-slate-400">({item.reviews.length})</span>
                    </div>
                  </td>
                ))}
              </tr>

              {/* Row 3: Colors */}
              <tr className="border-b border-slate-200/5 dark:border-white/5 hover:bg-slate-900/5 dark:hover:bg-white/2 transition-colors">
                <td className="p-5 font-bold text-slate-500">Color Options</td>
                {compareItems.map((item) => (
                  <td key={item.id} className="p-5 border-l border-slate-200/5 dark:border-white/5">
                    <div className="flex gap-1.5 flex-wrap">
                      {item.colors.map((c) => (
                        <span
                          key={c.name}
                          className="w-5 h-5 rounded-full border border-slate-350 dark:border-white/10 block"
                          style={{ backgroundColor: c.hex }}
                          title={c.name}
                        />
                      ))}
                    </div>
                  </td>
                ))}
              </tr>

              {/* Row 4: Sizes */}
              <tr className="border-b border-slate-200/5 dark:border-white/5 hover:bg-slate-900/5 dark:hover:bg-white/2 transition-colors">
                <td className="p-5 font-bold text-slate-500">Available Sizes</td>
                {compareItems.map((item) => (
                  <td key={item.id} className="p-5 border-l border-slate-200/5 dark:border-white/5">
                    <div className="flex gap-1.5 flex-wrap">
                      {item.sizes.map((s) => (
                        <span key={s} className="bg-slate-200/60 dark:bg-white/5 px-2 py-0.5 rounded text-[10px] font-bold">
                          {s}
                        </span>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>

              {/* Unique Technical Specs rows */}
              {uniqueSpecKeys.map((keyName) => (
                <tr key={keyName} className="border-b border-slate-200/5 dark:border-white/5 hover:bg-slate-900/5 dark:hover:bg-white/2 transition-colors">
                  <td className="p-5 font-bold text-slate-500 capitalize">{keyName}</td>
                  {compareItems.map((item) => (
                    <td key={item.id} className="p-5 border-l border-slate-200/5 dark:border-white/5 text-slate-650 dark:text-slate-300">
                      {item.specs[keyName] || <span className="text-slate-500">—</span>}
                    </td>
                  ))}
                </tr>
              ))}

              {/* Action row: Add to Cart CTAs */}
              <tr className="bg-[#030510]/15">
                <td className="p-5 font-bold text-slate-500">Checkout</td>
                {compareItems.map((item) => (
                  <td key={item.id} className="p-5 border-l border-slate-200/5 dark:border-white/5 text-center">
                    <button
                      onClick={() => handleAddToCart(item)}
                      className="w-full bg-primary hover:bg-primary-hover text-white py-3.5 rounded-xl font-bold text-xs tracking-wider flex items-center justify-center gap-1.5 hover:shadow-md transition-all active:scale-98"
                    >
                      <FiShoppingCart className="w-4 h-4" /> Add to Cart
                    </button>
                  </td>
                ))}
              </tr>

            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default Compare;
