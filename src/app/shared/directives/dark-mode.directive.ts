import { Directive, HostBinding, Renderer2, OnInit, Inject, ElementRef } from '@angular/core';
import { DOCUMENT } from '@angular/common';

@Directive({
  selector: '[appDarkMode]',
  standalone: true
})
export class DarkModeDirective implements OnInit {
  private isDark = false;
  
  @HostBinding('class.dark-mode') get darkModeClass() {
    return this.isDark;
  }

  constructor(
    private renderer: Renderer2,
    @Inject(DOCUMENT) private document: Document,
    private el: ElementRef
  ) {}

  ngOnInit() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      this.isDark = true;
      this.applyTheme();
    }
  }

  toggleTheme() {
    this.isDark = !this.isDark;
    this.applyTheme();
    localStorage.setItem('theme', this.isDark ? 'dark' : 'light');
  }

  private applyTheme() {
    if (this.isDark) {
      this.renderer.addClass(this.document.body, 'dark-theme');
      this.renderer.addClass(this.el.nativeElement, 'dark-theme');
    } else {
      this.renderer.removeClass(this.document.body, 'dark-theme');
      this.renderer.removeClass(this.el.nativeElement, 'dark-theme');
    }
  }
}