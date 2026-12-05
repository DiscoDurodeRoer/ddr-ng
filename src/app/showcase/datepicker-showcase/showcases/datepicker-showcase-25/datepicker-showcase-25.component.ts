import {
  Component,
  signal,
  WritableSignal
} from '@angular/core';
import { DdrDatepickerComponent } from 'ddr-ng/components/datepicker';

@Component({
  selector: 'datepicker-showcase-25',
  templateUrl: './datepicker-showcase-25.component.html',
  imports: [
    DdrDatepickerComponent
  ]
})
export class DatepickerShowcase25Component {

  public value: WritableSignal<Date | null> = signal<Date | null>(new Date());

}
