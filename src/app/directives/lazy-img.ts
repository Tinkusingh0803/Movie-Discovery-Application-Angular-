import {
  Directive,
  ElementRef,
  Input,
  OnInit,
  OnDestroy
} from '@angular/core';

@Directive({
  selector: '[appLazyImg]',
  standalone: true
})
export class LazyImg implements OnInit, OnDestroy {

  @Input() lazySrc!: string;   // ✅ REQUIRED

  private observer!: IntersectionObserver;

  constructor(private el: ElementRef<HTMLImageElement>) { }

  ngOnInit(): void {
    this.observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.el.nativeElement.src = this.lazySrc;
          this.observer.disconnect();
        }
      });
    });

    this.observer.observe(this.el.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
