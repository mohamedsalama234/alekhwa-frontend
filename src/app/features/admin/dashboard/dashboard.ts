import { Component } from '@angular/core';
import { ProductsManagement } from '../products-management/products-management';
import { CategoriesManagement } from '../categories-management/categories-management';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/Services/auth';
import { RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { ChangePassword } from '../change-password/change-password';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule,RouterLink, CategoriesManagement, ProductsManagement,ChangePassword],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {



  activeTab: 'categories' | 'products' | 'change-password' = 'categories';
  currentUser : ReturnType<AuthService['getCurrentUser']>;

constructor(private authService: AuthService,  private titleService: Title
) {
    this.titleService.setTitle('لوحة التحكم | شركة الإخوة');
    this.currentUser = this.authService.getCurrentUser();
  }

  logout() {
    this.authService.logout();
  }
}
