import { ChangeDetectorRef, Component, inject, ViewEncapsulation } from '@angular/core';

import { DdrToast } from './bean/ddr-toast';
import { DdrOrientationToast } from 'ddr-ng/types';
import { DdrConstantsService } from 'ddr-ng/constants';

@Component({
  selector: 'ddr-toast',
  templateUrl: './ddr-toast.component.html',
  styleUrl: './ddr-toast.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class DdrToastComponent {

  public readonly constants: DdrConstantsService = inject(DdrConstantsService);
  public readonly changeDetectorRef: ChangeDetectorRef = inject(ChangeDetectorRef);

  public toasts: DdrToast[] = [];
  public orientation!: DdrOrientationToast;

  closeToast(index: number) {
    const toast: DdrToast | undefined = this.toasts[index];
    if (!toast) {
      return;
    }
    toast.rendered = false;
    // Se quita del array al momento: animate.leave mantiene el elemento en el DOM hasta que acaba su animación de salida
    this.toasts.splice(index, 1);
    this.changeDetectorRef.detectChanges();
  }

}