import { DatePipe } from '@angular/common';
import {
  Component,
  signal,
  WritableSignal
} from '@angular/core';
import { DdrDatepickerComponent } from 'ddr-ng/components/datepicker';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'datepicker-showcase-15',
  templateUrl: './datepicker-showcase-15.component.html',
  imports: [
    DdrDatepickerComponent,
    DdrTranslatePipe,
    DatePipe
  ]
})
export class DatepickerShowcase15Component {

  private readonly today: Date = new Date();

  public minDate: Date = this.today;
  public maxDate: Date = new Date(this.today.getFullYear(), this.today.getMonth() + 1, this.today.getDate());

  // Fecha anterior a minDate para mostrar el error minDate
  public value: WritableSignal<Date | null> = signal<Date | null>(
    new Date(this.today.getFullYear(), this.today.getMonth(), this.today.getDate() - 5)
  );

}
