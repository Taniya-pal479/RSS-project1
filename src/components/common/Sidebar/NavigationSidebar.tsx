import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Globe, Calendar, Layers, ChevronDown, 
  ChevronRight, PlusCircle, Settings, X, Loader2 
} from 'lucide-react';
import { 
  useGetLanguagesQuery, 
  useGetCategoriesQuery, 
  useGetSubCategoriesQuery // <-- New Hook
} from '../../../services/rssApi';
import { useAppDispatch, useAppSelector } from '../../../hook/store';
import { setLanguage, toggleSidebar } from '../../../store/slices/uiSlice';
import flagIcon from '../../../assets/flagIcon1.png';

// --- CHILD COMPONENT: Handles Single Category & its Subcategories ---
const SidebarCategoryItem = ({ category }: { category: any }) => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  // 1. Fetch Subcategories ONLY if this category is open
  // 'skip: !isOpen' ensures we don't spam the API when sidebar is closed
  const { data: subCategories = [], isLoading } = useGetSubCategoriesQuery(category.id, {
    skip: !isOpen, 
  });

  return (
    <div className="mb-1">
      {/* Category Header Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl font-medium transition-all duration-200 group ${isOpen ? 'bg-gray-50 text-gray-900' : 'text-gray-500 hover:bg-gray-50'}`}
      >
        <div className="flex items-center gap-3">
          <Layers size={20} className={isOpen ? 'text-[#F97316]' : 'text-gray-400 group-hover:text-gray-600'} /> 
          <span className="truncate max-w-[130px] capitalize">
            {category.name || category.slug}
          </span>
        </div>
        {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
      </button>

      {/* Subcategories Dropdown List */}
      {isOpen && (
        <div className="ml-4 pl-4 border-l border-[#FED7AA] my-1 space-y-1 transition-all duration-300">
          
          {/* Loading State */}
          {isLoading && (
            <div className="flex items-center gap-2 px-2 py-1 text-xs text-gray-400">
              <Loader2 size={10} className="animate-spin" /> Loading...
            </div>
          )}

          {/* List Data */}
          {!isLoading && subCategories.length > 0 ? (
            subCategories.map((sub: any) => (
              <button
                key={sub.id}
                onClick={() => navigate(`/category/${category.id}/subcategory/${sub.id}`)}
                className="flex items-center gap-2 w-full text-left text-xs font-medium text-gray-500 hover:text-[#F97316] py-2 px-2 rounded-lg hover:bg-[#FFF7ED] transition-colors"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-gray-300 hover:bg-[#F97316] shrink-0" />
                <span className="truncate">{sub.name || sub.slug}</span>
              </button>
            ))
          ) : (
            !isLoading && (
              <div className="px-2 py-1 text-[10px] text-gray-400 italic">No items found</div>
            )
          )}

          {/* Add New Button */}
          <button 
              onClick={() => navigate(`/add-subcategory/${category.id}`)}
              className="text-xs text-[#F97316] flex items-center gap-1 pl-2 py-1 hover:underline font-medium mt-1"
          >
              <PlusCircle size={12} /> Add New
          </button>
        </div>
      )}
    </div>
  );
};


// --- MAIN PARENT COMPONENT ---
const NavigationSidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  
  const { currentLanguage, isSidebarOpen } = useAppSelector((state) => state.ui);
  
  // Fetch Global Data
  const { data: languages = [] } = useGetLanguagesQuery();
  const { data: categoryResponse } = useGetCategoriesQuery(currentLanguage);
  const categories = categoryResponse?.data || [];

  const [langExpanded, setLangExpanded] = useState(false);
  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/20 z-40 lg:hidden ${isSidebarOpen ? 'block' : 'hidden'}`}
        onClick={() => dispatch(toggleSidebar())}
      />

      <aside className={`
        fixed lg:static z-50 h-screen w-72 bg-white border-r border-gray-100 flex flex-col transition-transform duration-300
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0
      `}>
        {/* Logo */}
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-saffron-600 to-saffron-500 flex items-center justify-center shadow-lg shadow-saffron-500/20 text-white shrink-0">
            <img src={flagIcon} className="w-5 brightness-0 invert" alt="Logo" />
          </div>
          <div>
            <h1 className="font-bold text-gray-900 leading-tight">RSS Portal</h1>
            <p className="text-xs text-gray-400 font-medium tracking-wider uppercase">Admin Console</p>
          </div>
          <button onClick={() => dispatch(toggleSidebar())} className="lg:hidden ml-auto text-gray-400">
            <X size={20} />
          </button>
        </div>

        {/* Menu */}
        <nav className="flex-1 overflow-y-auto px-4 space-y-1 custom-scrollbar">
          
          <button 
            onClick={() => navigate('/dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition-all ${isActive('/dashboard') ? 'bg-saffron-50 text-saffron-700' : 'text-gray-500 hover:bg-gray-50'}`}
          >
            {isActive('/dashboard') && <div className="absolute left-0 w-1 h-8 bg-saffron-500 rounded-r-full" />}
            <LayoutDashboard size={20} /> Dashboard
          </button>

          {/* Languages */}
          <div>
            <button 
              onClick={() => setLangExpanded(!langExpanded)}
              className="w-full flex items-center justify-between px-4 py-3 rounded-lg font-medium text-gray-500 hover:bg-gray-50 transition-all"
            >
              <div className="flex items-center gap-3"><Globe size={20} /> Languages</div>
              {langExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            </button>
            
            {langExpanded && (
              <div className="pl-12 space-y-1 border-l-2 border-gray-100 ml-6 my-1">
                {languages.map(lang => (
                  <button 
                    key={lang.code}
                    onClick={() => dispatch(setLanguage(lang.code))}
                    className={`block text-sm py-1 w-full text-left ${currentLanguage === lang.code ? 'text-saffron-600 font-bold' : 'text-gray-500 hover:text-saffron-600'}`}
                  >
                    {lang.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* DYNAMIC CATEGORIES SECTION */}
          <div className="pt-4">
            <div className="flex justify-between items-center px-4 mb-2">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Categories</span>
              <button onClick={() => navigate('/add-category')} className="text-saffron-500 hover:text-saffron-700">
                <PlusCircle size={16} />
              </button>
            </div>

            {/* We map categories here, but each item handles its own logic now */}
            {categories && categories.length > 0 ? (
              categories.map(cat => (
                <SidebarCategoryItem key={cat.id} category={cat} />
              ))
            ) : (
               <div className="px-4 text-xs text-gray-400 italic">No categories found</div>
            )}
          </div>

        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100 mt-auto">
          <button className="flex items-center gap-3 px-4 py-3 w-full text-gray-500 hover:bg-gray-50 rounded-lg font-medium">
            <Settings size={20} /> Settings
          </button>
        </div>
      </aside>
    </>
  );
};

export default NavigationSidebar;