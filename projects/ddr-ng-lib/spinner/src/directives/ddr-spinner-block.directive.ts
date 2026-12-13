import { Directive, ViewContainerRef, ComponentRef, inject, Renderer2, ElementRef, input, InputSignal, effect, DOCUMENT } from '@angular/core';
import { DdrConstantsService } from 'ddr-ng/constants';
import { DdrSize } from 'ddr-ng/types';
import { DdrSpinnerComponent } from '../ddr-spinner.component';

@Directive({
  selector: '[ddrSpinnerBlock]'
})
export class DdrSpinnerBlockDirective {

  private viewContainerRef: ViewContainerRef = inject(ViewContainerRef);
  private renderer: Renderer2 = inject(Renderer2);
  private el: ElementRef = inject(ElementRef);
  private document: Document = inject(DOCUMENT);
  private constants: DdrConstantsService = inject(DdrConstantsService);

  readonly spinnerShow: InputSignal<boolean> = input(false);
  readonly spinnerPathImg: InputSignal<string> = input<string>('');
  readonly spinnerLabel: InputSignal<string> = input<string>('spinner.loading');
  readonly spinnerSize: InputSignal<DdrSize> = input<DdrSize>(this.constants.SIZE.LARGE);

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
      this.prepareHost();
      this.renderer.appendChild(this.el.nativeElement, this.spinnerRef.location.nativeElement);
    }
    // Se actualiza siempre para reflejar cambios de los inputs con el spinner visible
    this.spinnerRef.instance.pathImg.set(this.spinnerPathImg());
    this.spinnerRef.instance.label.set(this.spinnerLabel());
    this.spinnerRef.instance.size.set(this.spinnerSize());
  }

  private removeSpinner(): void {
    if (this.spinnerRef) {
      this.spinnerRef.instance.show.set(false);
      this.spinnerRef.destroy();
      this.spinnerRef = undefined;
      this.renderer.removeClass(this.el.nativeElement, 'ddr-spinner-block');
      this.renderer.removeClass(this.el.nativeElement, 'ddr-spinner-block--relative');
    }
  }

  /** El overlay incrustado es absoluto: el elemento necesita altura y estar posicionado */
  private prepareHost(): void {
    const host: HTMLElement = this.el.nativeElement;
    this.renderer.addClass(host, 'ddr-spinner-block');
    const position = this.document.defaultView?.getComputedStyle(host).position;
    if (!position || position === 'static') {
      this.renderer.addClass(host, 'ddr-spinner-block--relative');
    }
  }
}
