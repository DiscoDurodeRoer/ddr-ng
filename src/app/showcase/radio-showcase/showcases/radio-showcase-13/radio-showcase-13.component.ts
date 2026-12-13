import { Component, Signal, signal } from '@angular/core';
import { DdrRadioComponent } from 'ddr-ng/components/radio';
import { DdrSelectItem } from 'ddr-ng/models';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'radio-showcase-13',
  templateUrl: './radio-showcase-13.component.html',
  imports: [
    DdrRadioComponent,
    DdrTranslatePipe
  ]
})
export class RadioShowcase13Component {

  public options: Signal<DdrSelectItem<string>[]> = signal<DdrSelectItem<string>[]>([
    {
      label: 'Java',
      value: 'java',
    },
    {
      label: 'Angular',
      value: 'angular',
      disabled: true,
    },
    {
      label: 'NestJS',
      value: 'nestjs',
    },
  ]);

  public optionsDisabled: Signal<DdrSelectItem<string>[]> = signal<DdrSelectItem<string>[]>([
    {
      label: 'Java',
      value: 'java',
    },
    {
      label: 'Angular',
      value: 'angular',
    },
  ]);

}
