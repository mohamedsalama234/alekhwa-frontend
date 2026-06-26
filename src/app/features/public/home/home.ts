import { Component, AfterViewInit, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Category, Product } from '../../../core/models/product.models';
import { ProductService } from '../../../core/Services/product.service';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit, AfterViewInit {

  categories: Category[] = [];
  products: Product[] = [];
  isLoading = true;

  // الفئة المختارة للفلترة (null = كل المنتجات)
  selectedCategoryId: number | null = null;

  constructor(private productService: ProductService,
    private titleService: Title,
    private metaService: Meta
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  ngAfterViewInit(): void {
    const sections = document.querySelectorAll('.fade-in-section');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.15 }
    );
    sections.forEach(section => observer.observe(section));
  }

  private setSEO() {
    // عنوان التاب في المتصفح
    this.titleService.setTitle('شركة الإخوة | توريد الخضار والفواكه والمنتجات الغذائية');

    // وصف الصفحة (بيظهر في Google)
    this.metaService.updateTag({
      name: 'description',
      content: 'شركة الإخوة - الشريك الاستراتيجي لتوريد الخضار والفواكه الطازجة والمجمدات للفنادق والمطاعم والمحلات التجارية في مصر'
    });

    // Keywords
    this.metaService.updateTag({
      name: 'keywords',
      content: 'خضار، فواكه، توريد، مطاعم، فنادق، فراولة مجمدة، بطاطس، ثوم مقشر، HORECA، مصر'
    });

    // Open Graph (واتساب وفيسبوك)
    this.metaService.updateTag({
      property: 'og:title',
      content: 'شركة الإخوة | توريد الخضار والفواكه'
    });
    this.metaService.updateTag({
      property: 'og:description',
      content: 'من المزرعة إلى مطبخك.. جودة نلتزم بها، وطازج نضمنه'
    });
    this.metaService.updateTag({
      property: 'og:image',
      content: 'assets/images/hero-bg.jpg'
    });
    this.metaService.updateTag({
      property: 'og:type',
      content: 'website'
    });
  }

  loadData() {
    this.isLoading = true;

    // جيب الفئات
    this.productService.getCategories().subscribe({
      next: (data) => this.categories = data,
      error: () => {}
    });

    // جيب المنتجات المتاحة بس (isAvailable = true)
    this.productService.getProducts(undefined, true).subscribe({
      next: (data) => {
        this.products = data;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  // فلترة المنتجات حسب الفئة
  get filteredProducts(): Product[] {
    if (this.selectedCategoryId === null) {
      return this.products;
    }
    return this.products.filter(p => p.categoryId === this.selectedCategoryId);
  }

  selectCategory(categoryId: number | null) {
    this.selectedCategoryId = categoryId;
  }
}
