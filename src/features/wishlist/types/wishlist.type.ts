// Subcategory type
export interface Subcategory {
  _id: string;
  name: string;
  slug: string;
  category: string;
}

// Category type
export interface Category {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

// Brand type
export interface Brand {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

// Wishlist product type
export interface WishlistProduct {
  _id: string;
  id: string;
  title: string;
  slug: string;
  description: string;
  quantity: number;
  sold: number;
  price: number;
  imageCover: string;
  images: string[];
  category: Category;
  subcategory: Subcategory[];
  brand: Brand;
  ratingsAverage: number;
  ratingsQuantity: number;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

// Wishlist response type
export interface WishlistResponse {
  status: string;
  count: number;
  data: WishlistProduct[];
}
