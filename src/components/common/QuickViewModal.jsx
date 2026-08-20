import React, { useState } from 'react';
import { 
  X, 
  Star, 
  ShoppingCart, 
  Heart, 
  Plus, 
  Minus, 
  Check, 
  ArrowRight,
  ShieldCheck,
  Truck
} from 'lucide-react';
import { useBooks } from '../../context/BookContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

export const QuickViewModal = ({ onNavigate, onSelectBook }) => {
  const { quickViewBook, closeQuickView } = useBooks();
  const { addToCart, cartItems } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [quantity, setQuantity] = useState(1);

  if (!quickViewBook) return null;

  const isSaved = isInWishlist(quickViewBook.id);
  const inCart = cartItems.some(item => item.book.id === quickViewBook.id);
  const effectivePrice = quickViewBook.discountPrice || quickViewBook.price;
  const hasDiscount = quickViewBook.discountPrice && quickViewBook.discountPrice < quickViewBook.price;

  const handleAddToCart = () => {
    addToCart(quickViewBook, quantity);
  };

  const handleBuyNow = () => {
    addToCart(quickViewBook, quantity);
    closeQuickView();
    onNavigate('checkout');
  };

  const handleFullDetails = () => {
    closeQuickView();
    if (onSelectBook) {
      onSelectBook(quickViewBook.id);
    } else {
      onNavigate('book-details', quickViewBook.id);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-fade-in overflow-y-auto">
      <div 
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8 animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={closeQuickView}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 sm:p-8 text-left">
          
          {/* Cover */}
          <div className="md:col-span-5 flex justify-center">
            <div className="w-44 aspect-[3/4] rounded-2xl overflow-hidden shadow-lg book-spine-effect">
              <img
                src={quickViewBook.coverImage}
                alt={quickViewBook.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Info */}
          <div className="md:col-span-7 flex flex-col justify-between space-y-4">
            <div>
              <span className="px-2.5 py-0.5 bg-slate-100 text-[#1F2937] text-[10px] font-bold uppercase rounded">
                {quickViewBook.categoryName}
              </span>

              <h2 className="text-xl font-serif font-bold text-[#111827] mt-1 line-clamp-2">
                {quickViewBook.title}
              </h2>

              <p className="text-xs text-[#6B7280]">
                by <span className="text-[#111827] font-semibold">{quickViewBook.author}</span>
              </p>

              <div className="flex items-center gap-1.5 mt-2">
                <Star className="w-3.5 h-3.5 text-[#F59E0B] fill-current" />
                <span className="text-xs font-bold text-[#111827]">{quickViewBook.rating.toFixed(1)}</span>
                <span className="text-[11px] text-[#6B7280]">({quickViewBook.reviewCount.toLocaleString()} reviews)</span>
              </div>

              <div className="flex items-baseline gap-2 mt-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-2xl font-extrabold font-mono text-[#111827]">
                  ${effectivePrice.toFixed(2)}
                </span>
                {hasDiscount && (
                  <span className="text-xs text-[#6B7280] line-through font-mono">
                    ${quickViewBook.price.toFixed(2)}
                  </span>
                )}
              </div>

              <p className="text-xs text-[#6B7280] line-clamp-3 mt-3 leading-relaxed">
                {quickViewBook.description}
              </p>
            </div>

            {/* Actions */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 p-1">
                  <button
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="p-1 hover:bg-white rounded text-slate-700"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="px-3 text-xs font-bold font-mono text-[#111827]">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(q => Math.min(quickViewBook.stock || 20, q + 1))}
                    className="p-1 hover:bg-white rounded text-slate-700"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-2.5 bg-[#1F2937] hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>Add to Cart</span>
                </button>

                <button
                  onClick={() => toggleWishlist(quickViewBook)}
                  className={`p-2.5 rounded-xl border cursor-pointer ${
                    isSaved ? 'bg-rose-50 border-rose-200 text-rose-500' : 'border-slate-200 text-slate-400'
                  }`}
                  title="Wishlist"
                >
                  <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={handleBuyNow}
                  className="flex-1 py-2 bg-[#F59E0B] hover:bg-amber-600 text-[#111827] font-bold text-xs rounded-xl cursor-pointer"
                >
                  Buy Now
                </button>
                <button
                  onClick={handleFullDetails}
                  className="py-2 px-3 border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-[#111827] rounded-xl flex items-center gap-1 cursor-pointer"
                >
                  <span>Details</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
