import {
  Component,
  computed,
  Signal,
  signal,
  WritableSignal
} from '@angular/core';
import {
  DdrTableCol,
  DdrTableComponent,
  DdrTableItem
} from 'ddr-ng/components/table';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { Person } from './bean/person';

@Component({
  selector: 'table-showcase-19',
  templateUrl: './table-showcase-19.component.html',
  imports: [
    DdrTableComponent,
    DdrTranslatePipe
  ]
})
export class TableShowcase19Component {

  // Simula los registros guardados en el servidor
  private readonly database: Person[] = Array.from({ length: 95 }, (_, i) => ({
    name: i % 2 ? 'Manuel' : 'Fernando',
    surname: i % 2 ? 'Gómez' : 'Ureña',
    age: 20 + (i % 50),
    weight: 60 + (i % 40),
  }));

  public readonly totalItems: number = this.database.length;

  public cols: Signal<DdrTableCol[]> = signal<DdrTableCol[]>([
    { label: 'table.name', property: 'name' },
    { label: 'table.surname', property: 'surname' },
    { label: 'table.age', property: 'age' },
    { label: 'table.weight', property: 'weight' },
  ]);

  public page: WritableSignal<number> = signal<number>(1);
  public pageSize: WritableSignal<number> = signal<number>(10);

  // Solo se pasan a la tabla los registros de la página actual
  public items: Signal<DdrTableItem<Person>[]> = computed(() => this.findPage(this.page(), this.pageSize()));

  onChangePage(page: number) {
    this.page.set(page);
  }

  onChangePageSize(pageSize: number) {
    this.pageSize.set(pageSize);
    this.page.update(page => Math.min(page, Math.ceil(this.totalItems / pageSize)));
  }

  // En una aplicación real sería una petición HTTP: GET /people?page=X&size=Y
  private findPage(page: number, pageSize: number): DdrTableItem<Person>[] {
    const start = (page - 1) * pageSize;
    return this.database.slice(start, start + pageSize).map(item => ({ item }));
  }
}
