import { Directive, HostListener, HostBinding, Input } from '@angular/core';

@Directive({
  selector: 'img[appImageZoom]',
  standalone: true
})
export class ImageZoomDirective {
  @Input() zoomScale: number = 1.3;
  @HostBinding('style.transform') transform = 'scale(1)';
  @HostBinding('style.transition') transition = 'transform 0.3s ease';
  @HostBinding('style.cursor') cursor = 'zoom-in';

  @HostListener('mouseenter') onMouseEnter() {
    this.transform = `scale(${this.zoomScale})`;
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.transform = 'scale(1)';
  }
}