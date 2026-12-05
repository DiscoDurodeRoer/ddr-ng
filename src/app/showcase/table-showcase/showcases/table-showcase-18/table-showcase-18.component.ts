import {
  Component,
  Signal,
  signal,
  WritableSignal
} from '@angular/core';
import {
  DdrTableCol,
  DdrTableComponent,
  DdrTableItem
} from 'ddr-ng/components/table';
import { DdrToggleComponent } from 'ddr-ng/components/toggle';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { Person } from './bean/person';

@Component({
  selector: 'table-showcase-18',
  templateUrl: './table-showcase-18.component.html',
  imports: [
    DdrTableComponent,
    DdrToggleComponent,
    DdrTranslatePipe
  ]
})
export class TableShowcase18Component {

  public cols: Signal<DdrTableCol[]> = signal<DdrTableCol[]>([
    { label: 'table.name', property: 'name' },
    { label: 'table.surname', property: 'surname' },
    { label: 'table.age', property: 'age' },
    { label: 'table.weight', property: 'weight' },
  ]);

  public items: Signal<DdrTableItem<Person>[]> = signal<DdrTableItem<Person>[]>(
    Array.from({ length: 30 }, (_, i) => ({
      item: {
        name: i % 2 ? 'Manuel' : 'Fernando',
        surname: i % 2 ? 'Gómez' : 'Ureña',
        age: 20 + i,
        weight: 60 + i,
      },
    }))
  );

  public empty: WritableSignal<boolean> = signal<boolean>(false);
}
