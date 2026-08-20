import React from 'react';
import { Search, RotateCcw, X, SlidersHorizontal } from 'lucide-react';
import { useBooks } from '../context/BookContext';
import { BookCard } from '../components/books/BookCard';

export const ShopView = ({ onNavigate, onSelectBook }) => {
  const {
    filteredBooks,
    categories,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    priceRange,
    setPriceRange,
    resetFilters
  } = useBooks();

  const selectedCategoryObj = categories.find(c => c.slug === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 text-left">
      
      {/* Top Header */}
      <div className="border-b border-slate-200/80 pb-6">
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#111827]">
          {selectedCategory === 'all' ? 'All Book Catalog' : selectedCategoryObj?.name}
        </h1>
        <p className="text-xs sm:text-sm text-[#6B7280] mt-1">
          {selectedCategoryObj?.description || 'Browse our complete catalog of books across technology, science, business, and literature.'}
        </p>
      </div>

      {/* Top Control Filters Bar */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-subtle space-y-4">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center">
          
          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search by title, author..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>

          {/* Category Dropdown Filter */}
          <div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            >
              <option value="all">All Categories ({categories.length})</option>
              {categories.map(c => (
                <option key={c.id} value={c.slug}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* Max Price Range Filter */}
          <div className="flex items-center gap-3 bg-slate-50 px-3.5 py-2 border border-slate-200 rounded-xl">
            <span className="text-xs font-semibold text-[#6B7280] whitespace-nowrap">
              Max: <strong className="text-[#111827] font-mono">${priceRange[1]}</strong>
            </span>
            <input
              type="range"
              min="10"
              max="100"
              step="5"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([0, Number(e.target.value)])}
              className="w-full accent-[#1F2937] h-1.5 bg-slate-200 rounded-lg cursor-pointer"
            />
          </div>

          {/* Sort By Filter */}
          <div className="flex items-center gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            >
              <option value="featured">Popularity</option>
              <option value="price-low">Price Low to High</option>
              <option value="price-high">Price High to Low</option>
              <option value="newest">Newest</option>
            </select>

            {(selectedCategory !== 'all' || searchQuery || priceRange[1] < 100) && (
              <button
                onClick={resetFilters}
                className="p-2.5 text-[#6B7280] hover:text-[#111827] hover:bg-slate-100 rounded-xl transition-colors flex-shrink-0"
                title="Reset filters"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
          </div>

        </div>

      </div>

      {/* Book Grid: Desktop 4, Tablet 2-3, Mobile 2 */}
      {filteredBooks.length === 0 ? (
        <div className="py-16 text-center bg-white rounded-3xl border border-slate-200/80 p-8 space-y-4 max-w-md mx-auto">
          <div className="w-14 h-14 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center mx-auto">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-[#111827]">No books matched your criteria</h3>
          <p className="text-xs text-[#6B7280]">
            Try adjusting your search query, genre category, or price range.
          </p>
          <button
            onClick={resetFilters}
            className="px-5 py-2 bg-[#1F2937] text-white text-xs font-bold rounded-xl shadow"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredBooks.map(book => (
            <BookCard key={book.id} book={book} onSelectBook={onSelectBook} />
          ))}
        </div>
      )}

    </div>
  );
};
