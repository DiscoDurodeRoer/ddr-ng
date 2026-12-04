import {
  Component,
  ModelSignal,
  OnInit,
  ViewEncapsulation,
  effect,
  inject,
  input,
  model,
  output,
  untracked,
} from '@angular/core';
import { DdrButtonComponent } from 'ddr-ng/components/button';
import { FormValueControl } from '@angular/forms/signals';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { DdrConstantsService } from 'ddr-ng/constants';
import { DdrSize } from 'ddr-ng/types';
import { DdrButtonSelectable } from 'ddr-ng/models';

@Component({
  selector: 'ddr-button-multiple',
  templateUrl: './ddr-button-multiple.component.html',
  styleUrl: './ddr-button-multiple.component.scss',
  encapsulation: ViewEncapsulation.None,
  imports: [DdrButtonComponent, DdrTranslatePipe],
})
export class DdrButtonMultipleComponent implements OnInit, FormValueControl<string> {
  
  private constants: DdrConstantsService = inject(DdrConstantsService);

  readonly buttons = input<DdrButtonSelectable[]>([]);
  readonly showSelectedButton = input<boolean>(false);
  readonly size = input<DdrSize>(this.constants.SIZE.MEDIUM);
  readonly transparent = input<boolean>(false);

  readonly action = output<DdrButtonSelectable>();

  public value: ModelSignal<string> = model<string>('');

  constructor() {
    // Si los botones (o showSelectedButton) llegan después del init, se autoselecciona el primero.
    // value se lee sin rastrear: solo se selecciona si sigue vacío, sin pisar un valor ya elegido.
    effect(() => {
      this.buttons();
      this.showSelectedButton();
      untracked(() => this.selectFirstButton());
    });
  }

  ngOnInit(): void {
    this.selectFirstButton();
  }

  clickButton(button: DdrButtonSelectable) {
    this.value.set(button.value);
    this.action.emit(button);
  }

  private selectFirstButton(): void {
    if (
      this.showSelectedButton() &&
      this.buttons().length > 0 &&
      this.value() == ''
    ) {
      this.value.set(this.buttons()[0].value);
    }
  }
}
