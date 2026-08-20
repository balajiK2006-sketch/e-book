import React, { useState } from 'react';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { BookProvider } from './context/BookContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { OrderProvider } from './context/OrderContext';

import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { ToastContainer } from './components/common/ToastContainer';
import { QuickViewModal } from './components/common/QuickViewModal';
import { CartDrawer } from './components/common/CartDrawer';

import { AuthScreen } from './views/AuthScreen';
import { HomeView } from './views/HomeView';
import { CategoriesView } from './views/CategoriesView';
import { ShopView } from './views/ShopView';
import { BookDetailsView } from './views/BookDetailsView';
import { CartView } from './views/CartView';
import { CheckoutView } from './views/CheckoutView';
import { UserDashboardView } from './views/UserDashboardView';
import { NotFoundView } from './views/NotFoundView';

const MainStore = () => {
  const { isAuthenticated } = useAuth();
  const [currentView, setCurrentView] = useState('home');
  const [selectedBookId, setSelectedBookId] = useState('bv-1');
  const [dashboardTab, setDashboardTab] = useState('profile');

  // If user is not authenticated, show AuthScreen first!
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#F8FAFC]">
        <AuthScreen />
        <ToastContainer />
      </div>
    );
  }

  const navigate = (view, param = null) => {
    if (view === 'book-details' && param) {
      setSelectedBookId(param);
    }
    if (view === 'profile' && param) {
      setDashboardTab(param);
    }
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectBook = (bookId) => {
    setSelectedBookId(bookId);
    setCurrentView('book-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#111827]">
      
      {/* Top Navbar */}
      <Navbar
        currentView={currentView}
        onNavigate={navigate}
        onSelectBook={handleSelectBook}
      />

      {/* Main View Area */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomeView onNavigate={navigate} onSelectBook={handleSelectBook} />
        )}
        {currentView === 'categories' && (
          <CategoriesView onNavigate={navigate} />
        )}
        {(currentView === 'catalog' || currentView === 'shop') && (
          <ShopView onNavigate={navigate} onSelectBook={handleSelectBook} />
        )}
        {currentView === 'book-details' && (
          <BookDetailsView
            bookId={selectedBookId}
            onNavigate={navigate}
            onSelectBook={handleSelectBook}
          />
        )}
        {currentView === 'cart' && (
          <CartView onNavigate={navigate} onSelectBook={handleSelectBook} />
        )}
        {currentView === 'checkout' && (
          <CheckoutView onNavigate={navigate} />
        )}
        {currentView === 'profile' && (
          <UserDashboardView
            initialTab={dashboardTab}
            onNavigate={navigate}
            onSelectBook={handleSelectBook}
          />
        )}
        {currentView === 'notfound' && (
          <NotFoundView onNavigate={navigate} />
        )}
      </main>

      {/* Slide Drawer, Quick View Modal & Toast Container */}
      <QuickViewModal onNavigate={navigate} onSelectBook={handleSelectBook} />
      <CartDrawer onNavigate={navigate} onSelectBook={handleSelectBook} />
      <ToastContainer />

      {/* Footer */}
      <Footer onNavigate={navigate} />

    </div>
  );
};

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <BookProvider>
          <CartProvider>
            <WishlistProvider>
              <OrderProvider>
                <MainStore />
              </OrderProvider>
            </WishlistProvider>
          </CartProvider>
        </BookProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
