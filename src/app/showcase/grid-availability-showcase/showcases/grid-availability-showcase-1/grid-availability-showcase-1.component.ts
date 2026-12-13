import { JsonPipe } from '@angular/common';
import { Component, signal, WritableSignal } from '@angular/core';
import { DdrAvailability, DdrGridAvailabilityComponent } from 'ddr-ng/components/grid-availability';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'grid-availability-showcase-1',
  templateUrl: './grid-availability-showcase-1.component.html',
  imports: [
    DdrGridAvailabilityComponent,
    DdrTranslatePipe,
    JsonPipe
  ]
})
export class GridAvailabilityShowcase1Component {

  public availability: WritableSignal<DdrAvailability[]> = signal<DdrAvailability[]>([
    { dayweek: 1, startHour: '09:00', endHour: '13:00' },
    { dayweek: 3, startHour: '16:00', endHour: '19:00' },
  ]);

}
