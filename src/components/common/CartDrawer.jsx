import React from 'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingCart, 
  ArrowRight, 
  Truck 
} from 'lucide-react';
import { useCart } from '../../context/CartContext';

export const CartDrawer = ({ onNavigate, onSelectBook }) => {
  const { 
    isCartDrawerOpen, 
    closeCartDrawer, 
    cartItems, 
    updateQuantity, 
    removeFromCart, 
    subtotal, 
    discountAmount, 
    shippingFee, 
    totalAmount,
    amountNeededForFreeShipping,
    freeShippingProgress
  } = useCart();

  if (!isCartDrawerOpen) return null;

  const handleProceedCheckout = () => {
    closeCartDrawer();
    onNavigate('checkout');
  };

  const handleViewFullCart = () => {
    closeCartDrawer();
    onNavigate('cart');
  };

  const handleBookClick = (bookId) => {
    closeCartDrawer();
    if (onSelectBook) onSelectBook(bookId);
    else onNavigate('book-details', bookId);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fade-in">
      <div 
        onClick={closeCartDrawer}
        className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col border-l border-slate-200 animate-slide-left text-left">
          
          {/* Drawer Header */}
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-[#1F2937]" />
              <h2 className="text-base font-bold text-[#111827]">
                Your Shopping Cart
              </h2>
              <span className="px-2 py-0.5 bg-slate-100 text-[#111827] text-xs font-bold rounded-full">
                {cartItems.reduce((acc, it) => acc + it.quantity, 0)}
              </span>
            </div>
            <button
              onClick={closeCartDrawer}
              className="p-1.5 rounded-xl text-slate-400 hover:text-slate-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Alert */}
          <div className="bg-slate-50 px-5 py-3 border-b border-slate-100 text-xs">
            <div className="flex items-center justify-between mb-1">
              <span className="flex items-center gap-1.5 font-medium text-[#111827]">
                <Truck className="w-4 h-4 text-[#F59E0B]" />
                {amountNeededForFreeShipping === 0 ? (
                  <strong className="text-emerald-700">You qualified for FREE shipping!</strong>
                ) : (
                  <span>Add <strong>${amountNeededForFreeShipping.toFixed(2)}</strong> for Free Delivery</span>
                )}
              </span>
              <span className="font-mono text-slate-400">{freeShippingProgress}%</span>
            </div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  amountNeededForFreeShipping === 0 ? 'bg-emerald-600' : 'bg-[#1F2937]'
                }`}
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Item Rows */}
          <div className="flex-1 overflow-y-auto p-5 divide-y divide-slate-100">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
                <ShoppingCart className="w-10 h-10 text-slate-300 stroke-[1.5]" />
                <h3 className="text-sm font-bold text-[#111827]">Cart is empty</h3>
                <p className="text-xs text-[#6B7280]">Explore our catalog to find books you love.</p>
              </div>
            ) : (
              cartItems.map((item, idx) => (
                <div key={`${item.book.id}-${idx}`} className="py-4 first:pt-0 last:pb-0 flex gap-4">
                  <img
                    src={item.book.coverImage}
                    alt={item.book.title}
                    onClick={() => handleBookClick(item.book.id)}
                    className="w-14 h-20 object-cover rounded-lg shadow-xs flex-shrink-0 cursor-pointer"
                  />

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 
                          onClick={() => handleBookClick(item.book.id)}
                          className="text-xs font-bold text-[#111827] hover:text-[#2563EB] truncate cursor-pointer"
                        >
                          {item.book.title}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.book.id, item.format)}
                          className="text-slate-400 hover:text-rose-600 p-0.5"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[11px] text-[#6B7280] truncate">by {item.book.author}</p>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-slate-200 rounded-lg bg-slate-50 p-0.5">
                        <button
                          onClick={() => updateQuantity(item.book.id, item.format, item.quantity - 1)}
                          className="p-1 hover:bg-white rounded text-slate-700"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-bold font-mono text-[#111827]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.book.id, item.format, item.quantity + 1)}
                          className="p-1 hover:bg-white rounded text-slate-700"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-xs font-bold font-mono text-[#111827]">
                        ${(item.unitPrice * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Drawer Footer */}
          {cartItems.length > 0 && (
            <div className="p-5 border-t border-slate-100 bg-slate-50 space-y-3">
              <div className="flex justify-between text-xs text-[#6B7280]">
                <span>Subtotal</span>
                <span className="font-mono font-semibold text-[#111827]">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xs text-[#6B7280]">
                <span>Estimated Delivery</span>
                <span className="font-mono font-semibold text-[#111827]">
                  {shippingFee === 0 ? <strong className="text-emerald-600">FREE</strong> : `$${shippingFee.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-sm font-extrabold text-[#111827] pt-2 border-t border-slate-200">
                <span>Total</span>
                <span className="font-mono text-base">${totalAmount.toFixed(2)}</span>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  onClick={handleProceedCheckout}
                  className="w-full py-3.5 bg-[#1F2937] hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4 text-[#F59E0B]" />
                </button>
                <button
                  onClick={handleViewFullCart}
                  className="w-full py-2 bg-white hover:bg-slate-100 text-[#111827] text-xs font-semibold rounded-xl border border-slate-200 transition-colors cursor-pointer"
                >
                  View Cart Page
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
