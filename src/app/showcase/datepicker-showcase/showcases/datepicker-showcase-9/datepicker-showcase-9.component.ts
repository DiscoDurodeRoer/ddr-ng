import { DatePipe } from '@angular/common';
import {
  Component,
  signal,
  WritableSignal
} from '@angular/core';
import { DdrDatepickerComponent } from 'ddr-ng/components/datepicker';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'datepicker-showcase-9',
  templateUrl: './datepicker-showcase-9.component.html',
  imports: [
    DdrDatepickerComponent,
    DdrTranslatePipe,
    DatePipe
  ]
})
export class DatepickerShowcase9Component {

  private readonly today: Date = new Date();

  public minDate: Date = new Date(this.today.getFullYear(), this.today.getMonth(), this.today.getDate() - 10);
  public maxDate: Date = new Date(this.today.getFullYear(), this.today.getMonth(), this.today.getDate() + 20);

  public value: WritableSignal<Date | null> = signal<Date | null>(null);

}
