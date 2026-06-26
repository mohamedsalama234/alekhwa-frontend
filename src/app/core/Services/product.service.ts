import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Category, CategoryRequest, Product, ProductRequest } from '../models/product.models';
import { API_URL } from './api.config';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiUrl = API_URL ; // غيّر الـ Port ليطابق الباك إند بتاعك

  constructor(private http: HttpClient) {}

  // ===== Categories =====

  getCategories() {
    return this.http.get<Category[]>(`${this.apiUrl}/categories`);
  }

  createCategory(data: CategoryRequest) {
    return this.http.post<Category>(`${this.apiUrl}/categories`, data);
  }

  updateCategory(id: number, data: CategoryRequest) {
    return this.http.put<Category>(`${this.apiUrl}/categories/${id}`, data);
  }

  deleteCategory(id: number) {
    return this.http.delete(`${this.apiUrl}/categories/${id}`);
  }

  // ===== Products =====

  getProducts(categoryId?: number, isAvailable?: boolean) {
    let params = new HttpParams();
  if (categoryId !== undefined) params = params.set('categoryId', categoryId);
  if (isAvailable !== undefined) params = params.set('isAvailable', isAvailable);
    return this.http.get<Product[]>(`${this.apiUrl}/products`, { params });
  }

  createProduct(data: ProductRequest) {
    return this.http.post<Product>(`${this.apiUrl}/products`, data);
  }

  updateProduct(id: number, data: ProductRequest) {
    return this.http.put<Product>(`${this.apiUrl}/products/${id}`, data);
  }

  toggleAvailability(id: number) {
    return this.http.patch(`${this.apiUrl}/products/${id}/toggle-availability`, {});
  }

  deleteProduct(id: number) {
    return this.http.delete(`${this.apiUrl}/products/${id}`);
  }
}
