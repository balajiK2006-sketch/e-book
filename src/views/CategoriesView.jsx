import React from 'react';
import { 
  Cpu, 
  Code, 
  Bot, 
  Database, 
  Briefcase, 
  Sparkles, 
  BookOpen, 
  Rocket, 
  Compass, 
  UserCheck, 
  GraduationCap, 
  Smile, 
  ArrowRight 
} from 'lucide-react';
import { useBooks } from '../context/BookContext';

export const CategoriesView = ({ onNavigate }) => {
  const { categories, setSelectedCategory } = useBooks();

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

  const handleCategorySelect = (slug) => {
    setSelectedCategory(slug);
    onNavigate('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 text-left">
      
      {/* Header */}
      <div className="border-b border-slate-200/80 pb-6">
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#111827]">
          Book Categories
        </h1>
        <p className="text-sm text-[#6B7280] mt-1">
          Explore our specialized literary collections and academic disciplines
        </p>
      </div>

      {/* Categories Grid (Desktop: 4, Tablet: 2-3, Mobile: 2) */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {categories.map(cat => {
          const Icon = categoryIcons[cat.iconName] || BookOpen;

          return (
            <button
              key={cat.id}
              onClick={() => handleCategorySelect(cat.slug)}
              className="p-6 rounded-3xl bg-white border border-slate-200/80 hover:border-slate-300 hover:shadow-card-hover transition-all text-left flex flex-col justify-between group cursor-pointer h-56"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 text-[#1F2937] flex items-center justify-center group-hover:bg-[#1F2937] group-hover:text-[#F59E0B] transition-colors shadow-xs">
                  <Icon className="w-6 h-6 stroke-[1.8]" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#111827] group-hover:text-[#2563EB] transition-colors line-clamp-1">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-[#6B7280] line-clamp-2 mt-1 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-xs font-semibold text-[#6B7280]">
                <span>{cat.bookCount} Titles</span>
                <span className="text-[#1F2937] group-hover:text-[#2563EB] flex items-center gap-1">
                  <span>Browse</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          );
        })}
      </div>

    </div>
  );
};
