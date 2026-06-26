import { Component, OnInit } from '@angular/core';
import { Category, CategoryRequest } from '../../../core/models/product.models';
import { ProductService } from '../../../core/Services/product.service';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-categories-management',
  imports: [CommonModule, FormsModule],
  templateUrl: './categories-management.html',
  styleUrl: './categories-management.css',
})
export class CategoriesManagement implements OnInit {

  categories: Category[] = [];
  isLoading = false;
  isSaving = false;

  successMessage = '';
  errorMessage = '';
  formError = '';

  // ===== حالة الفورم =====
  showForm = false;
  isEditMode = false;
  editingId: number | null = null;
  formData: CategoryRequest = { name: '', description: '' };

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadCategories();
  }
  loadCategories() {
    this.isLoading = true;
    this.productService.getCategories().subscribe({
      next: (data) => {
        this.categories = data;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'حدث خطأ في تحميل الفئات';
        this.isLoading = false;
      }
    });
  }

  // ===== فتح فورم الإضافة =====
  openAddForm() {
    this.isEditMode = false;
    this.editingId = null;
    this.formData = { name: '', description: '' };
    this.formError = '';
    this.showForm = true;
  }

  // ===== فتح فورم التعديل (بنفس الفورم، بس بنعبّيه ببيانات الفئة المختارة) =====
  openEditForm(category: Category) {
    this.isEditMode = true;
    this.editingId = category.id;
    this.formData = { name: category.name, description: category.description };
    this.formError = '';
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
  }

  // ===== حفظ (إضافة أو تعديل حسب الحالة) =====
  onSubmit() {
    this.isSaving = true;
    this.formError = '';

    const request = this.isEditMode
      ? this.productService.updateCategory(this.editingId!, this.formData)
      : this.productService.createCategory(this.formData);

    request.subscribe({
      next: () => {
        this.isSaving = false;
        this.showForm = false;
        this.showSuccess(this.isEditMode ? 'تم تعديل الفئة بنجاح' : 'تم إضافة الفئة بنجاح');
        this.loadCategories();
      },
      error: (err: HttpErrorResponse) => {
        this.isSaving = false;
        this.formError = err.error?.message || 'حدث خطأ، حاول مرة أخرى';
      }
    });
  }
  // ===== الحذف =====
  confirmDelete(category: Category) {
    const confirmed = confirm(`متأكد إنك عايز تحذف فئة "${category.name}"؟`);
    if (!confirmed) return;

    this.productService.deleteCategory(category.id).subscribe({
      next: () => {
        this.showSuccess('تم حذف الفئة بنجاح');
        this.loadCategories();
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
