import React from 'react';
import { Star, ShoppingCart, Heart, Check } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

export const BookCard = ({ book, onSelectBook }) => {
  const { addToCart, cartItems } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const isSaved = isInWishlist(book.id);
  const inCart = cartItems.some(item => item.book.id === book.id);
  const effectivePrice = book.discountPrice || book.price;
  const hasDiscount = book.discountPrice && book.discountPrice < book.price;

  const handleCardClick = () => {
    if (onSelectBook) {
      onSelectBook(book.id);
    }
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(book, 1);
  };

  const handleToggleWishlist = (e) => {
    e.stopPropagation();
    toggleWishlist(book);
  };

  return (
    <div 
      onClick={handleCardClick}
      className="group relative flex flex-col justify-between rounded-2xl bg-white border border-slate-200/80 hover:border-slate-300 hover:shadow-card-hover transition-all duration-200 cursor-pointer overflow-hidden p-4 text-left"
    >
      {/* Book Cover */}
      <div className="relative w-full aspect-[3/4] mb-3.5 overflow-hidden rounded-xl bg-slate-100 book-spine-effect">
        <img 
          src={book.coverImage} 
          alt={book.title} 
          className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
          loading="lazy"
        />

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-20">
          {book.isBestSeller && (
            <span className="px-2 py-0.5 bg-[#F59E0B] text-[#111827] text-[10px] font-extrabold uppercase rounded shadow-xs">
              Best Seller
            </span>
          )}
          {hasDiscount && (
            <span className="px-2 py-0.5 bg-[#1F2937] text-white text-[10px] font-bold rounded shadow-xs">
              Save ${(book.price - book.discountPrice).toFixed(0)}
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleToggleWishlist}
          className={`absolute top-2.5 right-2.5 z-20 p-2 rounded-full backdrop-blur-xs transition-colors ${
            isSaved
              ? 'bg-rose-500 text-white'
              : 'bg-white/90 text-[#6B7280] hover:text-rose-500 hover:bg-white'
          }`}
          title={isSaved ? "Remove from wishlist" : "Add to wishlist"}
          aria-label="Wishlist"
        >
          <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Book Details */}
      <div className="flex flex-col flex-1">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280] mb-1">
          {book.categoryName}
        </span>

        <h3 className="text-sm font-bold text-[#111827] group-hover:text-[#2563EB] transition-colors line-clamp-1 mb-1" title={book.title}>
          {book.title}
        </h3>

        <p className="text-xs text-[#6B7280] truncate mb-2">
          by <span className="text-[#111827] font-medium">{book.author}</span>
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3 mt-auto">
          <Star className="w-3.5 h-3.5 text-[#F59E0B] fill-current" />
          <span className="text-xs font-bold text-[#111827]">
            {book.rating.toFixed(1)}
          </span>
          <span className="text-[11px] text-[#6B7280]">
            ({book.reviewCount.toLocaleString()})
          </span>
        </div>

        {/* Price & Add to Cart */}
        <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-slate-100">
          <div className="flex items-baseline gap-1.5">
            <span className="text-base font-extrabold text-[#111827] font-mono">
              ${effectivePrice.toFixed(2)}
            </span>
            {hasDiscount && (
              <span className="text-[11px] text-[#6B7280] line-through font-mono">
                ${book.price.toFixed(2)}
              </span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer ${
              inCart
                ? 'bg-emerald-700 text-white'
                : 'bg-[#1F2937] hover:bg-slate-800 text-white'
            }`}
            title="Add to Cart"
          >
            {inCart ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>Add</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
