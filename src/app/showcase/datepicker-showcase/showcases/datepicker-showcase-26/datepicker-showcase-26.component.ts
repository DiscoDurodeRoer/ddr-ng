import { DatePipe } from '@angular/common';
import {
  Component,
  signal,
  WritableSignal
} from '@angular/core';
import { DdrDatepickerComponent } from 'ddr-ng/components/datepicker';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'datepicker-showcase-26',
  templateUrl: './datepicker-showcase-26.component.html',
  imports: [
    DdrDatepickerComponent,
    DdrTranslatePipe,
    DatePipe
  ]
})
export class DatepickerShowcase26Component {

  public value: WritableSignal<Date | null> = signal<Date | null>(new Date());

}
