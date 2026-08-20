import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  ShieldCheck, 
  CreditCard, 
  QrCode, 
  Truck, 
  CheckCircle2, 
  ArrowLeft, 
  Lock, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  AlertCircle 
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { useToast } from '../context/ToastContext';

export const CheckoutView = ({ onNavigate }) => {
  const { cartItems, subtotal, discountAmount, shippingFee, totalAmount, clearCart } = useCart();
  const { currentUser, addAddress } = useAuth();
  const { placeOrder } = useOrders();
  const { addToast } = useToast();

  // Address lookup if previously saved by user, otherwise strictly EMPTY
  const defaultAddr = currentUser?.addresses?.find(a => a.isDefault);

  // Form states - strictly EMPTY if user hasn't saved an address
  const [fullName, setFullName] = useState(defaultAddr?.fullName || currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState(defaultAddr?.phone || currentUser?.phone || '');
  const [address, setAddress] = useState(defaultAddr?.street || '');
  const [city, setCity] = useState(defaultAddr?.city || '');
  const [state, setState] = useState(defaultAddr?.state || '');
  const [pincode, setPincode] = useState(defaultAddr?.pincode || '');
  const [saveAddress, setSaveAddress] = useState(false);

  // Payment Method: 'upi', 'card', 'cod'
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [upiId, setUpiId] = useState('');

  const [errors, setErrors] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  if (cartItems.length === 0 && !confirmedOrder) {
    return (
      <div className="max-w-md mx-auto py-20 px-4 text-center space-y-4">
        <h2 className="text-2xl font-serif font-bold text-[#111827]">
          No Items to Checkout
        </h2>
        <p className="text-xs text-[#6B7280]">
          Your cart is currently empty. Please select books from the store before checking out.
        </p>
        <button
          onClick={() => onNavigate('catalog')}
          className="px-6 py-3 bg-[#1F2937] hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow cursor-pointer"
        >
          Browse Book Catalog
        </button>
      </div>
    );
  }

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!fullName.trim()) newErrors.fullName = 'Full Name is required.';
    if (!email.trim()) newErrors.email = 'Email address is required.';
    if (!phone.trim()) newErrors.phone = 'Phone number is required.';
    if (!address.trim()) newErrors.address = 'Street address is required.';
    if (!city.trim()) newErrors.city = 'City is required.';
    if (!state.trim()) newErrors.state = 'State is required.';
    if (!pincode.trim()) newErrors.pincode = 'Pincode is required.';

    if (paymentMethod === 'card') {
      if (!cardNumber.trim()) newErrors.cardNumber = 'Card number is required.';
      if (!cardExpiry.trim()) newErrors.cardExpiry = 'Expiry date required.';
      if (!cardCvv.trim()) newErrors.cardCvv = 'CVV required.';
    }

    if (paymentMethod === 'upi') {
      if (!upiId.trim()) newErrors.upiId = 'UPI Virtual ID is required.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      addToast('Please fill in all required checkout fields.', 'error');
      return;
    }

    setErrors({});
    setIsProcessing(true);

    setTimeout(() => {
      if (saveAddress && currentUser) {
        addAddress({
          title: 'Home',
          fullName,
          street: address,
          city,
          state,
          pincode,
          phone,
          isDefault: true
        });
      }

      let paymentDescription = 'Credit/Debit Card';
      if (paymentMethod === 'upi') paymentDescription = `UPI (${upiId})`;
      if (paymentMethod === 'cod') paymentDescription = 'Cash on Delivery';

      const orderResult = placeOrder({
        items: cartItems,
        subtotal,
        discountAmount,
        shippingFee,
        taxAmount: 0,
        totalAmount,
        customerInfo: { fullName, email, phone },
        shippingAddress: { fullName, street: address, city, state, pincode, phone },
        paymentMethod: paymentDescription
      });

      clearCart();
      setIsProcessing(false);
      setConfirmedOrder(orderResult);

      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        // ignore
      }
    }, 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 text-left">
      
      <div className="flex items-center justify-between border-b border-slate-200/80 pb-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-[#111827]">
            Checkout
          </h1>
          <p className="text-xs text-[#6B7280] mt-1 flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-emerald-600" />
            <span>Secure 256-Bit SSL Encrypted Transaction</span>
          </p>
        </div>
        <button
          onClick={() => onNavigate('cart')}
          className="text-xs font-bold text-[#2563EB] hover:underline flex items-center gap-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Cart</span>
        </button>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Form: Contact, Delivery, Payment */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Section 1: Contact Information */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-subtle space-y-4">
            <h3 className="text-base font-bold text-[#111827] border-b border-slate-100 pb-3">
              1. Contact Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#111827] mb-1.5">
                  Full Name *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full pl-9 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
                {errors.fullName && <p className="text-[11px] text-rose-600 mt-1">{errors.fullName}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#111827] mb-1.5">
                  Email Address *
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-9 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
                {errors.email && <p className="text-[11px] text-rose-600 mt-1">{errors.email}</p>}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#111827] mb-1.5">
                  Phone Number *
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter your phone number for shipment updates"
                    className="w-full pl-9 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
                {errors.phone && <p className="text-[11px] text-rose-600 mt-1">{errors.phone}</p>}
              </div>
            </div>
          </div>

          {/* Section 2: Delivery Address */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-subtle space-y-4">
            <h3 className="text-base font-bold text-[#111827] border-b border-slate-100 pb-3">
              2. Delivery Address
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#111827] mb-1.5">
                  Street Address & Apartment *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Street, building, apartment or suite number"
                    className="w-full pl-9 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
                {errors.address && <p className="text-[11px] text-rose-600 mt-1">{errors.address}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#111827] mb-1.5">
                  City *
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
                {errors.city && <p className="text-[11px] text-rose-600 mt-1">{errors.city}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#111827] mb-1.5">
                  State / Province *
                </label>
                <input
                  type="text"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  placeholder="State"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
                {errors.state && <p className="text-[11px] text-rose-600 mt-1">{errors.state}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#111827] mb-1.5">
                  Pincode / Postal Code *
                </label>
                <input
                  type="text"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Pincode"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-[#111827] font-mono focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
                {errors.pincode && <p className="text-[11px] text-rose-600 mt-1">{errors.pincode}</p>}
              </div>
            </div>

            <div className="pt-2">
              <label className="flex items-center gap-2 text-xs text-[#6B7280] cursor-pointer">
                <input
                  type="checkbox"
                  checked={saveAddress}
                  onChange={(e) => setSaveAddress(e.target.checked)}
                  className="rounded text-[#1F2937] focus:ring-[#F59E0B]"
                />
                <span>Save this delivery address to my account</span>
              </label>
            </div>
          </div>

          {/* Section 3: Payment Method */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-subtle space-y-6">
            <h3 className="text-base font-bold text-[#111827] border-b border-slate-100 pb-3">
              3. Payment Method
            </h3>

            {/* Payment Method Selector Tabs */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'card', label: 'Credit/Debit Card', icon: CreditCard },
                { id: 'upi', label: 'UPI Payment', icon: QrCode },
                { id: 'cod', label: 'Cash on Delivery', icon: Truck }
              ].map(opt => {
                const Icon = opt.icon;
                const isSelected = paymentMethod === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPaymentMethod(opt.id)}
                    className={`p-3.5 rounded-2xl border text-left flex flex-col justify-between gap-2 transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#1F2937] bg-slate-50 font-bold text-[#111827] ring-1 ring-[#1F2937]'
                        : 'border-slate-200 text-[#6B7280] hover:border-slate-300'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isSelected ? 'text-[#1F2937]' : 'text-slate-400'}`} />
                    <span className="text-xs">{opt.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Sub-form: Card */}
            {paymentMethod === 'card' && (
              <div className="space-y-4 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-[#111827] mb-1">Card Number *</label>
                  <input
                    type="text"
                    placeholder="•••• •••• •••• ••••"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-[#111827] font-mono focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                  {errors.cardNumber && <p className="text-[11px] text-rose-600 mt-1">{errors.cardNumber}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#111827] mb-1">Expiry Date *</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-[#111827] font-mono"
                    />
                    {errors.cardExpiry && <p className="text-[11px] text-rose-600 mt-1">{errors.cardExpiry}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#111827] mb-1">CVV / CVC *</label>
                    <input
                      type="password"
                      maxLength={4}
                      placeholder="•••"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-[#111827] font-mono"
                    />
                    {errors.cardCvv && <p className="text-[11px] text-rose-600 mt-1">{errors.cardCvv}</p>}
                  </div>
                </div>
              </div>
            )}

            {/* Sub-form: UPI */}
            {paymentMethod === 'upi' && (
              <div className="space-y-3 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <label className="block text-xs font-semibold text-[#111827]">
                  Enter UPI Virtual Payment ID (VPA) *
                </label>
                <input
                  type="text"
                  placeholder="e.g. yourname@oksbi"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs text-[#111827] font-mono"
                />
                {errors.upiId && <p className="text-[11px] text-rose-600">{errors.upiId}</p>}
                <p className="text-[11px] text-[#6B7280]">Supports Google Pay, PhonePe, Paytm, and BHIM.</p>
              </div>
            )}

            {/* Sub-form: COD */}
            {paymentMethod === 'cod' && (
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                <p className="font-bold mb-1">Cash on Delivery Selected</p>
                <p className="text-[#6B7280]">Pay in cash or via mobile QR code directly to the courier upon delivery.</p>
              </div>
            )}

          </div>

        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-4">
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-subtle space-y-6 sticky top-28">
            <h3 className="text-lg font-bold text-[#111827]">
              Order Summary
            </h3>

            {/* Items list */}
            <div className="max-h-48 overflow-y-auto divide-y divide-slate-100 pr-1">
              {cartItems.map((item, idx) => (
                <div key={idx} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-[#111827] truncate">{item.book.title}</p>
                    <p className="text-[#6B7280]">Qty: {item.quantity}</p>
                  </div>
                  <span className="font-mono font-bold text-[#111827]">
                    ${(item.unitPrice * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-xs border-t border-slate-100 pt-4">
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
                <span>Delivery</span>
                <span className="font-mono font-semibold text-[#111827]">
                  {shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-100 text-base font-extrabold text-[#111827]">
                <span>Total</span>
                <span className="font-mono text-2xl text-[#1F2937]">
                  ${totalAmount.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className="w-full py-4 bg-[#1F2937] hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isProcessing ? (
                <span>Placing Order...</span>
              ) : (
                <>
                  <Lock className="w-4 h-4 text-[#F59E0B]" />
                  <span>Place Order • ${totalAmount.toFixed(2)}</span>
                </>
              )}
            </button>
          </div>
        </div>

      </form>

      {/* Confirmation Celebration Modal */}
      {confirmedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-fade-in">
          <div className="w-full max-w-lg bg-white rounded-3xl p-8 text-center space-y-6 shadow-2xl border border-slate-200">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10 stroke-[2.2]" />
            </div>

            <div>
              <h2 className="text-2xl font-serif font-bold text-[#111827]">
                Thank You for Your Order!
              </h2>
              <p className="text-xs text-[#6B7280] mt-1">
                Order confirmation has been sent to <strong>{confirmedOrder.customerInfo.email}</strong>.
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-xs space-y-2 text-left">
              <div className="flex justify-between">
                <span className="text-[#6B7280]">Order ID:</span>
                <span className="font-mono font-bold text-[#111827]">{confirmedOrder.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B7280]">Tracking Number:</span>
                <span className="font-mono font-bold text-[#2563EB]">{confirmedOrder.trackingNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B7280]">Total Paid:</span>
                <span className="font-mono font-bold text-[#111827]">${confirmedOrder.pricing.total.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setConfirmedOrder(null);
                  onNavigate('profile', 'orders');
                }}
                className="flex-1 py-3 bg-[#1F2937] hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow cursor-pointer"
              >
                Track in My Orders
              </button>
              <button
                onClick={() => {
                  setConfirmedOrder(null);
                  onNavigate('home');
                }}
                className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-[#111827] font-semibold text-xs rounded-xl cursor-pointer"
              >
                Return Home
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
