import React from 'react';
import { 
  ShoppingCart, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  ArrowLeft, 
  ShieldCheck, 
  Truck
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useBooks } from '../context/BookContext';
import { BookCard } from '../components/books/BookCard';

export const CartView = ({ onNavigate, onSelectBook }) => {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    subtotal,
    discountAmount,
    shippingFee,
    totalAmount
  } = useCart();

  const { books } = useBooks();

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center space-y-8">
        <div className="max-w-md mx-auto p-8 rounded-3xl bg-white border border-slate-200 shadow-subtle space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-slate-50 text-[#1F2937] flex items-center justify-center mx-auto">
            <ShoppingCart className="w-8 h-8 stroke-[1.8]" />
          </div>
          <h2 className="text-2xl font-serif font-bold text-[#111827]">
            Your Cart is Empty
          </h2>
          <p className="text-xs text-[#6B7280]">
            You have not added any books to your cart yet. Explore our curated collection to get started.
          </p>
          <button
            onClick={() => onNavigate('catalog')}
            className="px-6 py-3 bg-[#1F2937] hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md cursor-pointer transition-colors"
          >
            Browse Books
          </button>
        </div>

        {/* Suggested books */}
        <div className="text-left space-y-6 pt-6">
          <h3 className="text-xl font-serif font-bold text-[#111827]">
            Recommended for You
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {books.slice(0, 4).map(book => (
              <BookCard key={book.id} book={book} onSelectBook={onSelectBook} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 text-left">
      
      <div className="border-b border-slate-200/80 pb-4">
        <h1 className="text-3xl font-serif font-bold text-[#111827]">
          Shopping Cart ({cartItems.reduce((acc, it) => acc + it.quantity, 0)} items)
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left: Cart Items List */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-subtle overflow-hidden divide-y divide-slate-100">
            {cartItems.map((item, idx) => (
              <div 
                key={`${item.book.id}-${idx}`}
                className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
              >
                {/* Image & Title */}
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div 
                    onClick={() => {
                      if (onSelectBook) onSelectBook(item.book.id);
                      else onNavigate('book-details', item.book.id);
                    }}
                    className="w-16 h-24 flex-shrink-0 rounded-xl overflow-hidden shadow-xs book-spine-effect cursor-pointer"
                  >
                    <img
                      src={item.book.coverImage}
                      alt={item.book.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
                      {item.book.categoryName}
                    </span>
                    <h3 
                      onClick={() => {
                        if (onSelectBook) onSelectBook(item.book.id);
                        else onNavigate('book-details', item.book.id);
                      }}
                      className="text-sm font-bold text-[#111827] hover:text-[#2563EB] transition-colors truncate cursor-pointer"
                    >
                      {item.book.title}
                    </h3>
                    <p className="text-xs text-[#6B7280]">
                      by {item.book.author}
                    </p>
                    <p className="text-xs font-mono font-bold text-[#111827] pt-1">
                      ${item.unitPrice.toFixed(2)}
                    </p>
                  </div>
                </div>

                {/* Quantity & Delete */}
                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                  <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 p-1">
                    <button
                      onClick={() => updateQuantity(item.book.id, item.format, item.quantity - 1)}
                      className="p-1 hover:bg-white rounded text-slate-700"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-xs font-bold font-mono text-[#111827]">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.book.id, item.format, item.quantity + 1)}
                      className="p-1 hover:bg-white rounded text-slate-700"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="text-right min-w-20">
                    <span className="text-base font-bold font-mono text-[#111827] block">
                      ${(item.unitPrice * item.quantity).toFixed(2)}
                    </span>
                    <button
                      onClick={() => removeFromCart(item.book.id, item.format)}
                      className="text-slate-400 hover:text-rose-600 text-xs flex items-center gap-1 mt-1 justify-end transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>

          <button
            onClick={() => onNavigate('catalog')}
            className="flex items-center gap-2 text-xs font-bold text-[#6B7280] hover:text-[#111827] pt-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Continue Shopping</span>
          </button>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-4">
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-subtle space-y-6 sticky top-28">
            <h3 className="text-lg font-bold text-[#111827]">
              Order Summary
            </h3>

            <div className="space-y-3 text-xs border-b border-slate-100 pb-4">
              <div className="flex justify-between text-[#6B7280]">
                <span>Subtotal</span>
                <span className="font-mono font-semibold text-[#111827]">${subtotal.toFixed(2)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Discount</span>
                  <span className="font-mono">-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#6B7280]">
                <span>Delivery Charges</span>
                <span className="font-mono font-semibold text-[#111827]">
                  {shippingFee === 0 ? <strong className="text-emerald-600">FREE</strong> : `$${shippingFee.toFixed(2)}`}
                </span>
              </div>
            </div>

            <div className="flex justify-between items-baseline text-base font-extrabold text-[#111827]">
              <span>Total Amount</span>
              <span className="font-mono text-2xl text-[#1F2937]">
                ${totalAmount.toFixed(2)}
              </span>
            </div>

            <button
              onClick={() => onNavigate('checkout')}
              className="w-full py-4 bg-[#1F2937] hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4 text-[#F59E0B]" />
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-[#6B7280]">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Safe & Secure 256-Bit SSL Checkout</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
