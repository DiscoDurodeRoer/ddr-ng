import { Component, Signal, signal } from '@angular/core';
import { DdrCheckboxComponent } from 'ddr-ng/components/checkbox';
import { DdrSelectItem } from 'ddr-ng/models';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'checkbox-showcase-15',
  templateUrl: './checkbox-showcase-15.component.html',
  imports: [
    DdrCheckboxComponent,
    DdrTranslatePipe
  ]
})
export class CheckboxShowcase15Component {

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

}
