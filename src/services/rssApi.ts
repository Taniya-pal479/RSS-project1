import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { 
  Category, 
  SubCategory, // Import SubCategory
  Language, 
  CreateCategoryPayload, 
  CreateSubCategoryPayload, 
  PaginatedResponse 
} from '../types';

export const rssApi = createApi({
  reducerPath: 'rssApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3000' }),
  tagTypes: ['Category', 'Language', 'SubCategory'], // Added SubCategory tag
  endpoints: (builder) => ({
    
    // --- Languages ---
    getLanguages: builder.query<Language[], void>({
      query: () => '/languages',
      providesTags: ['Language'],
    }),

    // --- Categories ---
    getCategories: builder.query<PaginatedResponse<Category>, string>({
      query: (langCode) => `/categories?lang=${langCode}`,
      providesTags: ['Category'],
    }),

    // --- SubCategories (NEW) ---
    // URL: /subcategories?categoryId=3
    getSubCategories: builder.query<SubCategory[], number | string>({
      query: (categoryId) => `/subcategories?categoryId=${categoryId}`,
      // Tagging it so if we add a subcategory, this list auto-refreshes
      providesTags: (result, error, arg) => [{ type: 'SubCategory', id: arg }],
    }),

    // --- Mutations ---

    addCategory: builder.mutation<void, CreateCategoryPayload>({
      query: (body) => ({
        url: '/categories',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Category'],
    }),

    addSubCategory: builder.mutation<void, CreateSubCategoryPayload>({
      query: (body) => ({
        url: '/subcategories',
        method: 'POST',
        body,
      }),
      // Invalidate both Category list and the specific SubCategory list we just added to
      invalidatesTags: (result, error, arg) => [
        'Category', 
        { type: 'SubCategory', id: arg.categoryId }
      ],
    }),
  }),
});

export const { 
  useGetLanguagesQuery, 
  useGetCategoriesQuery, 
  useGetSubCategoriesQuery, // <-- New Hook Exported
  useAddCategoryMutation, 
  useAddSubCategoryMutation 
} = rssApi;