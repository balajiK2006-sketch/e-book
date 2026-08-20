import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { INITIAL_BOOKS } from '../data/initialBooks';
import { CATEGORIES } from '../data/categories';
import { useToast } from './ToastContext';

const BookContext = createContext();

export const BookProvider = ({ children }) => {
  const { addToast } = useToast();

  const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem('booknest_catalog');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse books from localStorage', e);
      }
    }
    return INITIAL_BOOKS;
  });

  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem('booknest_categories');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse categories', e);
      }
    }
    return CATEGORIES;
  });

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 100]);
  const [minRating, setMinRating] = useState(0);
  const [selectedFormat, setSelectedFormat] = useState('all');
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [sortBy, setSortBy] = useState('featured');

  // Quick view modal state
  const [quickViewBook, setQuickViewBook] = useState(null);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('booknest_catalog', JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem('booknest_categories', JSON.stringify(categories));
  }, [categories]);

  // Filtered & Sorted books calculation
  const filteredBooks = useMemo(() => {
    return books.filter(book => {
      // Search match
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchTitle = book.title.toLowerCase().includes(query);
        const matchAuthor = book.author.toLowerCase().includes(query);
        const matchCategory = (book.categoryName || '').toLowerCase().includes(query);
        const matchTags = book.tags?.some(tag => tag.toLowerCase().includes(query));
        if (!matchTitle && !matchAuthor && !matchCategory && !matchTags) {
          return false;
        }
      }

      // Category match
      if (selectedCategory !== 'all' && book.category !== selectedCategory) {
        return false;
      }

      // Price match (use discount price if available, otherwise regular price)
      const effectivePrice = book.discountPrice || book.price;
      if (effectivePrice < priceRange[0] || effectivePrice > priceRange[1]) {
        return false;
      }

      // Rating match
      if (minRating > 0 && book.rating < minRating) {
        return false;
      }

      // Format match
      if (selectedFormat !== 'all' && book.format !== selectedFormat) {
        return false;
      }

      // In-stock match
      if (onlyInStock && (!book.stock || book.stock <= 0)) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      const priceA = a.discountPrice || a.price;
      const priceB = b.discountPrice || b.price;

      switch (sortBy) {
        case 'price-low':
          return priceA - priceB;
        case 'price-high':
          return priceB - priceA;
        case 'rating':
          return b.rating - a.rating;
        case 'newest':
          return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
        case 'title':
          return a.title.localeCompare(b.title);
        case 'featured':
        default:
          return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
      }
    });
  }, [books, searchQuery, selectedCategory, priceRange, minRating, selectedFormat, onlyInStock, sortBy]);

  // Featured and Best Seller subsets
  const featuredBooks = useMemo(() => books.filter(b => b.isFeatured), [books]);
  const bestSellerBooks = useMemo(() => books.filter(b => b.isBestSeller), [books]);
  const newArrivalBooks = useMemo(() => books.filter(b => b.isNewArrival), [books]);

  // Helper to find book by ID
  const getBookById = (id) => books.find(b => b.id === id);

  // Admin CRUD actions
  const addBook = (newBookData) => {
    const categoryObj = categories.find(c => c.slug === newBookData.category || c.id === newBookData.category);
    const newBook = {
      ...newBookData,
      id: 'b-' + Date.now(),
      rating: newBookData.rating || 5.0,
      reviewCount: newBookData.reviewCount || 1,
      categoryName: categoryObj ? categoryObj.name : 'General',
      coverImage: newBookData.coverImage || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=700&q=80',
      stock: Number(newBookData.stock) || 20,
      price: Number(newBookData.price) || 19.99,
      discountPrice: newBookData.discountPrice ? Number(newBookData.discountPrice) : null,
      tags: newBookData.tags || ['New Title']
    };

    setBooks(prev => [newBook, ...prev]);
    addToast(`"${newBook.title}" was added to the bookstore catalog!`, 'success');
    return newBook;
  };

  const updateBook = (id, updatedData) => {
    const categoryObj = categories.find(c => c.slug === updatedData.category || c.id === updatedData.category);
    setBooks(prev => prev.map(b => {
      if (b.id === id) {
        return {
          ...b,
          ...updatedData,
          categoryName: categoryObj ? categoryObj.name : b.categoryName,
          price: Number(updatedData.price) || b.price,
          discountPrice: updatedData.discountPrice ? Number(updatedData.discountPrice) : null,
          stock: Number(updatedData.stock) || b.stock,
        };
      }
      return b;
    }));
    addToast('Book updated successfully.', 'success');
  };

  const deleteBook = (id) => {
    const target = books.find(b => b.id === id);
    setBooks(prev => prev.filter(b => b.id !== id));
    addToast(`"${target?.title || 'Book'}" has been removed from catalog.`, 'info');
  };

  const resetToDefaultCatalog = () => {
    setBooks(INITIAL_BOOKS);
    setCategories(CATEGORIES);
    addToast('Catalog reset to initial sample books.', 'info');
  };

  const openQuickView = (book) => setQuickViewBook(book);
  const closeQuickView = () => setQuickViewBook(null);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setPriceRange([0, 100]);
    setMinRating(0);
    setSelectedFormat('all');
    setOnlyInStock(false);
    setSortBy('featured');
  };

  return (
    <BookContext.Provider
      value={{
        books,
        categories,
        filteredBooks,
        featuredBooks,
        bestSellerBooks,
        newArrivalBooks,
        getBookById,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        priceRange,
        setPriceRange,
        minRating,
        setMinRating,
        selectedFormat,
        setSelectedFormat,
        onlyInStock,
        setOnlyInStock,
        sortBy,
        setSortBy,
        resetFilters,
        quickViewBook,
        openQuickView,
        closeQuickView,
        addBook,
        updateBook,
        deleteBook,
        resetToDefaultCatalog
      }}
    >
      {children}
    </BookContext.Provider>
  );
};

export const useBooks = () => {
  const context = useContext(BookContext);
  if (!context) throw new Error('useBooks must be used within BookProvider');
  return context;
};
