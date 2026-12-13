import { Component, Signal, signal } from '@angular/core';
import { DdrCheckboxComponent } from 'ddr-ng/components/checkbox';
import { DdrSelectItem } from 'ddr-ng/models';

@Component({
  selector: 'checkbox-showcase-16',
  templateUrl: './checkbox-showcase-16.component.html',
  imports: [
    DdrCheckboxComponent
  ]
})
export class CheckboxShowcase16Component {

  public options: Signal<DdrSelectItem<string>[]> = signal<DdrSelectItem<string>[]>([
    {
      label: 'Java',
      value: 'java',
    },
    {
      label: 'Angular',
      value: 'angular',
    },
    {
      label: 'NestJS',
      value: 'nestjs',
    },
  ]);

}
