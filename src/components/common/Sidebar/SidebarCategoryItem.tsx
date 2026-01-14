import React, { useState } from "react";
import {
  Layers,
  ChevronDown,
  ChevronRight,
  PlusCircle,
  Loader2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useGetSubCategoriesQuery } from "../../../services/rssApi";

// --- CHILD COMPONENT: Handles Single Category & its Subcategories ---
const SidebarCategoryItem = ({ category }: { category: any }) => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  // 1. Fetch Subcategories ONLY if this category is open
  // 'skip: !isOpen' ensures we don't spam the API when sidebar is closed
  const { data: subCategories = [], isLoading } = useGetSubCategoriesQuery(
    category.id,
    {
      skip: !isOpen,
    }
  );

  return (
    <div className="mb-1">
      {/* Category Header Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl font-medium transition-all duration-200 group ${
          isOpen ? "bg-gray-50 text-gray-900" : "text-gray-500 hover:bg-gray-50"
        }`}
      >
        <div className="flex items-center gap-3">
          <Layers
            size={20}
            className={
              isOpen
                ? "text-[#F97316]"
                : "text-gray-400 group-hover:text-gray-600"
            }
          />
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
          {!isLoading && subCategories.length > 0
            ? subCategories.map((sub: any) => (
                <button
                  key={sub.id}
                  onClick={() =>
                    navigate(`/category/${category.id}/subcategory/${sub.id}`)
                  }
                  className="flex items-center gap-2 w-full text-left text-xs font-medium text-gray-500 hover:text-[#F97316] py-2 px-2 rounded-lg hover:bg-[#FFF7ED] transition-colors"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-300 hover:bg-[#F97316] shrink-0" />
                  <span className="truncate">{sub.name || sub.slug}</span>
                </button>
              ))
            : !isLoading && (
                <div className="px-2 py-1 text-[10px] text-gray-400 italic">
                  No items found
                </div>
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

export default SidebarCategoryItem;
