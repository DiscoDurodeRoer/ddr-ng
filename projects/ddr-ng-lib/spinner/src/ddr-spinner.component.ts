import {
  Component,
  ViewEncapsulation,
  WritableSignal,
  inject,
  signal,
} from '@angular/core';
import { DdrConstantsService } from 'ddr-ng/constants';
import { DdrSize } from 'ddr-ng/types';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'ddr-spinner',
  imports: [DdrTranslatePipe],
  templateUrl: './ddr-spinner.component.html',
  styleUrl: './ddr-spinner.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class DdrSpinnerComponent {
  private readonly constants: DdrConstantsService = inject(DdrConstantsService);

  public pathImg: WritableSignal<string> = signal<string>('');
  public show: WritableSignal<boolean> = signal<boolean>(false);
  public embedded: WritableSignal<boolean> = signal<boolean>(false);
  /** Texto (o clave de traducción) que anuncia el lector de pantalla y alt de la imagen */
  public label: WritableSignal<string> = signal<string>('spinner.loading');
  /** Tamaño del spinner por defecto */
  public size: WritableSignal<DdrSize> = signal<DdrSize>(this.constants.SIZE.LARGE);
}
