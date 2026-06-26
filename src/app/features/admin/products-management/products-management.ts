import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Category, Product, ProductRequest } from '../../../core/models/product.models';
import { ProductService } from '../../../core/Services/product.service';
import { HttpErrorResponse } from '@angular/common/http';
import { UploadService } from '../../../core/Services/upload.service';

@Component({
  selector: 'app-products-management',
  imports: [CommonModule, FormsModule],
  templateUrl: './products-management.html',
  styleUrl: './products-management.css',
})
export class ProductsManagement implements OnInit {

  products: Product[] = [];
  categories: Category[] = [];

  isLoading = false;
  isSaving = false;
  isUploading = false; // ← متغير منفصل لرفع الصورة

  successMessage = '';
  errorMessage = '';
  formError = '';

  showForm = false;
  isEditMode = false;
  editingId: number | null = null;

  formData: ProductRequest = {
    name: '',
    description: '',
    imageUrl: '',
    price: undefined,
    isAvailable: true,
    categoryId: 0
  };

  constructor(
    private productService: ProductService,
    private uploadService: UploadService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
    this.loadCategories();
  }

  loadProducts() {
    this.isLoading = true;
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'حدث خطأ في تحميل المنتجات';
        this.isLoading = false;
      }
    });
  }

  loadCategories() {
    this.productService.getCategories().subscribe({
      next: (data) => this.categories = data,
      error: () => {}
    });
  }

  openAddForm() {
    this.isEditMode = false;
    this.editingId = null;
    this.formData = {
      name: '',
      description: '',
      imageUrl: '',
      price: undefined,
      isAvailable: true,
      categoryId: 0
    };
    this.formError = '';
    this.showForm = true;
  }

  openEditForm(product: Product) {
    this.isEditMode = true;
    this.editingId = product.id;
    this.formData = {
      name: product.name,
      description: product.description || '',
      imageUrl: product.imageUrl || '',
      price: product.price,
      isAvailable: product.isAvailable,
      categoryId: product.categoryId
    };
    this.formError = '';
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
  }

  // ===== رفع الصورة =====
  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    const file = input.files[0];

    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      this.formError = 'يُسمح فقط بصور jpg, png, webp';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      this.formError = 'حجم الصورة يجب أن يكون أقل من 5MB';
      return;
    }

    this.isUploading = true; // ← isUploading مش isLoading
    this.formError = '';

    this.uploadService.uploadImage(file).subscribe({
      next: (res) => {
        this.formData.imageUrl = res.imageUrl;
        this.isUploading = false;
      },
      error: (err: HttpErrorResponse) => {
        this.formError = err.error?.message || 'فشل رفع الصورة، حاول مرة أخرى';
        this.isUploading = false;
      }
    });
  }

  // ===== حذف الصورة المختارة =====
  removeImage() {
    this.formData.imageUrl = '';
  }

  onSubmit() {
    this.isSaving = true;
    this.formError = '';

    const dataToSend: ProductRequest = {
      ...this.formData,
      price: this.formData.price || undefined
    };

    const request = this.isEditMode
      ? this.productService.updateProduct(this.editingId!, dataToSend)
      : this.productService.createProduct(dataToSend);

    request.subscribe({
      next: () => {
        this.isSaving = false;
        this.showForm = false;
        this.showSuccess(this.isEditMode ? 'تم تعديل المنتج بنجاح' : 'تم إضافة المنتج بنجاح');
        this.loadProducts();
      },
      error: (err: HttpErrorResponse) => {
        this.isSaving = false;
        this.formError = err.error?.message || 'حدث خطأ، حاول مرة أخرى';
      }
    });
  }

  toggleAvailability(product: Product) {
    this.productService.toggleAvailability(product.id).subscribe({
      next: () => {
        this.showSuccess(product.isAvailable ? 'تم إخفاء المنتج' : 'تم إظهار المنتج');
        this.loadProducts();
      },
      error: () => {
        this.errorMessage = 'حدث خطأ';
        setTimeout(() => this.errorMessage = '', 3000);
      }
    });
  }

  confirmDelete(product: Product) {
    if (!confirm(`متأكد إنك عايز تحذف "${product.name}"؟`)) return;

    this.productService.deleteProduct(product.id).subscribe({
      next: () => {
        this.showSuccess('تم حذف المنتج بنجاح');
        this.loadProducts();
      },
      error: (err: HttpErrorResponse) => {
        this.errorMessage = err.error?.message || 'حدث خطأ أثناء الحذف';
        setTimeout(() => this.errorMessage = '', 4000);
      }
    });
  }

  private showSuccess(message: string) {
    this.successMessage = message;
    setTimeout(() => this.successMessage = '', 3000);
  }
}
