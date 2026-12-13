import { Component, Signal, signal } from '@angular/core';
import { DdrAvailability, DdrGridAvailabilityComponent } from 'ddr-ng/components/grid-availability';

@Component({
  selector: 'grid-availability-showcase-3',
  templateUrl: './grid-availability-showcase-3.component.html',
  imports: [
    DdrGridAvailabilityComponent
  ]
})
export class GridAvailabilityShowcase3Component {

  public availability: Signal<DdrAvailability[]> = signal<DdrAvailability[]>([
    { dayweek: 6, startHour: '10:00', endHour: '12:00' },
    { dayweek: 0, startHour: '10:00', endHour: '12:00' },
  ]);

}
