import React, { useState } from 'react';
import { 
  User, 
  Package, 
  Heart, 
  MapPin, 
  LogOut, 
  Edit3, 
  Plus, 
  Trash2, 
  CheckCircle2, 
  ShoppingCart, 
  ShieldCheck, 
  Settings,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export const UserDashboardView = ({ initialTab = 'profile', onNavigate, onSelectBook }) => {
  const { currentUser, updateProfile, addAddress, deleteAddress, setDefaultAddress, logout } = useAuth();
  const { orders } = useOrders();
  const { wishlistItems, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { addToast } = useToast();

  const [activeTab, setActiveTab] = useState(initialTab); // 'profile', 'orders', 'wishlist', 'addresses', 'settings'

  // Edit profile state
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState(currentUser?.name || '');
  const [editPhone, setEditPhone] = useState(currentUser?.phone || '');

  // Add address state
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [addrTitle, setAddrTitle] = useState('Home');
  const [addrFullName, setAddrFullName] = useState(currentUser?.name || '');
  const [addrStreet, setAddrStreet] = useState('');
  const [addrCity, setAddrCity] = useState('');
  const [addrState, setAddrState] = useState('');
  const [addrPincode, setAddrPincode] = useState('');
  const [addrPhone, setAddrPhone] = useState(currentUser?.phone || '');

  if (!currentUser) return null;

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfile({
      name: editName.trim(),
      phone: editPhone.trim()
    });
    setIsEditingProfile(false);
  };

  const handleAddAddress = (e) => {
    e.preventDefault();
    if (!addrStreet || !addrCity || !addrState || !addrPincode) {
      addToast('Please fill out all address fields.', 'error');
      return;
    }

    addAddress({
      title: addrTitle,
      fullName: addrFullName || currentUser.name,
      street: addrStreet,
      city: addrCity,
      state: addrState,
      pincode: addrPincode,
      phone: addrPhone || currentUser.phone
    });

    setShowAddAddress(false);
    setAddrStreet('');
    setAddrCity('');
    setAddrState('');
    setAddrPincode('');
  };

  const handleMoveWishlistToCart = () => {
    wishlistItems.forEach(b => addToCart(b, 1));
    clearWishlist();
    addToast('All saved books moved to your cart!', 'success');
    onNavigate('cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 text-left">
      
      {/* Top Banner with real user data */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-16 h-16 rounded-full object-cover ring-2 ring-[#1F2937]/20 shadow-xs"
          />
          <div>
            <h1 className="text-2xl font-serif font-bold text-[#111827]">{currentUser.name}</h1>
            <p className="text-xs text-[#6B7280]">{currentUser.email} • Member since {currentUser.joinedDate}</p>
          </div>
        </div>

        <button
          onClick={() => {
            logout();
          }}
          className="px-4 py-2.5 bg-slate-50 hover:bg-rose-50 text-rose-600 text-xs font-bold rounded-xl border border-slate-200 hover:border-rose-200 transition-colors flex items-center gap-2 self-start sm:self-auto cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Main Grid: Sidebar Tabs & Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Sidebar Navigation */}
        <div className="lg:col-span-3 bg-white rounded-3xl border border-slate-200/80 shadow-subtle p-3 space-y-1">
          {[
            { id: 'profile', label: 'My Profile', icon: User },
            { id: 'orders', label: 'My Orders', icon: Package, count: orders.length },
            { id: 'wishlist', label: 'Wishlist', icon: Heart, count: wishlistItems.length },
            { id: 'addresses', label: 'Saved Addresses', icon: MapPin, count: (currentUser.addresses || []).length },
            { id: 'settings', label: 'Account Settings', icon: Settings }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center justify-between p-3 rounded-2xl text-xs font-bold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#1F2937] text-white shadow-xs'
                    : 'text-[#6B7280] hover:bg-slate-50 hover:text-[#111827]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </div>
                {tab.count !== undefined && (
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-[#6B7280]'
                  }`}>
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right Active Content Area */}
        <div className="lg:col-span-9 space-y-6">
          
          {/* TAB 1: MY PROFILE */}
          {activeTab === 'profile' && (
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-subtle space-y-6">
              <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                <h2 className="text-lg font-bold text-[#111827]">Personal Information</h2>
                <button
                  onClick={() => {
                    setEditName(currentUser.name);
                    setEditPhone(currentUser.phone || '');
                    setIsEditingProfile(prev => !prev);
                  }}
                  className="text-xs font-bold text-[#2563EB] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>{isEditingProfile ? 'Cancel' : 'Edit Details'}</span>
                </button>
              </div>

              {isEditingProfile ? (
                <form onSubmit={handleSaveProfile} className="space-y-4 max-w-md">
                  <div>
                    <label className="block text-xs font-semibold text-[#111827] mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#111827] mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-[#1F2937] hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow cursor-pointer"
                  >
                    Save Changes
                  </button>
                </form>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <span className="text-[#6B7280]">Full Name</span>
                    <p className="text-sm font-bold text-[#111827] mt-0.5">{currentUser.name}</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <span className="text-[#6B7280]">Email Address</span>
                    <p className="text-sm font-bold text-[#111827] mt-0.5">{currentUser.email}</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <span className="text-[#6B7280]">Phone Number</span>
                    <p className="text-sm font-bold text-[#111827] mt-0.5">{currentUser.phone || 'None provided'}</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <span className="text-[#6B7280]">Total Orders</span>
                    <p className="text-sm font-bold text-[#111827] mt-0.5">{orders.length} placed</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: MY ORDERS */}
          {activeTab === 'orders' && (
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-subtle space-y-6">
              <h2 className="text-lg font-bold text-[#111827] pb-4 border-b border-slate-100">
                Order History ({orders.length})
              </h2>

              {orders.length === 0 ? (
                <div className="text-center py-12 space-y-3">
                  <Package className="w-10 h-10 text-slate-300 mx-auto" />
                  <p className="text-xs text-[#6B7280]">You have not placed any orders yet.</p>
                  <button
                    onClick={() => onNavigate('catalog')}
                    className="px-5 py-2 bg-[#1F2937] text-white font-bold text-xs rounded-xl"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map(order => (
                    <div key={order.id} className="p-5 rounded-2xl border border-slate-200/80 bg-slate-50/50 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200 text-xs">
                        <div>
                          <span className="font-mono font-bold text-[#111827]">{order.id}</span>
                          <p className="text-[#6B7280]">{order.date}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 rounded-full font-bold text-[10px]">
                            {order.status}
                          </span>
                          <span className="font-mono font-bold text-sm text-[#111827]">
                            ${order.pricing.total.toFixed(2)}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1.5 text-xs">
                        {order.items.map((it, idx) => (
                          <div key={idx} className="flex justify-between">
                            <span className="text-[#111827]">{it.quantity}x {it.title}</span>
                            <span className="font-mono text-[#6B7280]">${(it.price * it.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: WISHLIST */}
          {activeTab === 'wishlist' && (
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-subtle space-y-6">
              <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                <h2 className="text-lg font-bold text-[#111827]">Saved Wishlist ({wishlistItems.length})</h2>
                {wishlistItems.length > 0 && (
                  <button
                    onClick={handleMoveWishlistToCart}
                    className="px-4 py-2 bg-[#1F2937] hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow cursor-pointer"
                  >
                    Move All to Cart
                  </button>
                )}
              </div>

              {wishlistItems.length === 0 ? (
                <div className="text-center py-12 text-xs text-[#6B7280]">
                  No saved books in your wishlist.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {wishlistItems.map(book => (
                    <div key={book.id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50 flex flex-col justify-between space-y-3">
                      <div className="flex gap-3">
                        <img src={book.coverImage} alt={book.title} className="w-12 h-16 object-cover rounded shadow-xs flex-shrink-0" />
                        <div className="min-w-0">
                          <h4 className="text-xs font-bold text-[#111827] truncate">{book.title}</h4>
                          <p className="text-[11px] text-[#6B7280] truncate">by {book.author}</p>
                          <p className="text-xs font-mono font-bold text-[#111827] mt-1">${(book.discountPrice || book.price).toFixed(2)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 pt-2 border-t border-slate-200">
                        <button
                          onClick={() => {
                            addToCart(book, 1);
                            removeFromWishlist(book.id);
                          }}
                          className="flex-1 py-1.5 bg-[#1F2937] text-white text-xs font-bold rounded-lg cursor-pointer"
                        >
                          Add to Cart
                        </button>
                        <button
                          onClick={() => removeFromWishlist(book.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 rounded cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: SAVED ADDRESSES */}
          {activeTab === 'addresses' && (
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-subtle space-y-6">
              <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                <h2 className="text-lg font-bold text-[#111827]">Saved Addresses</h2>
                <button
                  onClick={() => setShowAddAddress(prev => !prev)}
                  className="px-4 py-2 bg-[#1F2937] hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Address</span>
                </button>
              </div>

              {showAddAddress && (
                <form onSubmit={handleAddAddress} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4 text-xs">
                  <h3 className="font-bold text-[#111827]">Add New Address</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="sm:col-span-2">
                      <label className="block text-[#6B7280] mb-1">Street Address</label>
                      <input
                        type="text"
                        required
                        value={addrStreet}
                        onChange={(e) => setAddrStreet(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-[#6B7280] mb-1">City</label>
                      <input
                        type="text"
                        required
                        value={addrCity}
                        onChange={(e) => setAddrCity(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-[#6B7280] mb-1">State</label>
                      <input
                        type="text"
                        required
                        value={addrState}
                        onChange={(e) => setAddrState(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-[#6B7280] mb-1">Pincode</label>
                      <input
                        type="text"
                        required
                        value={addrPincode}
                        onChange={(e) => setAddrPincode(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button type="submit" className="px-5 py-2 bg-[#1F2937] text-white font-bold rounded-xl">
                      Save
                    </button>
                    <button type="button" onClick={() => setShowAddAddress(false)} className="px-4 py-2 border border-slate-200 rounded-xl">
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(currentUser.addresses || []).map(addr => (
                  <div key={addr.id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50 text-xs space-y-1.5 relative">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-[#111827]">{addr.title}</span>
                      <button onClick={() => deleteAddress(addr.id)} className="text-slate-400 hover:text-rose-600">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-[#6B7280]">{addr.street}</p>
                    <p className="text-[#6B7280]">{addr.city}, {addr.state} {addr.pincode}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: SETTINGS */}
          {activeTab === 'settings' && (
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-subtle space-y-6 text-xs text-left">
              <h2 className="text-lg font-bold text-[#111827] pb-4 border-b border-slate-100">
                Account Settings
              </h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div>
                    <h4 className="font-bold text-[#111827]">Email Notifications</h4>
                    <p className="text-[#6B7280]">Receive order status updates and shipping notifications</p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded text-[#1F2937]" />
                </div>
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div>
                    <h4 className="font-bold text-[#111827]">Promotional Vouchers</h4>
                    <p className="text-[#6B7280]">Receive occasional member discounts and literary book club newsletters</p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded text-[#1F2937]" />
                </div>
              </div>
            </div>
          )}

        </div>
      </div>

    </div>
  );
};
