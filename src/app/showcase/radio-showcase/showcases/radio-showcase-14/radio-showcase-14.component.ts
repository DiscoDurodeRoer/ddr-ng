import { Component, Signal, signal } from '@angular/core';
import { DdrRadioComponent } from 'ddr-ng/components/radio';
import { DdrSelectItem } from 'ddr-ng/models';

@Component({
  selector: 'radio-showcase-14',
  templateUrl: './radio-showcase-14.component.html',
  imports: [
    DdrRadioComponent
  ]
})
export class RadioShowcase14Component {

  // Cada radio necesita su propia lista: el componente marca la opción seleccionada en ella
  public optionsSmall: Signal<DdrSelectItem<string>[]> = signal<DdrSelectItem<string>[]>(this.createOptions());
  public optionsMedium: Signal<DdrSelectItem<string>[]> = signal<DdrSelectItem<string>[]>(this.createOptions());
  public optionsLarge: Signal<DdrSelectItem<string>[]> = signal<DdrSelectItem<string>[]>(this.createOptions());

  private createOptions(): DdrSelectItem<string>[] {
    return [
      { label: 'Java', value: 'java' },
      { label: 'Angular', value: 'angular' },
      { label: 'NestJS', value: 'nestjs' },
    ];
  }

}
