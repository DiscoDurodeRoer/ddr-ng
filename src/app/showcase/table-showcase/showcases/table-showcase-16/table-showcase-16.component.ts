import {
  Component,
  Signal,
  signal
} from '@angular/core';
import {
  DdrTableCol,
  DdrTableComponent,
  DdrTableItem
} from 'ddr-ng/components/table';
import { Person } from './bean/person';

@Component({
  selector: 'table-showcase-16',
  templateUrl: './table-showcase-16.component.html',
  imports: [
    DdrTableComponent
  ]
})
export class TableShowcase16Component {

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
}
