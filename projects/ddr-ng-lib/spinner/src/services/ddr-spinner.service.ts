import { ApplicationRef, ComponentRef, createComponent, DOCUMENT, EnvironmentInjector, inject, Service, signal, WritableSignal } from '@angular/core';
import { DdrConstantsService } from 'ddr-ng/constants';
import { DdrSize } from 'ddr-ng/types';
import { DdrSpinnerComponent } from '../ddr-spinner.component';

@Service()
export class DdrSpinnerService {

  private readonly appRef = inject(ApplicationRef);
  private readonly environmentInjector = inject(EnvironmentInjector);
  private readonly document = inject(DOCUMENT);
  private readonly constants = inject(DdrConstantsService);

  private spinnerRef?: ComponentRef<DdrSpinnerComponent>;
  private spinnerPathImg: WritableSignal<string> = signal<string>('');
  private spinnerLabel: WritableSignal<string> = signal<string>('spinner.loading');
  private spinnerSize: WritableSignal<DdrSize> = signal<DdrSize>(this.constants.SIZE.LARGE);

  hideSpinner() {
    if (this.spinnerRef) {
      this.appRef.detachView(this.spinnerRef.hostView);
      this.spinnerRef.destroy();
      this.spinnerRef = undefined;
    }
  }

  showSpinner() {
    if (!this.spinnerRef) {
      this.spinnerRef = createComponent(DdrSpinnerComponent, {
        environmentInjector: this.environmentInjector
      });
      this.spinnerRef.instance.pathImg.set(this.spinnerPathImg());
      this.spinnerRef.instance.label.set(this.spinnerLabel());
      this.spinnerRef.instance.size.set(this.spinnerSize());
      this.appRef.attachView(this.spinnerRef.hostView);
      this.document.body.appendChild(this.spinnerRef.location.nativeElement);
    }
  }

  changeSpinnerPath(path: string) {
    this.spinnerPathImg.set(path)
  }

  /** Texto (o clave de traducción) que anuncia el lector de pantalla; por defecto 'spinner.loading' */
  changeSpinnerLabel(label: string) {
    this.spinnerLabel.set(label);
    this.spinnerRef?.instance.label.set(label);
  }

  /** Tamaño del spinner por defecto; por defecto 'large' */
  changeSpinnerSize(size: DdrSize) {
    this.spinnerSize.set(size);
    this.spinnerRef?.instance.size.set(size);
  }

}
