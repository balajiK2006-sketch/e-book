import React, { useState } from 'react';
import { 
  BarChart3, 
  Package, 
  BookPlus, 
  Users, 
  DollarSign, 
  TrendingUp, 
  Edit, 
  Trash2, 
  Plus, 
  X, 
  ShieldCheck, 
  Search, 
  CheckCircle2, 
  Clock, 
  Truck, 
  Layers,
  RotateCcw,
  Sparkles,
  AlertTriangle
} from 'lucide-react';
import { useBooks } from '../context/BookContext';
import { useOrders } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export const AdminDashboardView = ({ onNavigate }) => {
  const { books, categories, addBook, updateBook, deleteBook, resetToDefaultCatalog } = useBooks();
  const { orders, updateOrderStatus } = useOrders();
  const { allUsers } = useAuth();
  const { addToast } = useToast();

  const [activeAdminTab, setActiveAdminTab] = useState('overview'); // 'overview', 'books', 'orders', 'users', 'categories'
  const [bookSearch, setBookSearch] = useState('');
  
  // Add / Edit Book Modal state
  const [showBookModal, setShowBookModal] = useState(false);
  const [editingBookId, setEditingBookId] = useState(null);

  const [modalTitle, setModalTitle] = useState('');
  const [modalAuthor, setModalAuthor] = useState('');
  const [modalCategory, setModalCategory] = useState('fiction');
  const [modalPrice, setModalPrice] = useState('24.99');
  const [modalDiscountPrice, setModalDiscountPrice] = useState('19.99');
  const [modalStock, setModalStock] = useState('50');
  const [modalIsbn, setModalIsbn] = useState('978-0123456789');
  const [modalCoverImage, setModalCoverImage] = useState('');
  const [modalDescription, setModalDescription] = useState('');
  const [modalFormat, setModalFormat] = useState('Hardcover');
  const [modalIsFeatured, setModalIsFeatured] = useState(false);
  const [modalIsBestSeller, setModalIsBestSeller] = useState(false);
  const [modalIsNewArrival, setModalIsNewArrival] = useState(true);

  // Computed metrics
  const totalRevenue = orders.reduce((acc, o) => acc + (o.status !== 'Cancelled' ? o.pricing.total : 0), 0);
  const totalCompletedOrders = orders.filter(o => o.status === 'Delivered').length;
  const lowStockBooks = books.filter(b => b.stock < 30);

  const filteredBooks = books.filter(b => 
    b.title.toLowerCase().includes(bookSearch.toLowerCase()) ||
    b.author.toLowerCase().includes(bookSearch.toLowerCase()) ||
    (b.categoryName || '').toLowerCase().includes(bookSearch.toLowerCase())
  );

  const handleOpenAddModal = () => {
    setEditingBookId(null);
    setModalTitle('');
    setModalAuthor('');
    setModalCategory('fiction');
    setModalPrice('24.99');
    setModalDiscountPrice('19.99');
    setModalStock('50');
    setModalIsbn('978-0123456789');
    setModalCoverImage('https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=700&q=80');
    setModalDescription('');
    setModalFormat('Hardcover');
    setModalIsFeatured(false);
    setModalIsBestSeller(false);
    setModalIsNewArrival(true);
    setShowBookModal(true);
  };

  const handleOpenEditModal = (book) => {
    setEditingBookId(book.id);
    setModalTitle(book.title);
    setModalAuthor(book.author);
    setModalCategory(book.category);
    setModalPrice(String(book.price));
    setModalDiscountPrice(book.discountPrice ? String(book.discountPrice) : '');
    setModalStock(String(book.stock));
    setModalIsbn(book.isbn || '978-0123456789');
    setModalCoverImage(book.coverImage);
    setModalDescription(book.description);
    setModalFormat(book.format || 'Hardcover');
    setModalIsFeatured(!!book.isFeatured);
    setModalIsBestSeller(!!book.isBestSeller);
    setModalIsNewArrival(!!book.isNewArrival);
    setShowBookModal(true);
  };

  const handleSaveBook = (e) => {
    e.preventDefault();
    if (!modalTitle || !modalAuthor || !modalPrice) {
      addToast('Please fill out required book fields.', 'error');
      return;
    }

    const bookData = {
      title: modalTitle,
      author: modalAuthor,
      category: modalCategory,
      price: Number(modalPrice),
      discountPrice: modalDiscountPrice ? Number(modalDiscountPrice) : null,
      stock: Number(modalStock) || 20,
      isbn: modalIsbn,
      coverImage: modalCoverImage || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=700&q=80',
      description: modalDescription,
      format: modalFormat,
      isFeatured: modalIsFeatured,
      isBestSeller: modalIsBestSeller,
      isNewArrival: modalIsNewArrival
    };

    if (editingBookId) {
      updateBook(editingBookId, bookData);
    } else {
      addBook(bookData);
    }

    setShowBookModal(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 text-left">
      
      {/* Admin Top Header */}
      <div className="bg-gradient-to-r from-navy-950 via-slate-900 to-amber-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 bg-amber-500 text-navy-950 text-xs font-black uppercase rounded-lg">
              Administrator
            </span>
            <span className="text-xs text-amber-300 font-semibold">Store Management Portal</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold mt-1">BookNest Administration</h1>
          <p className="text-xs text-slate-300">Manage store inventory, process customer orders, and track sales revenue</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={resetToDefaultCatalog}
            className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-xl border border-white/10 transition-colors flex items-center gap-1.5"
            title="Reset to 24 original sample books"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Default Catalog</span>
          </button>

          <button
            onClick={() => onNavigate('shop')}
            className="px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-navy-950 text-xs font-bold rounded-xl shadow transition-colors"
          >
            View Live Store →
          </button>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 text-xs sm:text-sm font-bold overflow-x-auto">
        {[
          { id: 'overview', label: 'Sales & Analytics', icon: BarChart3 },
          { id: 'books', label: `Manage Books (${books.length})`, icon: Package },
          { id: 'orders', label: `Customer Orders (${orders.length})`, icon: Truck },
          { id: 'categories', label: `Categories (${categories.length})`, icon: Layers },
          { id: 'users', label: `Registered Users (${allUsers.length})`, icon: Users }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeAdminTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveAdminTab(tab.id)}
              className={`flex items-center gap-2 pb-4 px-4 sm:px-6 transition-all border-b-2 whitespace-nowrap ${
                isActive
                  ? 'border-amber-500 text-amber-600 dark:text-amber-400 font-extrabold'
                  : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW ANALYTICS */}
      {activeAdminTab === 'overview' && (
        <div className="space-y-8">
          
          {/* Key Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2">
              <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase tracking-wider">
                <span>Total Revenue</span>
                <DollarSign className="w-4 h-4 text-emerald-500" />
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold font-mono text-slate-900 dark:text-white">
                ${totalRevenue.toFixed(2)}
              </p>
              <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                +18.4% from last month
              </span>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2">
              <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase tracking-wider">
                <span>Total Orders</span>
                <Package className="w-4 h-4 text-blue-500" />
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold font-mono text-slate-900 dark:text-white">
                {orders.length}
              </p>
              <span className="text-[11px] text-slate-400 font-semibold">
                {totalCompletedOrders} delivered successfully
              </span>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2">
              <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase tracking-wider">
                <span>Active Book Titles</span>
                <Sparkles className="w-4 h-4 text-amber-500" />
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold font-mono text-slate-900 dark:text-white">
                {books.length}
              </p>
              <span className="text-[11px] text-slate-400 font-semibold">
                Across {categories.length} genres
              </span>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2">
              <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase tracking-wider">
                <span>Inventory Alerts</span>
                <AlertTriangle className="w-4 h-4 text-amber-500" />
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold font-mono text-amber-500">
                {lowStockBooks.length}
              </p>
              <span className="text-[11px] text-amber-600 font-semibold">
                Titles with stock &lt; 30 copies
              </span>
            </div>
          </div>

          {/* Recent Orders Overview */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Recent Customer Orders</h3>
            <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {orders.slice(0, 5).map(order => (
                <div key={order.id} className="py-3 flex items-center justify-between gap-4">
                  <div>
                    <span className="font-mono font-bold text-slate-900 dark:text-white">{order.id}</span>
                    <p className="text-slate-400 text-[11px]">{order.customerInfo.fullName} • {order.items.length} items</p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono font-extrabold text-slate-900 dark:text-white">${order.pricing.total.toFixed(2)}</span>
                    <p className="text-amber-500 font-semibold text-[11px]">{order.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: MANAGE BOOKS (CRUD) */}
      {activeAdminTab === 'books' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-sm">
              <input
                type="text"
                placeholder="Search catalog by title, author..."
                value={bookSearch}
                onChange={(e) => setBookSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>

            <button
              onClick={handleOpenAddModal}
              className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-navy-950 font-bold text-xs rounded-xl flex items-center gap-1.5 shadow"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Book</span>
            </button>
          </div>

          {/* Books Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                  <th className="py-3 px-2">Book</th>
                  <th className="py-3 px-2">Category</th>
                  <th className="py-3 px-2">Price</th>
                  <th className="py-3 px-2">Discount</th>
                  <th className="py-3 px-2">Stock</th>
                  <th className="py-3 px-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredBooks.map(book => (
                  <tr key={book.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                    <td className="py-3 px-2 flex items-center gap-3">
                      <img src={book.coverImage} alt={book.title} className="w-8 h-12 object-cover rounded shadow-xs flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="font-bold text-slate-900 dark:text-white truncate max-w-xs">{book.title}</p>
                        <p className="text-[11px] text-slate-400">by {book.author}</p>
                      </div>
                    </td>
                    <td className="py-3 px-2">
                      <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded font-medium">
                        {book.categoryName}
                      </span>
                    </td>
                    <td className="py-3 px-2 font-mono font-bold text-slate-900 dark:text-white">
                      ${book.price.toFixed(2)}
                    </td>
                    <td className="py-3 px-2 font-mono">
                      {book.discountPrice ? (
                        <span className="text-emerald-600 font-bold">${book.discountPrice.toFixed(2)}</span>
                      ) : (
                        <span className="text-slate-400">-</span>
                      )}
                    </td>
                    <td className="py-3 px-2 font-mono">
                      <span className={`font-bold ${book.stock < 30 ? 'text-amber-500' : 'text-slate-800 dark:text-slate-200'}`}>
                        {book.stock} copies
                      </span>
                    </td>
                    <td className="py-3 px-2 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleOpenEditModal(book)}
                          className="p-1.5 text-slate-500 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteBook(book.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      )}

      {/* TAB 3: MANAGE ORDERS */}
      {activeAdminTab === 'orders' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Customer Orders Management</h2>
          
          <div className="space-y-4">
            {orders.map(order => (
              <div key={order.id} className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-700">
                  <div>
                    <span className="font-mono font-bold text-slate-900 dark:text-white text-sm">{order.id}</span>
                    <p className="text-xs text-slate-400">Customer: <strong>{order.customerInfo.fullName}</strong> ({order.customerInfo.email})</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold text-slate-400">Status:</span>
                    <select
                      value={order.status}
                      onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                      className="px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-amber-600 dark:text-amber-400 focus:outline-none"
                    >
                      <option value="Placed">Placed</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Packed">Packed</option>
                      <option value="In Transit">In Transit</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                    <span className="font-mono font-extrabold text-sm text-slate-900 dark:text-white">
                      ${order.pricing.total.toFixed(2)}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="font-semibold text-slate-500 mb-1">Purchased Titles:</p>
                    <div className="space-y-1">
                      {order.items.map((it, idx) => (
                        <div key={idx} className="flex justify-between">
                          <span className="truncate max-w-xs">{it.quantity}x {it.title} ({it.format})</span>
                          <span className="font-mono font-semibold">${(it.price * it.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-500 mb-1">Delivery Destination:</p>
                    <p className="text-slate-700 dark:text-slate-300">
                      {order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.pincode}
                    </p>
                    <p className="text-slate-400 mt-1">Payment: {order.paymentMethod}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: CATEGORIES */}
      {activeAdminTab === 'categories' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Store Categories & Genres</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {categories.map(cat => (
              <div key={cat.id} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-xs">{cat.name}</h4>
                  <p className="text-[11px] text-slate-400">{cat.itemCount}+ books in catalog</p>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 bg-amber-500/10 text-amber-500 rounded font-bold">
                  {cat.slug}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: USERS */}
      {activeAdminTab === 'users' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Registered Readers & Staff</h2>
          <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {allUsers.map(usr => (
              <div key={usr.id} className="py-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img src={usr.avatar} alt={usr.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">{usr.name}</h4>
                    <p className="text-slate-400">{usr.email} • {usr.phone}</p>
                  </div>
                </div>
                <span className={`px-2.5 py-1 rounded-md text-[10px] uppercase font-bold ${
                  usr.role === 'admin' ? 'bg-amber-500 text-navy-950' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}>
                  {usr.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add / Edit Book Modal */}
      {showBookModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/70 backdrop-blur-xs animate-fade-in overflow-y-auto">
          <div className="w-full max-w-2xl bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 space-y-6 my-8">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {editingBookId ? 'Edit Book Details' : 'Add New Book to Store'}
              </h3>
              <button onClick={() => setShowBookModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveBook} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">Title *</label>
                  <input
                    type="text"
                    required
                    value={modalTitle}
                    onChange={(e) => setModalTitle(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">Author *</label>
                  <input
                    type="text"
                    required
                    value={modalAuthor}
                    onChange={(e) => setModalAuthor(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">Category *</label>
                  <select
                    value={modalCategory}
                    onChange={(e) => setModalCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                  >
                    {categories.map(c => (
                      <option key={c.id} value={c.slug}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">Format</label>
                  <select
                    value={modalFormat}
                    onChange={(e) => setModalFormat(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                  >
                    <option>Hardcover</option>
                    <option>Paperback</option>
                    <option>E-Book</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">Regular Price ($) *</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={modalPrice}
                    onChange={(e) => setModalPrice(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">Discount Price ($ optional)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={modalDiscountPrice}
                    onChange={(e) => setModalDiscountPrice(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">Stock Quantity *</label>
                  <input
                    type="number"
                    required
                    value={modalStock}
                    onChange={(e) => setModalStock(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">Cover Image URL</label>
                  <input
                    type="url"
                    value={modalCoverImage}
                    onChange={(e) => setModalCoverImage(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">Description / Synopsis</label>
                <textarea
                  rows={3}
                  value={modalDescription}
                  onChange={(e) => setModalDescription(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                />
              </div>

              <div className="flex gap-4 pt-1">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={modalIsFeatured}
                    onChange={(e) => setModalIsFeatured(e.target.checked)}
                    className="rounded text-amber-500"
                  />
                  <span>Featured</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={modalIsBestSeller}
                    onChange={(e) => setModalIsBestSeller(e.target.checked)}
                    className="rounded text-amber-500"
                  />
                  <span>Best Seller</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={modalIsNewArrival}
                    onChange={(e) => setModalIsNewArrival(e.target.checked)}
                    className="rounded text-amber-500"
                  />
                  <span>New Arrival</span>
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowBookModal(false)}
                  className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-amber-500 text-navy-950 font-bold rounded-xl shadow"
                >
                  Save Book
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
