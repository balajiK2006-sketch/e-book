import React, { useState, useRef, useEffect } from 'react';
import { 
  BookOpen, 
  Search, 
  ShoppingCart, 
  Heart, 
  User, 
  Menu, 
  X, 
  ChevronDown, 
  LogOut, 
  Package, 
  UserCheck, 
  Sparkles,
  Layers,
  ShieldCheck
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';
import { useBooks } from '../../context/BookContext';

export const Navbar = ({ currentView, onNavigate, onSelectBook }) => {
  const { totalItemsCount, subtotal, openCartDrawer } = useCart();
  const { wishlistCount } = useWishlist();
  const { currentUser, isAdmin, logout } = useAuth();
  const { books, searchQuery, setSearchQuery, setSelectedCategory } = useBooks();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [localSearchInput, setLocalSearchInput] = useState('');

  const searchRef = useRef(null);
  const userMenuRef = useRef(null);

  // Search preview matches
  const searchResultsPreview = localSearchInput.trim()
    ? books.filter(b => 
        b.title.toLowerCase().includes(localSearchInput.toLowerCase()) ||
        b.author.toLowerCase().includes(localSearchInput.toLowerCase()) ||
        (b.categoryName || '').toLowerCase().includes(localSearchInput.toLowerCase())
      ).slice(0, 5)
    : [];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setIsSearchOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setIsUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();
    setSearchQuery(localSearchInput);
    setIsSearchOpen(false);
    onNavigate('catalog');
  };

  const handleSelectSearchResult = (book) => {
    setIsSearchOpen(false);
    setLocalSearchInput('');
    if (onSelectBook) {
      onSelectBook(book.id);
    } else {
      onNavigate('book-details', book.id);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-200/80 shadow-xs">
      
      {/* Top Banner */}
      <div className="bg-[#1F2937] text-slate-200 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 bg-[#F59E0B]/20 text-[#F59E0B] font-semibold px-2 py-0.5 rounded text-[11px]">
              <Sparkles className="w-3 h-3" />
              SPECIAL OFFER
            </span>
            <span className="text-slate-300 hidden sm:inline">
              Get up to 30% off selected titles. Free shipping on orders over $40!
            </span>
            <span className="text-slate-300 sm:hidden">
              Free delivery on orders over $40!
            </span>
          </div>

          <div className="flex items-center gap-4 text-slate-300 text-xs">
            <span className="hidden md:inline">24/7 Reader Support</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-6">
          
          {/* Logo */}
          <button 
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 group text-left focus:outline-none flex-shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-[#1F2937] flex items-center justify-center text-[#F59E0B] shadow-sm">
              <BookOpen className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <span className="text-2xl font-serif font-bold text-[#111827] tracking-tight">
                Book<span className="text-[#F59E0B]">Verse</span>
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#6B7280]">
            <button
              onClick={() => onNavigate('home')}
              className={`hover:text-[#111827] transition-colors ${currentView === 'home' ? 'text-[#111827] font-bold border-b-2 border-[#1F2937] pb-1' : ''}`}
            >
              Home
            </button>
            <button
              onClick={() => onNavigate('categories')}
              className={`hover:text-[#111827] transition-colors ${currentView === 'categories' ? 'text-[#111827] font-bold border-b-2 border-[#1F2937] pb-1' : ''}`}
            >
              Categories
            </button>
            <button
              onClick={() => {
                setSelectedCategory('all');
                onNavigate('catalog');
              }}
              className={`hover:text-[#111827] transition-colors ${currentView === 'catalog' ? 'text-[#111827] font-bold border-b-2 border-[#1F2937] pb-1' : ''}`}
            >
              Best Sellers
            </button>
            <button
              onClick={() => {
                setSelectedCategory('all');
                onNavigate('catalog');
              }}
              className="hover:text-[#111827] transition-colors"
            >
              New Arrivals
            </button>
          </nav>

          {/* Search Bar with Autocomplete */}
          <div ref={searchRef} className="hidden md:block flex-1 max-w-sm relative">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                placeholder="Search titles, authors, genres..."
                value={localSearchInput}
                onChange={(e) => {
                  setLocalSearchInput(e.target.value);
                  setIsSearchOpen(true);
                }}
                onFocus={() => setIsSearchOpen(true)}
                className="w-full pl-9 pr-16 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-[#111827] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/30 focus:border-[#F59E0B]"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 px-2.5 py-1 bg-[#1F2937] hover:bg-slate-800 text-white text-[10px] font-bold rounded-lg transition-colors"
              >
                Search
              </button>
            </form>

            {/* Dropdown search preview */}
            {isSearchOpen && localSearchInput.trim().length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden z-50 animate-slide-down">
                {searchResultsPreview.length > 0 ? (
                  <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
                    {searchResultsPreview.map(book => (
                      <button
                        key={book.id}
                        onClick={() => handleSelectSearchResult(book)}
                        className="w-full p-3 flex items-center gap-3 hover:bg-slate-50 text-left transition-colors"
                      >
                        <img src={book.coverImage} alt={book.title} className="w-9 h-12 object-cover rounded shadow-xs flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-[#111827] truncate">{book.title}</p>
                          <p className="text-[11px] text-[#6B7280] truncate">by {book.author}</p>
                          <span className="text-[11px] font-mono font-bold text-[#1F2937]">
                            ${(book.discountPrice || book.price).toFixed(2)}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 text-center text-xs text-[#6B7280]">
                    No books found matching "{localSearchInput}"
                  </div>
                )}
                <button
                  onClick={handleSearchSubmit}
                  className="w-full py-2 bg-slate-50 text-[11px] font-semibold text-center text-[#2563EB] hover:bg-slate-100 border-t border-slate-100"
                >
                  View all matching books →
                </button>
              </div>
            )}
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center gap-3">
            
            {/* Wishlist */}
            <button
              onClick={() => onNavigate('profile', 'wishlist')}
              className="relative p-2.5 rounded-xl text-[#6B7280] hover:text-[#111827] hover:bg-slate-50 transition-colors"
              title="Saved Wishlist"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Shopping Cart Drawer Trigger */}
            <button
              onClick={openCartDrawer}
              className="relative flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#111827] text-xs font-bold transition-colors"
              aria-label="Cart"
            >
              <div className="relative">
                <ShoppingCart className="w-4 h-4 text-[#1F2937]" />
                {totalItemsCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-4 h-4 bg-[#F59E0B] text-[#111827] text-[10px] font-extrabold rounded-full flex items-center justify-center">
                    {totalItemsCount}
                  </span>
                )}
              </div>
              <span className="font-mono hidden sm:inline">${subtotal.toFixed(2)}</span>
            </button>

            {/* User Profile Menu */}
            <div ref={userMenuRef} className="relative">
              <button
                onClick={() => setIsUserDropdownOpen(prev => !prev)}
                className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-50 transition-colors focus:outline-none"
              >
                <img
                  src={currentUser?.avatar || 'https://api.dicebear.com/7.x/initials/svg?seed=User'}
                  alt={currentUser?.name || 'User'}
                  className="w-8 h-8 rounded-full object-cover ring-2 ring-slate-200"
                />
                <ChevronDown className="w-3.5 h-3.5 text-[#6B7280] hidden sm:block" />
              </button>

              {isUserDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50 animate-slide-down">
                  <div className="px-3 py-2 border-b border-slate-100">
                    <p className="text-xs font-bold text-[#111827] truncate">{currentUser?.name}</p>
                    <p className="text-[11px] text-[#6B7280] truncate">{currentUser?.email}</p>
                  </div>
                  <div className="py-1 space-y-0.5 text-xs">
                    <button
                      onClick={() => {
                        setIsUserDropdownOpen(false);
                        onNavigate('profile', 'profile');
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-[#111827] hover:bg-slate-50 rounded-lg text-left font-medium"
                    >
                      <UserCheck className="w-4 h-4 text-slate-400" />
                      <span>My Profile</span>
                    </button>
                    <button
                      onClick={() => {
                        setIsUserDropdownOpen(false);
                        onNavigate('profile', 'orders');
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-[#111827] hover:bg-slate-50 rounded-lg text-left font-medium"
                    >
                      <Package className="w-4 h-4 text-slate-400" />
                      <span>My Orders</span>
                    </button>
                    <button
                      onClick={() => {
                        setIsUserDropdownOpen(false);
                        onNavigate('profile', 'wishlist');
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-[#111827] hover:bg-slate-50 rounded-lg text-left font-medium"
                    >
                      <Heart className="w-4 h-4 text-slate-400" />
                      <span>Wishlist ({wishlistCount})</span>
                    </button>
                  </div>
                  <div className="pt-1 border-t border-slate-100">
                    <button
                      onClick={() => {
                        setIsUserDropdownOpen(false);
                        logout();
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-rose-600 hover:bg-rose-50 rounded-lg text-left text-xs font-bold"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(prev => !prev)}
              className="p-2 rounded-xl text-[#6B7280] lg:hidden hover:bg-slate-100"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-4 shadow-xl">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search books, authors, ISBN..."
              value={localSearchInput}
              onChange={(e) => setLocalSearchInput(e.target.value)}
              className="w-full pl-9 pr-16 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 px-2.5 py-1 bg-[#1F2937] text-white text-xs font-bold rounded-lg">
              Search
            </button>
          </form>

          <div className="grid grid-cols-2 gap-2 text-xs font-bold">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onNavigate('home');
              }}
              className="p-3 bg-slate-50 rounded-xl text-left hover:bg-slate-100 text-[#111827]"
            >
              Home
            </button>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onNavigate('categories');
              }}
              className="p-3 bg-slate-50 rounded-xl text-left hover:bg-slate-100 text-[#111827]"
            >
              Categories
            </button>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onNavigate('catalog');
              }}
              className="p-3 bg-slate-50 rounded-xl text-left hover:bg-slate-100 text-[#111827]"
            >
              Best Sellers
            </button>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onNavigate('cart');
              }}
              className="p-3 bg-slate-50 rounded-xl text-left hover:bg-slate-100 text-[#111827]"
            >
              Cart (${subtotal.toFixed(2)})
            </button>
          </div>
        </div>
      )}

    </header>
  );
};
