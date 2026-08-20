import React, { useState } from 'react';
import { 
  Star, 
  ShoppingCart, 
  Heart, 
  Truck, 
  ShieldCheck, 
  Plus, 
  Minus, 
  Check, 
  ArrowRight,
  BookOpen,
  Calendar,
  Layers,
  Sparkles
} from 'lucide-react';
import { useBooks } from '../context/BookContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { ReviewList } from '../components/books/ReviewList';
import { BookCard } from '../components/books/BookCard';

export const BookDetailsView = ({ bookId, onNavigate, onSelectBook }) => {
  const { getBookById, books, setSelectedCategory } = useBooks();
  const { addToCart, cartItems } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const book = getBookById(bookId) || books[0];
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description'); // 'description', 'specs', 'reviews'

  if (!book) return null;

  const isSaved = isInWishlist(book.id);
  const inCart = cartItems.some(item => item.book.id === book.id);
  const effectivePrice = book.discountPrice || book.price;
  const hasDiscount = book.discountPrice && book.discountPrice < book.price;

  const relatedBooks = books
    .filter(b => b.category === book.category && b.id !== book.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(book, quantity);
  };

  const handleBuyNow = () => {
    addToCart(book, quantity);
    onNavigate('checkout');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 text-left">
      
      {/* Breadcrumb navigation */}
      <nav className="flex items-center gap-2 text-xs font-semibold text-[#6B7280]">
        <button onClick={() => onNavigate('home')} className="hover:text-[#111827]">Home</button>
        <span>/</span>
        <button 
          onClick={() => {
            setSelectedCategory(book.category);
            onNavigate('catalog');
          }} 
          className="hover:text-[#111827]"
        >
          {book.categoryName}
        </button>
        <span>/</span>
        <span className="text-[#111827] truncate max-w-xs">{book.title}</span>
      </nav>

      {/* Main Showcase Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left: Large Book Cover */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full max-w-sm aspect-[3/4] rounded-3xl overflow-hidden shadow-xl border-4 border-white book-spine-effect">
            <img
              src={book.coverImage}
              alt={book.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right: Book Metadata & Actions */}
        <div className="lg:col-span-7 space-y-6">
          
          <div>
            <span className="px-3 py-1 bg-slate-100 text-[#1F2937] text-xs font-bold rounded-lg uppercase tracking-wider inline-block mb-3">
              {book.categoryName}
            </span>

            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#111827] leading-tight">
              {book.title}
            </h1>

            <p className="text-sm text-[#6B7280] mt-1.5">
              by <span className="font-semibold text-[#111827]">{book.author}</span>
            </p>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-3">
              <div className="flex items-center text-[#F59E0B]">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(book.rating) ? 'fill-current' : 'text-slate-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-bold text-[#111827]">{book.rating.toFixed(1)}</span>
              <span className="text-xs text-[#6B7280]">
                ({book.reviewCount.toLocaleString()} customer reviews)
              </span>
            </div>
          </div>

          {/* Pricing & Stock */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-extrabold font-mono text-[#111827]">
                ${effectivePrice.toFixed(2)}
              </span>
              {hasDiscount && (
                <>
                  <span className="text-base text-[#6B7280] line-through font-mono">
                    ${book.price.toFixed(2)}
                  </span>
                  <span className="px-2 py-0.5 bg-[#1F2937] text-white text-xs font-bold rounded">
                    Save ${(book.price - book.discountPrice).toFixed(2)}
                  </span>
                </>
              )}
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
              <span>In Stock ({book.stock} copies ready to ship)</span>
            </div>
          </div>

          {/* Description Snippet */}
          <p className="text-sm text-[#6B7280] leading-relaxed">
            {book.description}
          </p>

          {/* Actions */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-4">
              
              {/* Quantity Stepper */}
              <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 p-1">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="p-2 hover:bg-white rounded-lg text-slate-700 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 text-sm font-bold font-mono text-[#111827]">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(q => Math.min(book.stock || 20, q + 1))}
                  className="p-2 hover:bg-white rounded-lg text-slate-700 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Add to Cart */}
              <button
                onClick={handleAddToCart}
                className={`flex-1 py-3.5 px-6 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer ${
                  inCart ? 'bg-emerald-700 text-white' : 'bg-[#1F2937] hover:bg-slate-800 text-white'
                }`}
              >
                {inCart ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>In Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>

              {/* Wishlist */}
              <button
                onClick={() => toggleWishlist(book)}
                className={`p-3.5 rounded-xl border transition-colors cursor-pointer ${
                  isSaved
                    ? 'bg-rose-50 border-rose-200 text-rose-500'
                    : 'border-slate-200 text-slate-400 hover:text-rose-500'
                }`}
                title="Wishlist"
              >
                <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Buy Now Button */}
            <button
              onClick={handleBuyNow}
              className="w-full py-3.5 bg-[#F59E0B] hover:bg-amber-600 text-[#111827] text-xs font-black uppercase tracking-wider rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Buy Now • Instant Checkout</span>
            </button>
          </div>

        </div>
      </div>

      {/* Clearly Separated Tabs Section Below */}
      <div className="space-y-6 pt-6 border-t border-slate-200/80">
        <div className="flex border-b border-slate-200 text-sm font-bold gap-6">
          <button
            onClick={() => setActiveTab('description')}
            className={`pb-4 border-b-2 font-semibold text-xs sm:text-sm ${
              activeTab === 'description'
                ? 'border-[#1F2937] text-[#111827] font-bold'
                : 'border-transparent text-[#6B7280] hover:text-[#111827]'
            }`}
          >
            Description
          </button>
          <button
            onClick={() => setActiveTab('specs')}
            className={`pb-4 border-b-2 font-semibold text-xs sm:text-sm ${
              activeTab === 'specs'
                ? 'border-[#1F2937] text-[#111827] font-bold'
                : 'border-transparent text-[#6B7280] hover:text-[#111827]'
            }`}
          >
            Book Details & Specifications
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`pb-4 border-b-2 font-semibold text-xs sm:text-sm ${
              activeTab === 'reviews'
                ? 'border-[#1F2937] text-[#111827] font-bold'
                : 'border-transparent text-[#6B7280] hover:text-[#111827]'
            }`}
          >
            Customer Reviews ({book.reviewCount})
          </button>
        </div>

        {/* Tab 1: Description */}
        {activeTab === 'description' && (
          <div className="max-w-3xl space-y-4 text-sm text-[#6B7280] leading-relaxed">
            <p className="text-base font-medium text-[#111827]">
              {book.description}
            </p>
            <p>
              This publication stands out for its clarity, depth of insight, and timeless value. Sourced directly from premier publishing houses, it represents an outstanding addition to any personal or academic reading collection.
            </p>
          </div>
        )}

        {/* Tab 2: Specs */}
        {activeTab === 'specs' && (
          <div className="max-w-xl rounded-2xl border border-slate-200 overflow-hidden divide-y divide-slate-100 text-xs">
            <div className="grid grid-cols-2 p-3.5 bg-slate-50">
              <span className="font-semibold text-[#6B7280]">ISBN-13</span>
              <span className="font-mono font-bold text-[#111827]">{book.isbn || '978-0132350884'}</span>
            </div>
            <div className="grid grid-cols-2 p-3.5">
              <span className="font-semibold text-[#6B7280]">Pages</span>
              <span className="font-bold text-[#111827]">{book.pages || 464} pages</span>
            </div>
            <div className="grid grid-cols-2 p-3.5 bg-slate-50">
              <span className="font-semibold text-[#6B7280]">Publisher</span>
              <span className="font-bold text-[#111827]">{book.publisher || 'Publishing Group'}</span>
            </div>
            <div className="grid grid-cols-2 p-3.5">
              <span className="font-semibold text-[#6B7280]">Publication Date</span>
              <span className="font-bold text-[#111827]">{book.publishDate || 'Recent'}</span>
            </div>
            <div className="grid grid-cols-2 p-3.5 bg-slate-50">
              <span className="font-semibold text-[#6B7280]">Format</span>
              <span className="font-bold text-[#111827]">{book.format || 'Paperback'}</span>
            </div>
          </div>
        )}

        {/* Tab 3: Reviews */}
        {activeTab === 'reviews' && (
          <ReviewList book={book} />
        )}
      </div>

      {/* Related Books */}
      {relatedBooks.length > 0 && (
        <div className="pt-10 border-t border-slate-200/80 space-y-6">
          <h3 className="text-2xl font-serif font-bold text-[#111827]">
            Related Books in {book.categoryName}
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {relatedBooks.map(rel => (
              <BookCard key={rel.id} book={rel} onSelectBook={onSelectBook} />
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
