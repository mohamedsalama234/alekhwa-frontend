import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from '../../../shared/navbar/navbar';
import { Footer } from '../../../shared/footer/footer';


@Component({
  selector: 'app-public-layout',
  imports: [Navbar , Footer , RouterOutlet],
  templateUrl: './public-layout.html',
  styleUrl: './public-layout.css',
})
export class PublicLayout implements OnInit, OnDestroy {
  ngOnInit(): void {
    document.body.classList.add('public-bg');
  }

  ngOnDestroy(): void {
    document.body.classList.remove('public-bg');
  }

}
