import { DatePipe } from '@angular/common';
import {
  Component,
  signal
} from '@angular/core';
import {
  form,
  FormField
} from '@angular/forms/signals';
import { DdrDatepickerComponent } from 'ddr-ng/components/datepicker';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'datepicker-showcase-8',
  templateUrl: './datepicker-showcase-8.component.html',
  imports: [
    DdrDatepickerComponent,
    DdrTranslatePipe,
    DatePipe,
    FormField
  ]
})
export class DatepickerShowcase8Component {

  private datepickerModel = signal<{ date: Date | null }>({
    date: null,
  });
  public datepickerForm = form(this.datepickerModel);

}
