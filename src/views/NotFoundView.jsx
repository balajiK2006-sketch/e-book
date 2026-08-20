import React from 'react';
import { BookOpen, Compass, ArrowLeft } from 'lucide-react';

export const NotFoundView = ({ onNavigate }) => {
  return (
    <div className="max-w-md mx-auto py-20 px-4 text-center space-y-6">
      <div className="w-20 h-20 rounded-3xl bg-amber-50 dark:bg-slate-800 text-amber-500 flex items-center justify-center mx-auto shadow-lg">
        <BookOpen className="w-10 h-10" />
      </div>
      <div>
        <span className="font-mono text-4xl font-extrabold text-amber-500">404</span>
        <h1 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mt-1">
          Page Not Found
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
          The page or book you are looking for might have been moved or removed from our catalog shelves.
        </p>
      </div>

      <div className="flex justify-center gap-3">
        <button
          onClick={() => onNavigate('home')}
          className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-navy-950 font-bold text-xs rounded-xl shadow flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return Home</span>
        </button>
        <button
          onClick={() => onNavigate('shop')}
          className="px-6 py-3 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-xs rounded-xl hover:bg-slate-200"
        >
          Browse Catalog
        </button>
      </div>
    </div>
  );
};
