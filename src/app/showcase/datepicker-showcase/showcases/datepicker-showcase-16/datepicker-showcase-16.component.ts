import { Component } from '@angular/core';
import { DdrDatepickerComponent } from 'ddr-ng/components/datepicker';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'datepicker-showcase-16',
  templateUrl: './datepicker-showcase-16.component.html',
  imports: [
    DdrDatepickerComponent,
    DdrTranslatePipe
  ]
})
export class DatepickerShowcase16Component {}
