import { Directive, ElementRef, HostListener, Input } from '@angular/core';

/**
 * Directiva para resaltar elementos al pasar el mouse
 * Ejemplo de directiva de atributo con HostListener
 */
@Directive({
  selector: '[appHighlight]'
})
export class HighlightDirective {
  
  @Input() appHighlight = '#ffeb3b';
  @Input() defaultColor = 'transparent';

  constructor(private el: ElementRef) {}

  @HostListener('mouseenter') onMouseEnter() {
    this.highlight(this.appHighlight);
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.highlight(this.defaultColor);
  }

  private highlight(color: string) {
    this.el.nativeElement.style.backgroundColor = color;
  }
}
