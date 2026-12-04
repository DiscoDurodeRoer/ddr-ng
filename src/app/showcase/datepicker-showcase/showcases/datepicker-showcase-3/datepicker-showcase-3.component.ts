import {
  Component,
  signal,
  WritableSignal
} from '@angular/core';
import { DdrDatepickerComponent } from 'ddr-ng/components/datepicker';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'datepicker-showcase-3',
  templateUrl: './datepicker-showcase-3.component.html',
  imports: [
    DdrDatepickerComponent,
    DdrTranslatePipe
  ]
})
export class DatepickerShowcase3Component {

  public value: WritableSignal<Date | null> = signal<Date | null>(new Date());

}
