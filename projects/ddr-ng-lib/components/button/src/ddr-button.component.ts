import {
  Component,
  inject,
  ViewEncapsulation,
  input,
  output,
  computed,
  InputSignal,
} from '@angular/core';

import { DdrConstantsService } from 'ddr-ng/constants';
import { DdrTooltipDirective } from 'ddr-ng/directives/tooltip';
import {
  DdrTypeButton,
  DdrModeButton,
  DdrSize,
  DdrOrientation,
  DdrIconPositionButton,
  DdrOrientationTooltip,
  DdrAriaCurrent
} from 'ddr-ng/types';


@Component({
  selector: 'ddr-button',
  templateUrl: './ddr-button.component.html',
  styleUrl: './ddr-button.component.scss',
  encapsulation: ViewEncapsulation.None,
  imports: [
    DdrTooltipDirective
  ],
})
export class DdrButtonComponent {
  public readonly constants: DdrConstantsService = inject(DdrConstantsService);

  readonly icon: InputSignal<string | undefined> = input<string | undefined>();
  readonly img: InputSignal<string | undefined> = input<string | undefined>();
  readonly text: InputSignal<string | undefined> = input<string | undefined>();
  readonly block: InputSignal<boolean> = input<boolean>(false);
  readonly disabled: InputSignal<boolean> = input<boolean>(false);
  readonly type: InputSignal<DdrTypeButton> = input<DdrTypeButton>(this.constants.TYPE_BUTTON.BUTTON,);
  readonly mode: InputSignal<DdrModeButton> = input<DdrModeButton>(this.constants.MODES_BUTTON.DEFAULT);
  readonly size: InputSignal<DdrSize> = input<DdrSize>(this.constants.SIZE.SMALL);
  readonly position: InputSignal<DdrOrientation | undefined> = input<DdrOrientation | undefined>(this.constants.ORIENTATION.BOTTOM_RIGHT);
  readonly border: InputSignal<boolean> = input<boolean>(true);
  readonly floatButton: InputSignal<boolean> = input<boolean>(false);
  readonly iconPosition = input<DdrIconPositionButton>('left');
  readonly tooltipText = input<string>();
  readonly tooltipOrientation = input<DdrOrientationTooltip>(this.constants.ORIENTATION.TOP);
  readonly transparent: InputSignal<boolean> = input<boolean>(false);
  /** Bordes completamente redondeados (forma de píldora) */
  readonly round: InputSignal<boolean> = input<boolean>(false);
  /** aria-label del botón. Si hay texto, sustituye al texto como nombre accesible */
  readonly ariaLabel: InputSignal<string | undefined> = input<string | undefined>(undefined)
  /** aria-pressed del botón, para botones que se quedan marcados (p. ej. una opción seleccionada). Sin valor no se añade */
  readonly ariaPressed: InputSignal<boolean | undefined> = input<boolean | undefined>(undefined);
  /** aria-current del botón, para marcar el elemento actual de un conjunto (p. ej. 'date' para el día o mes actual). Sin valor no se añade */
  readonly ariaCurrent: InputSignal<DdrAriaCurrent | undefined> = input<DdrAriaCurrent | undefined>(undefined);

  readonly action = output<MouseEvent>();

  /** Posición efectiva del botón flotante: bottom-right si position llega sin valor */
  readonly positionButton = computed<DdrOrientation>(() => this.position() ?? this.constants.ORIENTATION.BOTTOM_RIGHT);

  clickButton($event: any) {
    if (!this.disabled()) {
      this.action.emit($event);
    }
  }
}
