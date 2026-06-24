import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useToast } from '../../context/ToastContext';
import { 
  FiGithub, FiTwitter, FiInstagram, FiLinkedin, 
  FiMail, FiPhone, FiMapPin, FiSend 
} from 'react-icons/fi';

const Footer = () => {
  const [email, setEmail] = useState('');
  const { showToast } = useToast();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    
    // Regular expression for basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }

    showToast('Subscribed successfully! Thank you for joining our newsletter.', 'success');
    setEmail('');
  };

  return (
    <footer className="w-full bg-[#030510] border-t border-slate-200/5 dark:border-white/5 text-slate-400 py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Brand Section */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold shadow-md shadow-primary/20">
              S
            </div>
            <span className="font-display font-extrabold text-xl tracking-tight text-slate-800 dark:text-white">
              Shop<span className="text-primary dark:text-accent">Sphere</span>
            </span>
          </div>
          <p className="text-sm leading-relaxed">
            Discover a premium shopping universe. We curate high-grade electronics, fashion, beauty products, and modern furniture to elevate your lifestyle.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a href="#" className="p-2 rounded-xl bg-slate-800/40 hover:bg-primary dark:bg-white/5 dark:hover:bg-accent hover:text-white transition-colors" aria-label="Github"><FiGithub className="w-4 h-4" /></a>
            <a href="#" className="p-2 rounded-xl bg-slate-800/40 hover:bg-primary dark:bg-white/5 dark:hover:bg-accent hover:text-white transition-colors" aria-label="Twitter"><FiTwitter className="w-4 h-4" /></a>
            <a href="#" className="p-2 rounded-xl bg-slate-800/40 hover:bg-primary dark:bg-white/5 dark:hover:bg-accent hover:text-white transition-colors" aria-label="Instagram"><FiInstagram className="w-4 h-4" /></a>
            <a href="#" className="p-2 rounded-xl bg-slate-800/40 hover:bg-primary dark:bg-white/5 dark:hover:bg-accent hover:text-white transition-colors" aria-label="Linkedin"><FiLinkedin className="w-4 h-4" /></a>
          </div>
        </div>

        {/* Shop Navigation */}
        <div>
          <h3 className="font-display font-bold text-slate-800 dark:text-white text-md tracking-wider uppercase mb-5">Shop Categories</h3>
          <ul className="space-y-3 text-sm">
            <li><Link to="/products?category=Electronics" className="hover:text-primary dark:hover:text-accent transition-colors">Electronics</Link></li>
            <li><Link to="/products?category=Fashion" className="hover:text-primary dark:hover:text-accent transition-colors">Fashion Apparel</Link></li>
            <li><Link to="/products?category=Furniture" className="hover:text-primary dark:hover:text-accent transition-colors">Home Furniture</Link></li>
            <li><Link to="/products?category=Shoes" className="hover:text-primary dark:hover:text-accent transition-colors">Premium Shoes</Link></li>
            <li><Link to="/products?category=Beauty" className="hover:text-primary dark:hover:text-accent transition-colors">Beauty & Cosmetics</Link></li>
          </ul>
        </div>

        {/* Support Navigation */}
        <div>
          <h3 className="font-display font-bold text-slate-800 dark:text-white text-md tracking-wider uppercase mb-5">Help & Info</h3>
          <ul className="space-y-3 text-sm">
            <li><Link to="/compare" className="hover:text-primary dark:hover:text-accent transition-colors">Product Comparison</Link></li>
            <li><a href="#" className="hover:text-primary dark:hover:text-accent transition-colors">Track Orders</a></li>
            <li><a href="#" className="hover:text-primary dark:hover:text-accent transition-colors">Shipping Rates</a></li>
            <li><a href="#" className="hover:text-primary dark:hover:text-accent transition-colors">Returns & Refunds</a></li>
            <li><a href="#" className="hover:text-primary dark:hover:text-accent transition-colors">FAQ & Support</a></li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div className="space-y-4">
          <h3 className="font-display font-bold text-slate-800 dark:text-white text-md tracking-wider uppercase mb-5">Stay Updated</h3>
          <p className="text-sm leading-relaxed">
            Subscribe to get notifications about exclusive drops, discount codes, and seasonal events.
          </p>
          <form onSubmit={handleSubscribe} className="flex gap-2">
            <div className="relative flex-1">
              <FiMail className="absolute left-3 top-3.5 text-slate-500 w-4 h-4" />
              <input 
                type="email" 
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-slate-900/50 border border-slate-200/5 dark:border-white/5 pl-9 pr-3 py-3 rounded-xl text-slate-200 text-sm focus:outline-none focus:border-primary dark:focus:border-accent"
              />
            </div>
            <button 
              type="submit"
              className="bg-primary hover:bg-primary-hover text-white p-3.5 rounded-xl hover:scale-105 transition-transform"
              aria-label="Subscribe"
            >
              <FiSend className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200/5 dark:border-white/5 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <p>© 2026 ShopSphere E-Commerce. All rights reserved. Created for premium portfolios.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:underline">Privacy Policy</a>
          <a href="#" className="hover:underline">Terms of Service</a>
          <a href="#" className="hover:underline">Sitemap</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
