import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

import {
  LayoutDashboard,
  Globe,
  ChevronDown,
  ChevronRight,
  PlusCircle,
  Settings,
  X,
} from "lucide-react";
import {
  useGetLanguagesQuery,
  useGetCategoriesQuery,
} from "../../../services/rssApi";
import { useAppDispatch, useAppSelector } from "../../../hook/store";
import { toggleSidebar } from "../../../store/slices/uiSlice";
import flagIcon from "../../../assets/flagIcon1.png";
import SidebarCategoryItem from "./SidebarCategoryItem";

// --- MAIN PARENT COMPONENT ---
const NavigationSidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const [selectedLangauge, setSelectedLangauge] = useState("en");

  const { currentLanguage, isSidebarOpen } = useAppSelector(
    (state) => state.ui
  );

  // Fetch Global Data
  const { data: languages = [] } = useGetLanguagesQuery();
  const { data: categoryResponse } = useGetCategoriesQuery(currentLanguage);
  const categories = categoryResponse?.data || [];
  const { i18n, t } = useTranslation();

  const [langExpanded, setLangExpanded] = useState(false);
  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/20 z-40 lg:hidden ${
          isSidebarOpen ? "block" : "hidden"
        }`}
        onClick={() => dispatch(toggleSidebar())}
      />

      <aside
        className={`
        fixed lg:static z-50 h-screen w-72 bg-white border-r border-gray-100 flex flex-col transition-transform duration-300
        ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0
      `}
      >
        {/* Logo */}
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-linear-to-tr from-saffron-600 to-saffron-500 flex items-center justify-center shadow-lg shadow-saffron-500/20 text-white shrink-0">
            <img
              src={flagIcon}
              className="w-5 brightness-0 invert"
              alt="Logo"
            />
          </div>
          <div>
            <h1 className="font-bold text-gray-900 leading-tight">
              {/* RSS Portal */}
              {t("sidebarHeading")}
            </h1>
            <p className="text-xs text-gray-400 font-medium tracking-wider uppercase">
              {/* Admin Console */}
              {t("sidebarSubHeading")}
            </p>
          </div>
          <button
            onClick={() => dispatch(toggleSidebar())}
            className="lg:hidden ml-auto text-gray-400"
          >
            <X size={20} />
          </button>
        </div>

        {/* Menu */}
        <nav className="flex-1 overflow-y-auto px-4 space-y-1 custom-scrollbar">
          <button
            onClick={() => navigate("/dashboard")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition-all ${
              isActive("/dashboard")
                ? "bg-saffron-50 text-saffron-700"
                : "text-gray-500 hover:bg-gray-50"
            }`}
          >
            {isActive("/dashboard") && (
              <div className="absolute left-0 w-1 h-8 bg-saffron-500 rounded-r-full" />
            )}
            <LayoutDashboard size={20} /> {t("overview")}
          </button>

          {/* Languages */}
          <div>
            <button
              onClick={() => setLangExpanded(!langExpanded)}
              className="w-full flex items-center justify-between px-4 py-3 rounded-lg font-medium text-gray-500 hover:bg-gray-50 transition-all"
            >
              <div className="flex items-center gap-3">
                <Globe size={20} /> Languages
              </div>
              {langExpanded ? (
                <ChevronDown size={16} />
              ) : (
                <ChevronRight size={16} />
              )}
            </button>

            {langExpanded && (
              <div className="pl-12 space-y-1 border-l-2 border-gray-100 ml-6 my-1">
                {[
                  { code: "en", name: "English" },
                  { code: "hi", name: "Hindi" },
                ].map((lang) => (
                  <button
                    key={lang.code}
                    // onClick={() => dispatch(setLanguage(lang.code))}
                    onClick={() => {
                      console.log(lang);
                      setSelectedLangauge(lang.code);
                      i18n.changeLanguage(lang.code);
                    }}
                    className={`block text-sm py-1 w-full text-left ${
                      selectedLangauge === lang.code
                        ? "text-saffron-600 font-bold"
                        : "text-gray-500 hover:text-saffron-600"
                    }`}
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
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                Categories
              </span>
              <button
                onClick={() => navigate("/add-category")}
                className="text-saffron-500 hover:text-saffron-700"
              >
                <PlusCircle size={16} />
              </button>
            </div>

            {/* We map categories here, but each item handles its own logic now */}
            {categories && categories.length > 0 ? (
              categories.map((cat) => (
                <SidebarCategoryItem key={cat.id} category={cat} />
              ))
            ) : (
              <div className="px-4 text-xs text-gray-400 italic">
                No categories found
              </div>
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
