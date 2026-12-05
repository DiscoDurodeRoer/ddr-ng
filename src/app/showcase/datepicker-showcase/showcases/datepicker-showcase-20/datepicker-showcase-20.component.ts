import { DatePipe } from '@angular/common';
import {
  Component,
  signal,
  WritableSignal
} from '@angular/core';
import { DdrDatepickerComponent } from 'ddr-ng/components/datepicker';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'datepicker-showcase-20',
  templateUrl: './datepicker-showcase-20.component.html',
  imports: [
    DdrDatepickerComponent,
    DdrTranslatePipe,
    DatePipe
  ]
})
export class DatepickerShowcase20Component {

  public month: WritableSignal<Date | null> = signal<Date | null>(null);
  public year: WritableSignal<Date | null> = signal<Date | null>(null);

}
