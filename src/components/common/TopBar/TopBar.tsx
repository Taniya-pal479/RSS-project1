import React from 'react';
import { Search, Bell, User, Menu } from 'lucide-react';
import { useAppDispatch } from '../../../hook/store';
import { toggleSidebar } from '../../../store/slices/uiSlice';

const TopBar = ({ title = "Overview" }: { title?: string }) => {
  const dispatch = useAppDispatch();

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-100 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button onClick={() => dispatch(toggleSidebar())} className="lg:hidden text-gray-500">
          <Menu size={24} />
        </button>
        <div>
          <h2 className="text-2xl font-bold text-rose-800">{title}</h2>
          <p className="text-sm text-gray-500 hidden sm:block">Welcome back, Admin.</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center bg-gray-50 border border-gray-200 rounded-full px-4 py-2 w-64 focus-within:ring-2 ring-saffron-100 transition-all">
          <Search size={18} className="text-gray-400" />
          <input type="text" placeholder="Search..." className="bg-transparent border-none outline-none ml-2 text-sm w-full text-gray-700" />
        </div>
        
        <button className="relative p-2.5 bg-white border border-gray-200 rounded-full text-gray-500 hover:text-saffron-600 hover:border-saffron-200 transition-all">
          <Bell size={20} />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white" />
        </button>

        <div className="flex items-center gap-2 pl-2 pr-4 py-1.5 bg-white border border-gray-200 rounded-full hover:shadow-md cursor-pointer transition-all">
          <img src="https://i.pravatar.cc/150?img=68" alt="Admin" className="w-8 h-8 rounded-full border-2 border-saffron-100" />
          <span className="text-sm font-semibold text-gray-700 hidden sm:block">Admin</span>
        </div>
      </div>
    </header>
  );
};

export default TopBar;