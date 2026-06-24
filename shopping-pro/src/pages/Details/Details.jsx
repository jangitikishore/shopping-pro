import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { products as staticProducts } from '../../data/products';
import { useCompare } from '../../context/CompareContext';
import { useToast } from '../../context/ToastContext';
import { 
  FiStar, FiHeart, FiShoppingCart, FiRefreshCw, 
  FiChevronLeft, FiMinus, FiPlus, FiAlertCircle, FiCheck 
} from 'react-icons/fi';
import { motion } from 'framer-motion';

const Details = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();
  const { showToast } = useToast();

  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description'); // description, specs, reviews

  // Firebase reviews updated dynamically
  const [newReview, setNewReview] = useState({ name: '', rating: 5, comment: '' });
  const [reviewFormOpen, setReviewFormOpen] = useState(false);

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        const docRef = doc(db, 'products', id);
        const docSnap = await getDoc(docRef);
        
        let prodData = null;
        if (docSnap.exists()) {
          prodData = { id: docSnap.id, ...docSnap.data() };
        } else {
          // If not found in Firestore, search in staticProducts
          console.warn(`Product ID ${id} not found in Firestore. Searching static products fallback.`);
          prodData = staticProducts.find(p => p.id === id) || null;
        }

        if (prodData) {
          setProduct(prodData);
          setActiveImage(prodData.images?.[0] || '');
          setSelectedColor(prodData.colors?.[0]?.name || '');
          setSelectedSize(prodData.sizes?.[0] || '');
          setQuantity(1);

          // Track recently viewed products
          const recentViews = localStorage.getItem('shopsphere_recent_views');
          let viewsArray = recentViews ? JSON.parse(recentViews) : [];
          viewsArray = viewsArray.filter(vId => vId !== prodData.id);
          viewsArray.unshift(prodData.id);
          localStorage.setItem('shopsphere_recent_views', JSON.stringify(viewsArray.slice(0, 8)));
        } else {
          setProduct(null);
        }
      } catch (error) {
        console.error("Error loading product details from Firestore, trying static products fallback:", error);
        const prodData = staticProducts.find(p => p.id === id) || null;
        if (prodData) {
          setProduct(prodData);
          setActiveImage(prodData.images?.[0] || '');
          setSelectedColor(prodData.colors?.[0]?.name || '');
          setSelectedSize(prodData.sizes?.[0] || '');
          setQuantity(1);
        } else {
          setProduct(null);
        }
      }
    };

    fetchProductDetails();
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-4 text-center max-w-md mx-auto space-y-4">
        <FiAlertCircle className="w-16 h-16 text-rose-500" />
        <h2 className="font-display font-extrabold text-2xl dark:text-white">Product Not Found</h2>
        <p className="text-sm text-slate-500">
          The product you are trying to view does not exist or has been removed from our catalog.
        </p>
        <Link to="/products" className="bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded-xl font-bold text-sm">
          Back to Shop Catalog
        </Link>
      </div>
    );
  }

  const isFavorited = isInWishlist(product.id);
  const isCompared = isInCompare(product.id);
  const discountMultiplier = 1 - (product.discount || 0) / 100;
  const salePrice = (product.price * discountMultiplier).toFixed(2);

  const incrementQty = () => setQuantity(prev => prev + 1);
  const decrementQty = () => setQuantity(prev => Math.max(1, prev - 1));

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor, selectedSize);
    showToast(`Added ${quantity}x ${product.name} to cart!`, 'success');
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedColor, selectedSize);
    navigate('/cart');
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

  const handleCompareToggle = () => {
    if (isCompared) {
      removeFromCompare(product.id);
      showToast(`Removed ${product.name} from comparison.`, 'info');
    } else {
      const result = addToCompare(product);
      showToast(result.message, result.success ? 'success' : 'warning');
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!newReview.name.trim() || !newReview.comment.trim()) {
      showToast('Please fill out all review fields.', 'warning');
      return;
    }

    const reviewObject = {
      id: `rev-${Date.now()}`,
      name: newReview.name,
      rating: newReview.rating,
      comment: newReview.comment,
      date: new Date().toISOString().split('T')[0]
    };

    try {
      const docRef = doc(db, 'products', product.id);
      const updatedReviews = [reviewObject, ...(product.reviews || [])];
      
      await updateDoc(docRef, {
        reviews: updatedReviews
      });

      // Update local product state to render immediately
      setProduct(prev => ({
        ...prev,
        reviews: updatedReviews
      }));
      
      setNewReview({ name: '', rating: 5, comment: '' });
      setReviewFormOpen(false);
      showToast('Thank you! Your review has been added.', 'success');
    } catch (error) {
      console.error("Error submitting review to Firestore, updating local state only:", error);
      // Even if Firestore update fails, update the local UI state so the user sees their review
      const updatedReviews = [reviewObject, ...(product.reviews || [])];
      setProduct(prev => ({
        ...prev,
        reviews: updatedReviews
      }));
      setNewReview({ name: '', rating: 5, comment: '' });
      setReviewFormOpen(false);
      showToast('Thank you! Your review has been added (saved locally).', 'success');
    }
  };

  const allReviews = product.reviews || [];

  return (
    <div className="bg-mesh min-h-screen text-slate-800 dark:text-white pb-20 pt-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <Link 
          to="/products" 
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-primary dark:hover:text-accent mb-8 group"
        >
          <FiChevronLeft className="group-hover:-translate-x-1 transition-transform" /> Back to Catalog
        </Link>

        {/* Top Section: Media & Details Panel */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mb-16">
          
          {/* Left Column: Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square rounded-2xl overflow-hidden bg-slate-900/5 dark:bg-white/5 border border-slate-200/10 dark:border-white/10 flex items-center justify-center p-4">
              <img
                src={activeImage}
                alt={product.name}
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            
            {/* Gallery Thumbnails List */}
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(imgUrl)}
                  className={`aspect-square rounded-xl overflow-hidden bg-slate-900/5 dark:bg-white/5 border-2 transition-all p-1 ${
                    activeImage === imgUrl 
                      ? 'border-primary dark:border-accent scale-102 shadow-md' 
                      : 'border-transparent hover:border-slate-300 dark:hover:border-white/15'
                  }`}
                >
                  <img src={imgUrl} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover rounded-lg" />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Key Details & Options */}
          <div className="flex flex-col justify-between">
            <div className="space-y-6">
              {/* Category */}
              <span className="bg-primary/10 text-primary dark:bg-accent/10 dark:text-accent text-[10px] uppercase font-bold tracking-widest px-3 py-1.5 rounded-lg border border-primary/10">
                {product.category}
              </span>

              {/* Title */}
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight leading-none text-slate-800 dark:text-slate-100">
                {product.name}
              </h1>

              {/* Rating stars & counts */}
              <div className="flex items-center gap-1.5">
                <div className="flex items-center text-amber-400">
                  <FiStar className="w-5 h-5 fill-current" />
                </div>
                <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{product.rating}</span>
                <span className="text-xs text-slate-400">({allReviews.length} Verified Customer Reviews)</span>
              </div>

              {/* Price Tag */}
              <div className="flex items-baseline gap-4">
                <span className="font-display font-extrabold text-3xl text-slate-800 dark:text-white">
                  ${salePrice}
                </span>
                {product.discount > 0 && (
                  <>
                    <span className="text-lg line-through text-slate-400 dark:text-slate-500">
                      ${product.price}
                    </span>
                    <span className="bg-rose-500 text-white text-xs font-bold px-2.5 py-1 rounded-lg uppercase tracking-wide">
                      Save {product.discount}%
                    </span>
                  </>
                )}
              </div>

              {/* Brief Description */}
              <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
                {product.description}
              </p>

              {/* Color Picker selection */}
              {product.colors && product.colors.length > 0 && (
                <div className="space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Selected Color: <span className="text-slate-800 dark:text-slate-100 font-extrabold normal-case">{selectedColor}</span>
                  </span>
                  <div className="flex gap-3">
                    {product.colors.map((c) => (
                      <button
                        key={c.name}
                        onClick={() => setSelectedColor(c.name)}
                        className={`w-9 h-9 rounded-full border-2 flex items-center justify-center transition-all hover:scale-105 ${
                          selectedColor === c.name 
                            ? 'border-primary dark:border-accent scale-102' 
                            : 'border-transparent'
                        }`}
                        style={{ backgroundColor: c.hex }}
                        title={c.name}
                      >
                        {selectedColor === c.name && (
                          <FiCheck className={`w-4 h-4 ${c.hex === '#ffffff' ? 'text-black' : 'text-white'}`} />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size Picker selection */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Selected Size: <span className="text-slate-800 dark:text-slate-100 font-extrabold normal-case">{selectedSize}</span>
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    {product.sizes.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSelectedSize(s)}
                        className={`px-4 py-2 rounded-xl border text-xs font-bold tracking-wide transition-all ${
                          selectedSize === s 
                            ? 'border-primary dark:border-accent bg-primary/10 dark:bg-accent/10 text-primary dark:text-accent font-extrabold' 
                            : 'border-slate-200 dark:border-white/5 hover:border-slate-400 dark:hover:border-slate-500 text-slate-650 dark:text-slate-300'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Actions: Qty Controls, Buy CTAs, Wishlist, Compare */}
            <div className="border-t border-slate-200/5 dark:border-white/5 pt-6 mt-8 space-y-4">
              <div className="flex flex-col sm:flex-row gap-4">
                
                {/* Quantity adjustments */}
                <div className="flex items-center justify-between border border-slate-200 dark:border-white/5 rounded-xl px-3 py-2 bg-slate-900/5 dark:bg-white/5 sm:w-32">
                  <button
                    onClick={decrementQty}
                    className="p-1.5 hover:text-primary dark:hover:text-accent transition-colors"
                  >
                    <FiMinus className="w-4 h-4" />
                  </button>
                  <span className="font-extrabold text-sm px-2">{quantity}</span>
                  <button
                    onClick={incrementQty}
                    className="p-1.5 hover:text-primary dark:hover:text-accent transition-colors"
                  >
                    <FiPlus className="w-4 h-4" />
                  </button>
                </div>

                {/* Add to Cart button */}
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:opacity-90 py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-98 shadow-sm"
                >
                  <FiShoppingCart className="w-4 h-4" /> Add to Cart
                </button>

                {/* Buy Now button */}
                <button
                  onClick={handleBuyNow}
                  className="flex-1 bg-primary hover:bg-primary-hover text-white py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-98 shadow-lg shadow-primary/20 hover:scale-102"
                >
                  Buy It Now
                </button>
              </div>

              <div className="flex items-center justify-between pt-2">
                {/* Wishlist Heart */}
                <button
                  onClick={handleWishlistToggle}
                  className={`flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl border transition-all ${
                    isFavorited 
                      ? 'border-rose-500/20 bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white' 
                      : 'border-slate-200 dark:border-white/5 hover:bg-slate-200/50 dark:hover:bg-white/5 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  <FiHeart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
                  {isFavorited ? 'Saved in Wishlist' : 'Add to Wishlist'}
                </button>

                {/* Compare Checkbox */}
                <button
                  onClick={handleCompareToggle}
                  className={`flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl border transition-all ${
                    isCompared 
                      ? 'border-primary/20 bg-primary/10 text-primary dark:border-accent/20 dark:bg-accent/10 dark:text-accent' 
                      : 'border-slate-200 dark:border-white/5 hover:bg-slate-200/50 dark:hover:bg-white/5 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  <FiRefreshCw className="w-4 h-4" />
                  {isCompared ? 'Added to Compare' : 'Compare Product'}
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Section: Tabs Container (Description, Specs, Reviews) */}
        <section className="glass-card rounded-3xl border border-white/5 overflow-hidden">
          <div className="flex border-b border-slate-200/5 dark:border-white/5 bg-slate-900/10">
            {['description', 'specs', 'reviews'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-4 text-center font-display font-bold text-xs sm:text-sm tracking-wider uppercase border-b-2 transition-colors ${
                  activeTab === tab
                    ? 'border-primary dark:border-accent text-primary dark:text-accent bg-primary/5 dark:bg-accent/5'
                    : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-white'
                }`}
              >
                {tab === 'specs' ? 'Specifications' : tab}
              </button>
            ))}
          </div>

          <div className="p-6 sm:p-8">
            {/* Tab 1: Description Content */}
            {activeTab === 'description' && (
              <div className="space-y-4 leading-relaxed text-sm sm:text-base text-slate-500 dark:text-slate-400">
                <h3 className="font-display font-bold text-lg text-slate-850 dark:text-slate-100">About the {product.name}</h3>
                <p>{product.description}</p>
                <p>
                  Built under rigorous inspection and utilizing only top-tier components, ShopSphere objects are designed to combine high-performance longevity with modern elegance. Enjoy free shipping on orders over $150 and our secure 30-day money-back guarantee policy.
                </p>
              </div>
            )}

            {/* Tab 2: Specifications Table Content */}
            {activeTab === 'specs' && (
              <div className="max-w-2xl">
                <h3 className="font-display font-bold text-lg text-slate-850 dark:text-slate-100 mb-4">Technical Specifications</h3>
                <table className="w-full text-sm text-left">
                  <tbody>
                    {Object.entries(product.specs).map(([key, value]) => (
                      <tr key={key} className="border-b border-slate-200/5 dark:border-white/5">
                        <td className="py-3.5 pr-4 font-bold text-slate-700 dark:text-slate-400 w-1/3">{key}</td>
                        <td className="py-3.5 text-slate-550 dark:text-slate-350">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Tab 3: Reviews Panel & Submission Form */}
            {activeTab === 'reviews' && (
              <div className="space-y-8">
                
                {/* Header review block */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200/5 dark:border-white/5 pb-6">
                  <div>
                    <h3 className="font-display font-bold text-lg text-slate-850 dark:text-slate-100">Customer Ratings</h3>
                    <p className="text-xs text-slate-400">Verified purchases and feedback ratings.</p>
                  </div>
                  {!reviewFormOpen && (
                    <button
                      onClick={() => setReviewFormOpen(true)}
                      className="bg-primary/10 hover:bg-primary text-primary hover:text-white dark:bg-accent/10 dark:hover:bg-accent dark:text-accent dark:hover:text-slate-900 px-5 py-2.5 rounded-xl font-bold text-xs tracking-wider transition-colors"
                    >
                      Write A Review
                    </button>
                  )}
                </div>

                {/* Review Form slide */}
                {reviewFormOpen && (
                  <motion.form 
                    initial={{ opacity: 0, y: -10 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    onSubmit={handleReviewSubmit}
                    className="p-5 rounded-2xl border border-white/5 bg-slate-900/10 space-y-4 max-w-xl"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold uppercase text-slate-400 tracking-wider">Review Details</span>
                      <button 
                        type="button" 
                        onClick={() => setReviewFormOpen(false)}
                        className="text-xs text-rose-500 hover:underline"
                      >
                        Cancel
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name field */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500">Your Name</label>
                        <input
                          type="text"
                          required
                          value={newReview.name}
                          onChange={(e) => setNewReview(prev => ({ ...prev, name: e.target.value }))}
                          className="w-full bg-slate-950/20 border border-slate-200/5 dark:border-white/5 px-3 py-2 rounded-xl text-sm focus:outline-none focus:border-primary dark:focus:border-accent"
                          placeholder="e.g. Liam N."
                        />
                      </div>

                      {/* Stars field */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 block">Rating</label>
                        <div className="flex items-center gap-1.5 pt-1.5">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setNewReview(prev => ({ ...prev, rating: star }))}
                              className="text-amber-400 hover:scale-110 transition-transform"
                            >
                              <FiStar className={`w-5 h-5 ${star <= newReview.rating ? 'fill-current' : ''}`} />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Comment text */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500">Review Message</label>
                      <textarea
                        required
                        rows="3"
                        value={newReview.comment}
                        onChange={(e) => setNewReview(prev => ({ ...prev, comment: e.target.value }))}
                        className="w-full bg-slate-950/20 border border-slate-200/5 dark:border-white/5 p-3 rounded-xl text-sm focus:outline-none focus:border-primary dark:focus:border-accent resize-none"
                        placeholder="Write your honest experience with the product..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-xl font-bold text-xs tracking-wider transition-colors shadow-md"
                    >
                      Submit Review
                    </button>
                  </motion.form>
                )}

                {/* Reviews List */}
                <div className="space-y-6">
                  {allReviews.map((rev, index) => (
                    <div key={rev.id || index} className="space-y-2 border-b border-slate-200/5 dark:border-white/5 pb-5">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-slate-800 dark:text-slate-100">{rev.name}</span>
                        <span className="text-[10px] text-slate-400">{rev.date}</span>
                      </div>
                      <div className="flex items-center text-amber-400 gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <FiStar key={i} className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-current' : ''}`} />
                        ))}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-550 dark:text-slate-450 leading-relaxed">
                        {rev.comment}
                      </p>
                    </div>
                  ))}
                </div>

              </div>
            )}
          </div>
        </section>

      </div>
    </div>
  );
};

export default Details;
