import React, { createContext, useContext, useReducer, useEffect, useRef } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from './AuthContext';

const CartContext = createContext();

const CART_STORAGE_KEY = 'shopsphere_cart';
const COUPON_STORAGE_KEY = 'shopsphere_coupon';

const initialState = {
  cartItems: [],
  appliedCoupon: null,
};

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'SET_CART': {
      return {
        ...state,
        cartItems: action.payload.items || [],
        appliedCoupon: action.payload.appliedCoupon || null,
      };
    }

    case 'ADD_TO_CART': {
      const { product, quantity, color, size } = action.payload;
      
      const existingItemIndex = state.cartItems.findIndex(
        item => item.id === product.id && 
                item.selectedColor === color && 
                item.selectedSize === size
      );

      let newCartItems;
      if (existingItemIndex > -1) {
        newCartItems = [...state.cartItems];
        newCartItems[existingItemIndex].quantity += quantity;
      } else {
        newCartItems = [
          ...state.cartItems,
          {
            id: product.id,
            name: product.name,
            category: product.category,
            price: product.price,
            discount: product.discount,
            image: product.images[0],
            selectedColor: color,
            selectedSize: size,
            quantity: quantity,
          }
        ];
      }
      return { ...state, cartItems: newCartItems };
    }

    case 'REMOVE_FROM_CART': {
      const { id, color, size } = action.payload;
      const newCartItems = state.cartItems.filter(
        item => !(item.id === id && item.selectedColor === color && item.selectedSize === size)
      );
      return { ...state, cartItems: newCartItems };
    }

    case 'UPDATE_QUANTITY': {
      const { id, color, size, quantity } = action.payload;
      const newCartItems = state.cartItems.map(item => {
        if (item.id === id && item.selectedColor === color && item.selectedSize === size) {
          return { ...item, quantity: Math.max(1, quantity) };
        }
        return item;
      });
      return { ...state, cartItems: newCartItems };
    }

    case 'APPLY_COUPON': {
      return { ...state, appliedCoupon: action.payload };
    }

    case 'REMOVE_COUPON': {
      return { ...state, appliedCoupon: null };
    }

    case 'CLEAR_CART': {
      return { ...state, cartItems: [], appliedCoupon: null };
    }

    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const { currentUser, isAuthenticated } = useAuth();
  
  // Refs to manage synchronization loops
  const loadedUserId = useRef(null);
  const isFetchingCart = useRef(false);

  // 1. Fetch Cart from Firestore on login or switch to LocalStorage on logout
  useEffect(() => {
    const fetchUserCart = async () => {
      if (isAuthenticated && currentUser) {
        isFetchingCart.current = true;
        try {
          const cartDocRef = doc(db, 'carts', currentUser.id);
          const cartDocSnap = await getDoc(cartDocRef);
          
          if (cartDocSnap.exists()) {
            const data = cartDocSnap.data();
            dispatch({ type: 'SET_CART', payload: data });
          } else {
            // If they have items in local storage, we sync those to firestore
            const localItems = localStorage.getItem(CART_STORAGE_KEY);
            const localCoupon = localStorage.getItem(COUPON_STORAGE_KEY);
            const items = localItems ? JSON.parse(localItems) : [];
            const appliedCoupon = localCoupon ? JSON.parse(localCoupon) : null;
            
            await setDoc(cartDocRef, { items, appliedCoupon });
            dispatch({ type: 'SET_CART', payload: { items, appliedCoupon } });
          }
          loadedUserId.current = currentUser.id;
        } catch (error) {
          console.error("Error loading cart from Firestore:", error);
        } finally {
          isFetchingCart.current = false;
        }
      } else {
        // Guest mode/logged out - fetch from localStorage or clear
        const localItems = localStorage.getItem(CART_STORAGE_KEY);
        const localCoupon = localStorage.getItem(COUPON_STORAGE_KEY);
        
        dispatch({ 
          type: 'SET_CART', 
          payload: { 
            items: localItems ? JSON.parse(localItems) : [], 
            appliedCoupon: localCoupon ? JSON.parse(localCoupon) : null 
          } 
        });
        loadedUserId.current = null;
      }
    };

    fetchUserCart();
  }, [currentUser, isAuthenticated]);

  // 2. Sync to Firestore (if logged in) or LocalStorage (if guest) on state changes
  useEffect(() => {
    if (isFetchingCart.current) return; // Skip saving while we are actively downloading from db

    const syncCart = async () => {
      if (isAuthenticated && currentUser && loadedUserId.current === currentUser.id) {
        try {
          const cartDocRef = doc(db, 'carts', currentUser.id);
          await setDoc(cartDocRef, {
            items: state.cartItems,
            appliedCoupon: state.appliedCoupon
          });
        } catch (error) {
          console.error("Error syncing cart to Firestore:", error);
        }
      } else if (!isAuthenticated) {
        // Sync guest cart to local storage
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cartItems));
        if (state.appliedCoupon) {
          localStorage.setItem(COUPON_STORAGE_KEY, JSON.stringify(state.appliedCoupon));
        } else {
          localStorage.removeItem(COUPON_STORAGE_KEY);
        }
      }
    };

    syncCart();
  }, [state.cartItems, state.appliedCoupon, currentUser, isAuthenticated]);

  // Actions
  const addToCart = (product, quantity = 1, color = null, size = null) => {
    const chosenColor = color || (product.colors && product.colors[0]?.name) || "Default";
    const chosenSize = size || (product.sizes && product.sizes[0]) || "Standard";

    dispatch({
      type: 'ADD_TO_CART',
      payload: { product, quantity, color: chosenColor, size: chosenSize },
    });
  };

  const removeFromCart = (id, color, size) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: { id, color, size } });
  };

  const updateQuantity = (id, color, size, quantity) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, color, size, quantity } });
  };

  const applyCoupon = (code) => {
    const formattedCode = code.trim().toUpperCase();
    if (formattedCode === 'SAVE10') {
      dispatch({ type: 'APPLY_COUPON', payload: { code: 'SAVE10', discount: 10 } });
      return { success: true, message: '10% Coupon Applied!' };
    } else if (formattedCode === 'SPHERE20') {
      dispatch({ type: 'APPLY_COUPON', payload: { code: 'SPHERE20', discount: 20 } });
      return { success: true, message: '20% Coupon Applied!' };
    }
    return { success: false, message: 'Invalid Coupon Code' };
  };

  const removeCoupon = () => {
    dispatch({ type: 'REMOVE_COUPON' });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  // Pricing Helpers
  const getSubtotal = () => {
    return state.cartItems.reduce((acc, item) => {
      const discountedPrice = item.price * (1 - (item.discount || 0) / 100);
      return acc + (discountedPrice * item.quantity);
    }, 0);
  };

  const subtotal = getSubtotal();
  const discountAmount = state.appliedCoupon ? (subtotal * (state.appliedCoupon.discount / 100)) : 0;
  const shipping = subtotal > 150 || subtotal === 0 ? 0 : 15;
  const tax = (subtotal - discountAmount) * 0.08;
  const total = subtotal - discountAmount + shipping + tax;

  const totalItemsCount = state.cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems: state.cartItems,
        appliedCoupon: state.appliedCoupon,
        addToCart,
        removeFromCart,
        updateQuantity,
        applyCoupon,
        removeCoupon,
        clearCart,
        subtotal,
        discountAmount,
        shipping,
        tax,
        total,
        totalItemsCount
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
