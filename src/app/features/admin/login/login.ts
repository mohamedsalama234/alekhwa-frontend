import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http'; // ضيف الاستيراد ده فوق
import { AuthService } from '../../../core/Services/auth';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-login',
  imports: [CommonModule , FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit{


  email = '';
  password = '';
  errorMessage = '';
  isLoading = false;

  constructor(
    private authService: AuthService,
    private router: Router,
      private titleService: Title
  ) {
    this.titleService.setTitle('تسجيل الدخول | شركة الإخوة');
  }

  ngOnInit(): void {
    // لو الأدمن مسجل دخول بالفعل، وجّهه للداشبورد فوراً
    if (this.authService.isLoggedIn() && this.authService.isAdmin()) {
      this.router.navigate(['/admin/dashboard']);
    }
  }

  onSubmit() {
    this.errorMessage = '';
    this.isLoading = true;

    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: () => {
        this.isLoading = false;
        this.router.navigate(['/admin/dashboard']);
      },
      error: (err: HttpErrorResponse) => {
        this.isLoading = false;

        if (err.status === 401) {
          this.errorMessage = 'البريد الإلكتروني أو كلمة المرور غير صحيحة';
        } else {
          this.errorMessage = 'حدث خطأ، حاول مرة أخرى';
        }
      }
    });
  }
}
