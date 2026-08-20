import React from 'react';
import { 
  Filter, 
  RotateCcw, 
  Star, 
  Check, 
  DollarSign, 
  Layers, 
  Sparkles,
  X
} from 'lucide-react';
import { useBooks } from '../../context/BookContext';

export const BookFilterSidebar = ({ isMobile = false, onCloseMobile = () => {} }) => {
  const {
    categories,
    selectedCategory,
    setSelectedCategory,
    priceRange,
    setPriceRange,
    minRating,
    setMinRating,
    selectedFormat,
    setSelectedFormat,
    onlyInStock,
    setOnlyInStock,
    resetFilters
  } = useBooks();

  const formats = [
    { id: 'all', name: 'All Formats' },
    { id: 'Hardcover', name: 'Hardcover' },
    { id: 'Paperback', name: 'Paperback' },
    { id: 'E-Book', name: 'E-Book' }
  ];

  const ratingOptions = [
    { value: 0, label: 'All Ratings' },
    { value: 4.5, label: '4.5 & up (Top Rated)' },
    { value: 4.0, label: '4.0 & up' },
    { value: 3.5, label: '3.5 & up' }
  ];

  return (
    <aside className="w-full space-y-6 text-left">
      {/* Sidebar Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-amber-500" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
            Filters
          </h3>
        </div>
        <button
          onClick={resetFilters}
          className="text-xs text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1 font-semibold"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset All</span>
        </button>
      </div>

      {/* Categories */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
          Book Genres
        </h4>
        <div className="space-y-1 max-h-56 overflow-y-auto pr-1">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
              selectedCategory === 'all'
                ? 'bg-amber-500 text-navy-950 shadow-sm'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <span>All Categories</span>
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                selectedCategory === cat.slug
                  ? 'bg-amber-500 text-navy-950 shadow-sm'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span className="truncate">{cat.name}</span>
              <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                selectedCategory === cat.slug
                  ? 'bg-navy-950/20 text-navy-950'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
              }`}>
                {cat.itemCount}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Price Range Slider */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Max Price: <span className="text-slate-900 dark:text-white font-mono font-bold">${priceRange[1]}</span>
          </h4>
        </div>
        <input
          type="range"
          min="10"
          max="100"
          step="5"
          value={priceRange[1]}
          onChange={(e) => setPriceRange([0, Number(e.target.value)])}
          className="w-full accent-amber-500 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-slate-400 mt-1 font-mono">
          <span>$10</span>
          <span>$50</span>
          <span>$100+</span>
        </div>
      </div>

      {/* Customer Rating */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
          Customer Rating
        </h4>
        <div className="space-y-1.5">
          {ratingOptions.map(opt => (
            <button
              key={opt.value}
              onClick={() => setMinRating(opt.value)}
              className={`w-full flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs transition-colors ${
                minRating === opt.value
                  ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 font-bold border border-amber-300 dark:border-amber-800'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center text-amber-400">
                {opt.value > 0 ? (
                  <>
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span className="ml-1 font-bold text-slate-900 dark:text-white font-mono">
                      {opt.value}
                    </span>
                  </>
                ) : (
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                )}
              </div>
              <span className="text-xs">{opt.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Book Format */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
          Book Format
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {formats.map(fmt => (
            <button
              key={fmt.id}
              onClick={() => setSelectedFormat(fmt.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                selectedFormat === fmt.id
                  ? 'bg-navy-900 dark:bg-amber-500 text-white dark:text-navy-950 border-transparent shadow-sm'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-400'
              }`}
            >
              {fmt.name}
            </button>
          ))}
        </div>
      </div>

      {/* In-Stock Toggle */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
        <label className="flex items-center gap-2.5 cursor-pointer text-xs font-semibold text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={onlyInStock}
            onChange={(e) => setOnlyInStock(e.target.checked)}
            className="w-4 h-4 rounded text-amber-500 focus:ring-amber-400 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
          />
          <span>Show In-Stock Titles Only</span>
        </label>
      </div>

      {isMobile && (
        <button
          onClick={onCloseMobile}
          className="w-full py-2.5 bg-amber-500 text-navy-950 font-bold text-xs rounded-xl shadow-lg mt-4"
        >
          Apply Filters
        </button>
      )}
    </aside>
  );
};
