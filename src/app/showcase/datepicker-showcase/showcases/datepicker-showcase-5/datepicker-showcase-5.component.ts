import { Component } from '@angular/core';
import { DdrDatepickerComponent } from 'ddr-ng/components/datepicker';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'datepicker-showcase-5',
  templateUrl: './datepicker-showcase-5.component.html',
  imports: [
    DdrDatepickerComponent,
    DdrTranslatePipe
  ]
})
export class DatepickerShowcase5Component {}
