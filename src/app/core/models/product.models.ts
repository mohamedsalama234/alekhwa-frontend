export interface Category {
  id: number;
  name: string;
  description?: string;
  productsCount: number;
}

export interface CategoryRequest {
  name: string;
  description?: string;
}

export interface Product {
  id: number;
  name: string;
  description?: string;
  imageUrl?: string;
  price?: number;
  isAvailable: boolean;
  createdAt: string;
  categoryId: number;
  categoryName: string;
}

export interface ProductRequest {
  name: string;
  description?: string;
  imageUrl?: string;
  price?: number;
  isAvailable: boolean;
  categoryId: number;
}
