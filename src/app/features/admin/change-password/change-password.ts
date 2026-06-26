import { Component } from '@angular/core';
import { AuthService } from '../../../core/Services/auth';
import { HttpErrorResponse } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-change-password',
  imports: [CommonModule, FormsModule],
  templateUrl: './change-password.html',
  styleUrl: './change-password.css',
})
export class ChangePassword {

  currentPassword = '';
  newPassword = '';
  confirmPassword = '';

  isLoading = false;
  successMessage = '';
  errorMessage = '';

  // إظهار/إخفاء كلمات المرور
  showCurrent = false;
  showNew = false;
  showConfirm = false;

  constructor(private authService: AuthService) {}

  get passwordsMatch(): boolean {
    return this.newPassword === this.confirmPassword;
  }

  get isFormValid(): boolean {
    return (
      this.currentPassword.length > 0 &&
      this.newPassword.length >= 6 &&
      this.passwordsMatch
    );
  }

  onSubmit() {
    if (!this.isFormValid) return;

    this.isLoading = true;
    this.successMessage = '';
    this.errorMessage = '';

    this.authService.changePassword(this.currentPassword, this.newPassword)
      .subscribe({
        next: () => {
          this.isLoading = false;
          this.successMessage = 'تم تغيير كلمة المرور بنجاح';
          // مسح الحقول بعد النجاح
          this.currentPassword = '';
          this.newPassword = '';
          this.confirmPassword = '';
        },
        error: (err: HttpErrorResponse) => {
          this.isLoading = false;
          this.errorMessage = err.error?.message || 'حدث خطأ، حاول مرة أخرى';
        }
      });
  }
}
