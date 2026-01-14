import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAddCategoryMutation, useAddSubCategoryMutation } from '../../services/rssApi';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';

type Props = {
  mode: 'category' | 'subcategory';
};

const CategoryForm = ({ mode }: Props) => {
  const navigate = useNavigate();
  const { categoryId } = useParams(); 
  
  const [addCategory, { isLoading: isCatLoading }] = useAddCategoryMutation();
  const [addSubCategory, { isLoading: isSubLoading }] = useAddSubCategoryMutation();
  const isLoading = isCatLoading || isSubLoading;

  const [slug, setSlug] = useState('');
  
  // Translation State
  const [hindiName, setHindiName] = useState('');
  const [hindiDesc, setHindiDesc] = useState('');
  const [engName, setEngName] = useState('');
  const [engDesc, setEngDesc] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // 1. Prepare Base Payload
    const payload = {
        slug: slug.toLowerCase().replace(/\s+/g, '-'),
        translations: [
            { languageCode: 'hi', name: hindiName, description: hindiDesc },
            { languageCode: 'en', name: engName, description: engDesc },
        ]
    };

    try {
        if (mode === 'category') {
            // Logic for Main Category
            await addCategory(payload).unwrap();
        } else if (categoryId) {
            // Logic for SubCategory
            // FIX: Convert categoryId from String to Number
            await addSubCategory({ 
                ...payload, 
                categoryId: Number(categoryId) 
            }).unwrap();
        }
        
        // Redirect on success
        navigate('/dashboard');
    } catch (err) {
        console.error("Error saving:", err);
        alert("Failed to save. Check console for details.");
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-card border border-gray-100 p-8">
      {/* Header Section */}
      <div className="flex items-center gap-4 mb-8 pb-4 border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-50 rounded-full text-gray-500">
            <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-bold text-gray-800">
            {mode === 'category' ? 'Create New Category' : 'Create Sub-Category'}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Core Info */}
        <div className="space-y-4">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">System Identifier</h3>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Slug (Unique ID)</label>
                <input 
                    type="text" 
                    value={slug} 
                    onChange={e => setSlug(e.target.value)} 
                    placeholder="e.g. annual-events"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-saffron-200 focus:border-saffron-500 outline-none transition-all"
                    required
                />
            </div>
        </div>

        {/* Hindi Details Section */}
        <div className="p-6 bg-orange-50/50 rounded-xl border border-orange-100 space-y-4">
            <h3 className="text-xs font-bold text-saffron-600 uppercase tracking-widest">Hindi Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                    type="text" 
                    placeholder="Name (e.g. Karyakram)" 
                    value={hindiName} 
                    onChange={e => setHindiName(e.target.value)} 
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-saffron-500" 
                    required 
                />
                <input 
                    type="text" 
                    placeholder="Description (Optional)" 
                    value={hindiDesc} 
                    onChange={e => setHindiDesc(e.target.value)} 
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-saffron-500" 
                />
            </div>
        </div>

        {/* English Details Section */}
        <div className="p-6 bg-blue-50/50 rounded-xl border border-blue-100 space-y-4">
            <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest">English Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                    type="text" 
                    placeholder="Name (e.g. Events)" 
                    value={engName} 
                    onChange={e => setEngName(e.target.value)} 
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-500" 
                    required 
                />
                <input 
                    type="text" 
                    placeholder="Description (Optional)" 
                    value={engDesc} 
                    onChange={e => setEngDesc(e.target.value)} 
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-500" 
                />
            </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end pt-4">
            <button 
                type="submit" 
                disabled={isLoading}
                className="flex items-center gap-2 px-8 py-3 bg-saffron-500 hover:bg-saffron-600 text-white font-bold rounded-xl shadow-lg shadow-saffron-500/30 transition-all disabled:opacity-50"
            >
                {isLoading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                Save Record
            </button>
        </div>
      </form>
    </div>
  );
};

export default CategoryForm;