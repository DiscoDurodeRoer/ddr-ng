import { DatePipe } from '@angular/common';
import {
  Component,
  signal,
  WritableSignal
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DdrDatepickerComponent } from 'ddr-ng/components/datepicker';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'datepicker-showcase-6',
  templateUrl: './datepicker-showcase-6.component.html',
  imports: [
    DdrDatepickerComponent,
    DdrTranslatePipe,
    DatePipe,
    FormsModule
  ]
})
export class DatepickerShowcase6Component {

  public value: WritableSignal<Date | null> = signal<Date | null>(null);

}
