import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Login = () => {
  const { login, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  // Fetch from where user came from, or default to Home
  const redirectPath = location.state?.from?.pathname || '/';

  // Check if already authenticated, or if rememberMe email is present
  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectPath, { replace: true });
    }

    const rememberedEmail = localStorage.getItem('shopsphere_remembered_email');
    if (rememberedEmail) {
      setFormData((prev) => ({ ...prev, email: rememberedEmail }));
      setRememberMe(true);
    }
  }, [isAuthenticated, navigate, redirectPath]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const tempErrors = {};
    if (!formData.email) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Invalid email address';
    }
    if (!formData.password) {
      tempErrors.password = 'Password is required';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const result = await login(formData.email, formData.password, rememberMe);
    if (result.success) {
      showToast(result.message, 'success');
      navigate(redirectPath, { replace: true });
    } else {
      showToast(result.message, 'error');
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12 bg-mesh">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 25 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md rounded-3xl glass-card p-8 shadow-2xl border border-white/5"
      >
        <div className="text-center mb-8">
          <h1 className="font-display font-extrabold text-3xl tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
            Welcome Back
          </h1>
          <p className="text-sm text-slate-400">Log in to manage your cart and view orders.</p>
          <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-amber-500 text-center font-medium">
            ⚠️ <strong>Demo Mode:</strong> This is a frontend-only mock website. Please do not enter real email addresses or passwords.
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email Input */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-400 dark:text-slate-300 uppercase tracking-wider block">Email Address</label>
            <div className="relative">
              <FiMail className="absolute left-3 top-3.5 text-slate-500 w-4 h-4" />
              <input
                type="email"
                name="email"
                placeholder="example@mail.com"
                value={formData.email}
                onChange={handleInputChange}
                className={`w-full bg-slate-950/20 dark:bg-white/5 border pl-9 pr-4 py-3 rounded-xl text-sm focus:outline-none focus:border-primary dark:focus:border-accent ${
                  errors.email ? 'border-rose-500' : 'border-slate-200/10 dark:border-white/5'
                }`}
              />
            </div>
            {errors.email && <p className="text-rose-500 text-xs mt-1 font-medium">{errors.email}</p>}
          </div>

          {/* Password Input */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-400 dark:text-slate-300 uppercase tracking-wider block">Password</label>
            <div className="relative">
              <FiLock className="absolute left-3 top-3.5 text-slate-500 w-4 h-4" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="••••••"
                value={formData.password}
                onChange={handleInputChange}
                className={`w-full bg-slate-950/20 dark:bg-white/5 border pl-9 pr-10 py-3 rounded-xl text-sm focus:outline-none focus:border-primary dark:focus:border-accent ${
                  errors.password ? 'border-rose-500' : 'border-slate-200/10 dark:border-white/5'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3.5 text-slate-500 hover:text-slate-300"
              >
                {showPassword ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && <p className="text-rose-500 text-xs mt-1 font-medium">{errors.password}</p>}
          </div>

          {/* Remember Me Option */}
          <div className="flex items-center justify-between py-1 text-xs">
            <label className="flex items-center gap-2 text-slate-600 dark:text-slate-400 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-slate-300 text-primary focus:ring-primary w-4 h-4"
              />
              Remember Me
            </label>
            <a href="#" className="font-semibold text-primary dark:text-accent hover:underline">
              Forgot Password?
            </a>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold text-sm tracking-wide shadow-md shadow-primary/20 hover:scale-102 transition-all mt-2"
          >
            Log In
          </button>
        </form>

        <p className="text-center text-xs text-slate-400 mt-6">
          Don't have an account?{' '}
          <Link to="/signup" className="text-primary dark:text-accent font-bold hover:underline">
            Sign Up
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
