import React from 'react';
import { FileText, Image as ImageIcon, BarChart3, FolderOpen, ArrowRight } from 'lucide-react';
import { useAppSelector } from '../../hook/store'; // Hook import करें
import { uiTranslations } from '../../utils/translations'; // Translation import करें

const Dashboard = () => {
  // 1. Get Current Language from Global State
  const { currentLanguage } = useAppSelector((state) => state.ui);
  
  
  // 2. Select Dictionary (Fallback to English if missing)
  const t = uiTranslations[currentLanguage] || uiTranslations['en'];

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header Text (Dynamic) */}
      <div>
         <h2 className="text-3xl font-bold text-rose-800 tracking-tight">{t.overview}</h2>
         <p className="text-gray-500 mt-1">{t.welcome}</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard 
            label={t.totalDocs} 
            value="128" 
            icon={<FileText size={24} />} 
            trend="12%" 
            subText={t.sinceLastMonth}
            color="text-saffron-600" 
        />
        <StatsCard 
            label={t.totalMedia} 
            value="56" 
            icon={<ImageIcon size={24} />} 
            trend="4%" 
            subText={t.sinceLastMonth}
            color="text-saffron-600" 
        />
        <StatsCard 
            label={t.activeReports} 
            value="23" 
            icon={<BarChart3 size={24} />} 
            trend="0%" 
            trendColor="text-gray-400 bg-gray-50"
            subText={t.noChange}
            color="text-saffron-600" 
        />
      </div>

      {/* Recent Files Empty State */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-8 min-h-[400px]">
        <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-gray-900 text-lg">{t.recentFiles}</h3>
            <button className="text-sm text-saffron-600 hover:underline">{t.viewAll}</button>
        </div>

        <div className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-gray-100 rounded-xl bg-gray-50/30">
            <div className="p-4 bg-white rounded-full shadow-sm mb-4">
                <FolderOpen size={32} className="text-gray-300" />
            </div>
            <h4 className="text-gray-900 font-semibold mb-1">{t.noFilesTitle}</h4>
            <p className="text-gray-500 text-sm max-w-sm text-center mb-4">{t.noFilesDesc}</p>
            
            <button className="flex items-center gap-2 text-saffron-600 font-semibold text-sm hover:text-saffron-700">
                {t.browse} <ArrowRight size={16} />
            </button>
        </div>
      </div>
    </div>
  );
};

// Reusable Card Component
const StatsCard = ({ label, value, icon, trend, subText, color, trendColor }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-card hover:-translate-y-1 transition-all duration-300">
    <div className="flex justify-between items-start">
        <div>
            <p className="text-sm font-medium text-gray-500 mb-1">{label}</p>
            <h2 className="text-4xl font-bold text-gray-900">{value}</h2>
        </div>
        <div className={`p-3 bg-saffron-50 rounded-xl ${color}`}>{icon}</div>
    </div>
    <div className="mt-4 flex items-center text-sm gap-2">
        <span className={`px-2 py-0.5 rounded-full font-medium ${trendColor || 'bg-green-50 text-green-700'}`}>
            {trend === "0%" ? "" : "↑"} {trend}
        </span>
        <span className="text-gray-400">{subText}</span>
    </div>
  </div>
);

export default Dashboard;