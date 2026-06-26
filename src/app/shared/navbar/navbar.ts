import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  constructor(private router: Router) {}

  scrollTo(sectionId: string) {
    // لو إحنا أصلاً في الصفحة الرئيسية، اعمل Scroll مباشرة
    if (this.router.url === '/') {
      this.scrollToElement(sectionId);
    } else {
      // لو في صفحة تانية، رجع للرئيسية الأول، وبعدين اعمل Scroll
      this.router.navigate(['/']).then(() => {
        setTimeout(() => this.scrollToElement(sectionId), 100);
      });
    }
  }

  private scrollToElement(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
