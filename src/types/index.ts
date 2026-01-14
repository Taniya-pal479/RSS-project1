// --- Data Models (DB Entities) ---

export interface Language {
  _id?: string;
  name: string;
  code: string;
  isActive: boolean;
}

export interface Translation {
  languageCode: string;
  name: string;
  description?: string;
}

export interface SubCategory {
  // Keeping 'number | string' for responses is safe
  id: number | string;
  slug: string;
  name?: string | null; // Handle nulls from backend
  translations?: Translation[];
}

export interface Category {
  id: number | string;
  slug: string;
  name?: string | null;
  subCategories?: SubCategory[];
  translations?: Translation[];
}

// --- API Responses ---

// Add this for the new API structure
export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  limit: number;
  total: number;
}

// --- Request Payloads (Input Data) ---

export interface CreateCategoryPayload {
  slug: string;
  translations: Translation[];
}

export interface CreateSubCategoryPayload {
  // STRICTLY NUMBER: To prevent sending strings to backend
  categoryId: number; 
  slug: string;
  translations: Translation[];
}