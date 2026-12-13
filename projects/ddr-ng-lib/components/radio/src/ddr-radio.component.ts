import { Component, ViewEncapsulation, inject, input, output, InputSignal, OutputEmitterRef, ModelSignal, model, effect } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { DdrSelectItem } from 'ddr-ng/models';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { DdrConstantsService } from 'ddr-ng/constants';
import { DdrSize } from 'ddr-ng/types';

@Component({
  selector: 'ddr-radio',
  templateUrl: './ddr-radio.component.html',
  styleUrl: './ddr-radio.component.scss',
  encapsulation: ViewEncapsulation.None,
  imports: [
    DdrTranslatePipe
  ]
})
export class DdrRadioComponent<T> implements FormValueControl<T | null> {

  public readonly constants: DdrConstantsService = inject(DdrConstantsService);

  readonly options: InputSignal<DdrSelectItem<T>[]> = input.required<DdrSelectItem<T>[]>();
  readonly label: InputSignal<string> = input<string>('');
  readonly inline: InputSignal<boolean> = input<boolean>(false);
  readonly disabled: InputSignal<boolean> = input<boolean>(false);
  readonly size: InputSignal<DdrSize> = input<DdrSize>(this.constants.SIZE.MEDIUM);
  readonly compareFn: InputSignal<Function> = input<Function>((a: T, b: T) => a === b);

  readonly value: ModelSignal<T | null> = model<T | null>(null);

  readonly clickRadio: OutputEmitterRef<T> = output<T>();

  constructor() {
    effect(() => this.selectValue(this.value()))
  }

  private selectValue(value: T | null) {
    const hasValue = value !== null && value !== undefined;
    this.options().forEach(option => option.selected = hasValue && this.compareFn()(value, option.value));
  }

  onclickRadio($event?: DdrSelectItem<T>) {
    if ($event && !this.isDisabled($event) && !this.isSelected($event)) {
      this.options().forEach(option => option.selected = option === $event);
      this.value.set($event.value);
      this.clickRadio.emit(this.value()!);
    }
  }

  isDisabled(option: DdrSelectItem<T>): boolean {
    return this.disabled() || !!option.disabled;
  }

  private isSelected(option: DdrSelectItem<T>): boolean {
    const value = this.value();
    return value !== null && value !== undefined && this.compareFn()(value, option.value);
  }

}
