import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from './ToastContext';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { addToast } = useToast();

  const [wishlistItems, setWishlistItems] = useState(() => {
    const saved = localStorage.getItem('booknest_wishlist');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse wishlist', e);
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('booknest_wishlist', JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  const isInWishlist = (bookId) => {
    return wishlistItems.some(b => b.id === bookId);
  };

  const toggleWishlist = (book) => {
    if (isInWishlist(book.id)) {
      setWishlistItems(prev => prev.filter(b => b.id !== book.id));
      addToast(`Removed "${book.title}" from your wishlist.`, 'info');
    } else {
      setWishlistItems(prev => [book, ...prev]);
      addToast(`Saved "${book.title}" to your wishlist!`, 'success');
    }
  };

  const removeFromWishlist = (bookId) => {
    setWishlistItems(prev => prev.filter(b => b.id !== bookId));
  };

  const clearWishlist = () => {
    setWishlistItems([]);
    addToast('Wishlist cleared.', 'info');
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        wishlistCount: wishlistItems.length,
        isInWishlist,
        toggleWishlist,
        removeFromWishlist,
        clearWishlist
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used within WishlistProvider');
  return context;
};
