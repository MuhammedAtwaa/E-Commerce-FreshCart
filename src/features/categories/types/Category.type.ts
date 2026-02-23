export interface Category {
  _id: string;
  name: string;
  slug: string;
  image: string;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
}

// Metadata type
export interface CategoriesMetadata {
  currentPage: number;
  numberOfPages: number;
  limit: number;
}

// Full API response type
export interface CategoriesResponse {
  results: number;
  metadata: CategoriesMetadata;
  data: Category[];
}
