import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Signup = () => {
  const { signup, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState({ score: 0, text: '', color: 'bg-slate-700' });

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  // Handle password strength calculation
  const calculatePasswordStrength = (pass) => {
    if (!pass) {
      setPasswordStrength({ score: 0, text: '', color: 'bg-slate-700' });
      return;
    }
    
    let score = 0;
    if (pass.length >= 6) score += 1;
    if (pass.length >= 10) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;

    let text = '';
    let color = '';

    if (score <= 2) {
      text = 'Weak';
      color = 'bg-rose-500';
    } else if (score <= 4) {
      text = 'Medium';
      color = 'bg-amber-500';
    } else {
      text = 'Strong';
      color = 'bg-emerald-500';
    }

    setPasswordStrength({ score, text, color });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    if (name === 'password') {
      calculatePasswordStrength(value);
    }

    // Clear error for field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const tempErrors = {};
    if (!formData.fullName.trim()) tempErrors.fullName = 'Full name is required';
    
    if (!formData.email) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Invalid email address';
    }

    if (!formData.password) {
      tempErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters';
    }

    if (!formData.confirmPassword) {
      tempErrors.confirmPassword = 'Confirm password is required';
    } else if (formData.confirmPassword !== formData.password) {
      tempErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const result = await signup(formData);
    if (result.success) {
      showToast(result.message, 'success');
      navigate('/login');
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
            Create Account
          </h1>
          <p className="text-sm text-slate-400">Join ShopSphere to explore premium offers.</p>
          <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-amber-500 text-center font-medium">
            ⚠️ <strong>Demo Mode:</strong> This is a frontend-only mock website. Please do not enter real email addresses or passwords.
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Full Name Input */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-400 dark:text-slate-300 uppercase tracking-wider block">Full Name</label>
            <div className="relative">
              <FiUser className="absolute left-3 top-3.5 text-slate-500 w-4 h-4" />
              <input
                type="text"
                name="fullName"
                placeholder="John Doe"
                value={formData.fullName}
                onChange={handleInputChange}
                className={`w-full bg-slate-950/20 dark:bg-white/5 border pl-9 pr-4 py-3 rounded-xl text-sm focus:outline-none focus:border-primary dark:focus:border-accent ${
                  errors.fullName ? 'border-rose-500' : 'border-slate-200/10 dark:border-white/5'
                }`}
              />
            </div>
            {errors.fullName && <p className="text-rose-500 text-xs mt-1 font-medium">{errors.fullName}</p>}
          </div>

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

            {/* Password Strength Indicator */}
            {formData.password && (
              <div className="space-y-1.5 pt-1.5">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase text-slate-400">
                  <span>Password Strength</span>
                  <span className={passwordStrength.score <= 2 ? 'text-rose-400' : passwordStrength.score <= 4 ? 'text-amber-400' : 'text-emerald-400'}>
                    {passwordStrength.text}
                  </span>
                </div>
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden flex gap-0.5">
                  <div className={`h-full ${passwordStrength.color} transition-all duration-300`} style={{ width: `${(passwordStrength.score / 5) * 100}%` }} />
                </div>
              </div>
            )}
            
            {errors.password && <p className="text-rose-500 text-xs mt-1 font-medium">{errors.password}</p>}
          </div>

          {/* Confirm Password Input */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-400 dark:text-slate-300 uppercase tracking-wider block">Confirm Password</label>
            <div className="relative">
              <FiLock className="absolute left-3 top-3.5 text-slate-500 w-4 h-4" />
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="••••••"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                className={`w-full bg-slate-950/20 dark:bg-white/5 border pl-9 pr-10 py-3 rounded-xl text-sm focus:outline-none focus:border-primary dark:focus:border-accent ${
                  errors.confirmPassword ? 'border-rose-500' : 'border-slate-200/10 dark:border-white/5'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-3.5 text-slate-500 hover:text-slate-300"
              >
                {showConfirmPassword ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
              </button>
            </div>
            {errors.confirmPassword && <p className="text-rose-500 text-xs mt-1 font-medium">{errors.confirmPassword}</p>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold text-sm tracking-wide shadow-md shadow-primary/20 hover:scale-102 transition-all mt-4"
          >
            Create Account
          </button>
        </form>

        <p className="text-center text-xs text-slate-400 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-primary dark:text-accent font-bold hover:underline">
            Log In
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Signup;
