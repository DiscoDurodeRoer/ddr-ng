import { Directive, ViewContainerRef, ComponentRef, inject, Renderer2, ElementRef, input, InputSignal, effect } from '@angular/core';
import { DdrSpinnerComponent } from '../ddr-spinner.component';

@Directive({
  selector: '[ddrSpinnerBlock]'
})
export class DdrSpinnerBlockDirective {

  private viewContainerRef: ViewContainerRef = inject(ViewContainerRef);
  private renderer: Renderer2 = inject(Renderer2);
  private el: ElementRef = inject(ElementRef);

  readonly spinnerShow: InputSignal<boolean> = input(false);
  readonly spinnerPathImg: InputSignal<string> = input<string>('');

  private spinnerRef?: ComponentRef<DdrSpinnerComponent>;

  constructor() {
    effect(() => {
      if (this.spinnerShow()) {
        this.createSpinner();
      } else {
        this.removeSpinner();
      }
    })
  }

  private createSpinner(): void {
    if (!this.spinnerRef) {
      this.spinnerRef = this.viewContainerRef.createComponent(DdrSpinnerComponent);
      this.spinnerRef.instance.embedded.set(true);
      this.renderer.appendChild(this.el.nativeElement, this.spinnerRef.location.nativeElement);
    }
    // Se actualiza siempre para reflejar cambios de spinnerPathImg con el spinner visible
    this.spinnerRef.instance.pathImg.set(this.spinnerPathImg());
  }

  private removeSpinner(): void {
    if (this.spinnerRef) {
      this.spinnerRef.instance.show.set(false);
      this.spinnerRef.destroy();
      this.spinnerRef = undefined;
    }
  }
}
