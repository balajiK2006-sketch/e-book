import React, { useState } from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  BookOpen, 
  ChevronRight, 
  Cpu, 
  Code, 
  Bot, 
  Database, 
  Briefcase, 
  Rocket, 
  Compass, 
  UserCheck, 
  GraduationCap, 
  Smile, 
  Mail, 
  CheckCircle2,
  Tag
} from 'lucide-react';
import { useBooks } from '../context/BookContext';
import { useToast } from '../context/ToastContext';
import { BookCard } from '../components/books/BookCard';

export const HomeView = ({ onNavigate, onSelectBook }) => {
  const { categories, books, setSelectedCategory } = useBooks();
  const { addToast } = useToast();

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const featuredBooks = books.filter(b => b.isFeatured).slice(0, 4);
  const bestSellerBooks = books.filter(b => b.isBestSeller).slice(0, 4);
  const newArrivalBooks = books.filter(b => b.isNewArrival).slice(0, 4);

  const categoryIcons = {
    'Cpu': Cpu,
    'Code': Code,
    'Bot': Bot,
    'Database': Database,
    'Briefcase': Briefcase,
    'Sparkles': Sparkles,
    'BookOpen': BookOpen,
    'Rocket': Rocket,
    'Compass': Compass,
    'UserCheck': UserCheck,
    'GraduationCap': GraduationCap,
    'Smile': Smile
  };

  const handleCategoryClick = (slug) => {
    setSelectedCategory(slug);
    onNavigate('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      addToast('Please enter a valid email address.', 'error');
      return;
    }
    setSubscribed(true);
    addToast('Thank you for subscribing to BookVerse updates!', 'success');
    setNewsletterEmail('');
  };

  return (
    <div className="space-y-24 pb-20">
      
      {/* SECTION 1: HERO SECTION */}
      <section className="bg-white border-b border-slate-200/80 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 text-left space-y-6">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 border border-slate-200 rounded-full text-xs font-semibold text-[#1F2937]">
                <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>Curated Book Collections & Academic Editions</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#111827] leading-[1.15] tracking-tight">
                Find Your Next <br />
                <span className="text-[#1F2937]">Great Read.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#6B7280] max-w-xl leading-relaxed">
                Explore thousands of books across technology, fiction, business, education, and more.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    onNavigate('catalog');
                  }}
                  className="px-8 py-4 bg-[#1F2937] hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>Browse Books</span>
                  <ArrowRight className="w-4 h-4 text-[#F59E0B]" />
                </button>

                <button
                  onClick={() => onNavigate('categories')}
                  className="px-6 py-4 bg-slate-50 hover:bg-slate-100 text-[#111827] text-xs font-bold rounded-xl border border-slate-200 transition-colors cursor-pointer"
                >
                  Explore Categories
                </button>
              </div>

            </div>

            {/* Right Featured Books Visual */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-72 sm:w-80 aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border-4 border-white book-spine-effect">
                <img
                  src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80"
                  alt="Featured Book"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/90 via-transparent to-transparent flex flex-col justify-end p-6 text-white text-left">
                  <span className="px-2 py-0.5 bg-[#F59E0B] text-[#111827] font-extrabold text-[10px] uppercase rounded self-start mb-2">
                    Editor's Pick
                  </span>
                  <h3 className="text-xl font-bold font-serif leading-snug">The Midnight Library</h3>
                  <p className="text-xs text-slate-300 mt-1">by Matt Haig • 4.8 ★</p>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/20">
                    <span className="text-base font-mono font-bold text-white">$17.49</span>
                    <button
                      onClick={() => onSelectBook('bv-12')}
                      className="px-3 py-1.5 bg-white text-[#111827] text-xs font-bold rounded-lg hover:bg-slate-100"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: SHOP BY CATEGORY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#111827]">
              Shop by Category
            </h2>
            <p className="text-xs sm:text-sm text-[#6B7280] mt-1">
              Find exactly what you are looking for in our specialized literary sections
            </p>
          </div>
          <button
            onClick={() => onNavigate('categories')}
            className="text-xs font-bold text-[#2563EB] hover:underline flex items-center gap-1"
          >
            <span>View All Categories</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* 4 cols on desktop, 2-3 on tablet, 2 on mobile */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories.map(cat => {
            const Icon = categoryIcons[cat.iconName] || BookOpen;
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.slug)}
                className="p-5 rounded-2xl bg-white border border-slate-200/80 hover:border-slate-300 hover:shadow-card-hover transition-all text-left group flex items-start gap-4 cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 text-[#1F2937] flex items-center justify-center flex-shrink-0 group-hover:bg-[#1F2937] group-hover:text-[#F59E0B] transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-bold text-[#111827] group-hover:text-[#2563EB] transition-colors truncate">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-[#6B7280] mt-0.5">
                    {cat.bookCount} books
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: FEATURED BOOKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#111827]">
              Featured Books
            </h2>
            <p className="text-xs sm:text-sm text-[#6B7280] mt-1">
              Handpicked selections from our editors this month
            </p>
          </div>
          <button
            onClick={() => {
              setSelectedCategory('all');
              onNavigate('catalog');
            }}
            className="text-xs font-bold text-[#2563EB] hover:underline flex items-center gap-1"
          >
            <span>View All Books</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featuredBooks.map(book => (
            <BookCard key={book.id} book={book} onSelectBook={onSelectBook} />
          ))}
        </div>
      </section>

      {/* SECTION 4: BEST SELLERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#111827]">
              Best Sellers
            </h2>
            <p className="text-xs sm:text-sm text-[#6B7280] mt-1">
              Top trending titles across worldwide book lovers
            </p>
          </div>
          <button
            onClick={() => {
              setSelectedCategory('all');
              onNavigate('catalog');
            }}
            className="text-xs font-bold text-[#2563EB] hover:underline flex items-center gap-1"
          >
            <span>Explore Best Sellers</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {bestSellerBooks.map(book => (
            <BookCard key={book.id} book={book} onSelectBook={onSelectBook} />
          ))}
        </div>
      </section>

      {/* SECTION 5: NEW ARRIVALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#111827]">
              New Arrivals
            </h2>
            <p className="text-xs sm:text-sm text-[#6B7280] mt-1">
              Freshly published additions to our inventory
            </p>
          </div>
          <button
            onClick={() => {
              setSelectedCategory('all');
              onNavigate('catalog');
            }}
            className="text-xs font-bold text-[#2563EB] hover:underline flex items-center gap-1"
          >
            <span>Browse New Releases</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {newArrivalBooks.map(book => (
            <BookCard key={book.id} book={book} onSelectBook={onSelectBook} />
          ))}
        </div>
      </section>

      {/* SECTION 6: PROMOTIONAL BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-[#1F2937] text-white text-left flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs uppercase font-bold tracking-widest text-[#F59E0B]">
              Seasonal Promotion
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold leading-tight">
              Expand Your Knowledge. <br />
              Get up to 30% off selected books.
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Upgrade your personal library with our handpicked collection of academic, technical, and fiction masterworks.
            </p>
          </div>

          <button
            onClick={() => {
              setSelectedCategory('all');
              onNavigate('catalog');
            }}
            className="px-8 py-4 bg-[#F59E0B] hover:bg-amber-600 text-[#111827] text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition-colors whitespace-nowrap cursor-pointer"
          >
            Explore Offers
          </button>
        </div>
      </section>

      {/* SECTION 7: NEWSLETTER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-white border border-slate-200/80 shadow-subtle text-center space-y-4 max-w-2xl mx-auto">
          <h3 className="text-2xl font-serif font-bold text-[#111827]">
            Stay Updated with BookVerse
          </h3>
          <p className="text-xs sm:text-sm text-[#6B7280] max-w-md mx-auto">
            Subscribe to our weekly editorial reviews, author interviews, and exclusive member discounts.
          </p>

          {subscribed ? (
            <div className="inline-flex items-center gap-2 p-3 bg-emerald-50 text-emerald-800 rounded-xl text-xs font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Thank you for subscribing to BookVerse!</span>
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto pt-2">
              <input
                type="email"
                required
                placeholder="Enter your email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-[#1F2937] hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>

    </div>
  );
};
