import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule
} from '@angular/forms';
import { DdrDatepickerComponent } from 'ddr-ng/components/datepicker';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'datepicker-showcase-7',
  templateUrl: './datepicker-showcase-7.component.html',
  imports: [
    DdrDatepickerComponent,
    DdrTranslatePipe,
    DatePipe,
    ReactiveFormsModule
  ]
})
export class DatepickerShowcase7Component {

  public datepickerForm = new FormGroup({
    date: new FormControl<Date | null>(null)
  })

}
