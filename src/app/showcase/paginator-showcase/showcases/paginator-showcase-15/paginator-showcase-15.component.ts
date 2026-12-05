import {
  Component,
  computed,
  signal,
  WritableSignal
} from '@angular/core';
import {
  DdrPaginatorComponent,
  DdrPaginatorPipe
} from 'ddr-ng/paginator';

@Component({
  selector: 'paginator-showcase-15',
  templateUrl: './paginator-showcase-15.component.html',
  imports: [
    DdrPaginatorComponent,
    DdrPaginatorPipe
  ]
})
export class PaginatorShowcase15Component {

  public page: WritableSignal<number> = signal<number>(1);
  public pageSize: WritableSignal<number> = signal<number>(5);

  public data = computed(() => {
    const data = [];
    for (let i = 1; i <= 100; i++) {
      data.push(`Producto ${i}`);
    }
    return data;
  })

}
