import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { useToast } from './ToastContext';

const VALID_COUPONS = {
  'WELCOME10': { discountPercent: 10, description: '10% New Reader Welcome Discount' },
  'BOOKWORM20': { discountPercent: 20, description: '20% Mega Bookworm Sale' },
  'FREESHIP': { freeShipping: true, description: 'Free Standard & Express Delivery' }
};

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { addToast } = useToast();

  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('booknest_cart');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse cart items', e);
      }
    }
    return [];
  });

  const [appliedCoupon, setAppliedCoupon] = useState(() => {
    const saved = localStorage.getItem('booknest_coupon');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse coupon', e);
      }
    }
    return null;
  });

  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('booknest_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    if (appliedCoupon) {
      localStorage.setItem('booknest_coupon', JSON.stringify(appliedCoupon));
    } else {
      localStorage.removeItem('booknest_coupon');
    }
  }, [appliedCoupon]);

  const addToCart = (book, quantity = 1, format = null) => {
    const chosenFormat = format || book.format || 'Hardcover';
    const effectivePrice = book.discountPrice || book.price;

    setCartItems(prev => {
      const existingIndex = prev.findIndex(item => item.book.id === book.id && item.format === chosenFormat);

      if (existingIndex > -1) {
        const updated = [...prev];
        const newQty = updated[existingIndex].quantity + quantity;
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: Math.min(newQty, book.stock || 99)
        };
        return updated;
      } else {
        return [
          ...prev,
          {
            book,
            quantity: Math.min(quantity, book.stock || 99),
            format: chosenFormat,
            unitPrice: effectivePrice
          }
        ];
      }
    });

    addToast(`Added "${book.title}" to your cart!`, 'success');
  };

  const updateQuantity = (bookId, format, newQty) => {
    if (newQty <= 0) {
      removeFromCart(bookId, format);
      return;
    }

    setCartItems(prev => prev.map(item => {
      if (item.book.id === bookId && (!format || item.format === format)) {
        return { ...item, quantity: Math.min(newQty, item.book.stock || 99) };
      }
      return item;
    }));
  };

  const removeFromCart = (bookId, format = null) => {
    setCartItems(prev => {
      const itemToRemove = prev.find(item => item.book.id === bookId && (!format || item.format === format));
      if (itemToRemove) {
        addToast(`Removed "${itemToRemove.book.title}" from cart.`, 'info');
      }
      return prev.filter(item => !(item.book.id === bookId && (!format || item.format === format)));
    });
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
  };

  const applyCoupon = (code) => {
    const cleanCode = code.trim().toUpperCase();
    if (VALID_COUPONS[cleanCode]) {
      const couponData = { code: cleanCode, ...VALID_COUPONS[cleanCode] };
      setAppliedCoupon(couponData);
      addToast(`Promo code "${cleanCode}" applied successfully!`, 'success');
      return { success: true, coupon: couponData };
    } else {
      addToast('Invalid coupon code. Try WELCOME10 or BOOKWORM20', 'error');
      return { success: false, message: 'Invalid coupon' };
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    addToast('Coupon removed.', 'info');
  };

  // Calculations
  const FREE_SHIPPING_THRESHOLD = 40.0;

  const totalItemsCount = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }, [cartItems]);

  const subtotal = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
  }, [cartItems]);

  const discountAmount = useMemo(() => {
    if (!appliedCoupon || !appliedCoupon.discountPercent) return 0;
    return (subtotal * appliedCoupon.discountPercent) / 100;
  }, [subtotal, appliedCoupon]);

  const rawShippingFee = subtotal >= FREE_SHIPPING_THRESHOLD || appliedCoupon?.freeShipping ? 0 : 4.99;
  const shippingFee = cartItems.length === 0 ? 0 : rawShippingFee;

  const taxAmount = useMemo(() => {
    if (cartItems.length === 0) return 0;
    const taxableAmount = Math.max(0, subtotal - discountAmount);
    return taxableAmount * 0.05; // 5% estimated tax
  }, [subtotal, discountAmount, cartItems]);

  const totalAmount = useMemo(() => {
    if (cartItems.length === 0) return 0;
    return Math.max(0, subtotal - discountAmount + shippingFee + taxAmount);
  }, [subtotal, discountAmount, shippingFee, taxAmount, cartItems]);

  const amountNeededForFreeShipping = useMemo(() => {
    return Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  }, [subtotal]);

  const freeShippingProgress = useMemo(() => {
    if (subtotal >= FREE_SHIPPING_THRESHOLD || appliedCoupon?.freeShipping) return 100;
    return Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  }, [subtotal, appliedCoupon]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        totalItemsCount,
        subtotal,
        discountAmount,
        shippingFee,
        taxAmount,
        totalAmount,
        appliedCoupon,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        amountNeededForFreeShipping,
        freeShippingProgress,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        openCartDrawer: () => setIsCartDrawerOpen(true),
        closeCartDrawer: () => setIsCartDrawerOpen(false),
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        applyCoupon,
        removeCoupon
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};
