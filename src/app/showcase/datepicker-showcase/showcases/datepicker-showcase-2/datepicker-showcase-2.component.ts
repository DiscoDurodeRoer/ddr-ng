import { DatePipe } from '@angular/common';
import {
  Component,
  inject,
  signal,
  WritableSignal
} from '@angular/core';
import { DdrDatepickerComponent } from 'ddr-ng/components/datepicker';
import { DdrToastService } from 'ddr-ng/toast';
import {
  DdrTranslatePipe,
  DdrTranslateService
} from 'ddr-ng/translate';

@Component({
  selector: 'datepicker-showcase-2',
  templateUrl: './datepicker-showcase-2.component.html',
  imports: [
    DdrDatepickerComponent,
    DdrTranslatePipe,
    DatePipe
  ],
  providers: [
    DdrToastService
  ]
})
export class DatepickerShowcase2Component {

  private readonly ddrToastService: DdrToastService = inject(DdrToastService);
  private readonly ddrTranslateService: DdrTranslateService = inject(DdrTranslateService);
  private readonly datePipe: DatePipe = new DatePipe('en-US');

  public value: WritableSignal<Date | null> = signal<Date | null>(new Date());

  onSelectDate(date: Date) {
    this.ddrToastService.addSuccessMessage(
      this.ddrTranslateService.getTranslate('success'),
      this.ddrTranslateService.getTranslate('datepicker.selected') + ': ' + this.datePipe.transform(date, 'dd/MM/yyyy'),
    );
  }

}
