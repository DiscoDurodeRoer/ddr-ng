import { DatePipe } from '@angular/common';
import {
  Component,
  signal,
  WritableSignal
} from '@angular/core';
import { DdrDatepickerComponent } from 'ddr-ng/components/datepicker';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'datepicker-showcase-10',
  templateUrl: './datepicker-showcase-10.component.html',
  imports: [
    DdrDatepickerComponent,
    DdrTranslatePipe,
    DatePipe
  ]
})
export class DatepickerShowcase10Component {

  public minYear: number = new Date().getFullYear() - 5;
  public maxYear: number = new Date().getFullYear() + 5;

  public value: WritableSignal<Date | null> = signal<Date | null>(null);

}
