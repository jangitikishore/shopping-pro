import React, { createContext, useContext, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiCheckCircle, FiAlertCircle, FiInfo, FiX, FiAlertTriangle } from 'react-icons/fi';

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);

    // Remove toast after 3.5 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 3500);
  }, []);

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  // Map icon based on type
  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return <FiCheckCircle className="text-emerald-400 w-5 h-5 flex-shrink-0" />;
      case 'error':
        return <FiAlertCircle className="text-rose-400 w-5 h-5 flex-shrink-0" />;
      case 'warning':
        return <FiAlertTriangle className="text-amber-400 w-5 h-5 flex-shrink-0" />;
      case 'info':
      default:
        return <FiInfo className="text-sky-400 w-5 h-5 flex-shrink-0" />;
    }
  };

  // Map border / shadow colors based on theme type
  const getColors = (type) => {
    switch (type) {
      case 'success':
        return 'border-emerald-500/20 shadow-emerald-500/5 bg-slate-900/90 text-slate-100';
      case 'error':
        return 'border-rose-500/20 shadow-rose-500/5 bg-slate-900/90 text-slate-100';
      case 'warning':
        return 'border-amber-500/20 shadow-amber-500/5 bg-slate-900/90 text-slate-100';
      case 'info':
      default:
        return 'border-sky-500/20 shadow-sky-500/5 bg-slate-900/90 text-slate-100';
    }
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      
      {/* Toast Portal Container */}
      <div className="fixed bottom-5 right-5 z-[9999] flex flex-col gap-3 w-full max-w-sm pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.2 } }}
              layout
              className={`pointer-events-auto flex items-start gap-3 p-4 rounded-xl border backdrop-blur-md shadow-lg ${getColors(toast.type)}`}
            >
              {getIcon(toast.type)}
              <div className="flex-1 text-sm font-medium leading-relaxed pr-2">
                {toast.message}
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="text-slate-400 hover:text-slate-200 transition-colors p-0.5 rounded-lg hover:bg-white/5"
              >
                <FiX className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};
