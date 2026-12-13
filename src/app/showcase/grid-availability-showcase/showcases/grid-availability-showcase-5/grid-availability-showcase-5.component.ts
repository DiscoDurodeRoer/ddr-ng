import { JsonPipe } from '@angular/common';
import { Component, Signal, signal, WritableSignal } from '@angular/core';
import { DdrAvailability, DdrGridAvailabilityComponent, DdrSlot } from 'ddr-ng/components/grid-availability';

@Component({
  selector: 'grid-availability-showcase-5',
  templateUrl: './grid-availability-showcase-5.component.html',
  imports: [
    DdrGridAvailabilityComponent,
    JsonPipe
  ]
})
export class GridAvailabilityShowcase5Component {

  public availability: Signal<DdrAvailability[]> = signal<DdrAvailability[]>([
    { dayweek: 2, startHour: '17:00', endHour: '20:00' },
    { dayweek: 4, startHour: '18:00', endHour: '21:00' },
  ]);

  public selectedSlots: WritableSignal<DdrSlot[]> = signal<DdrSlot[]>([]);
  public repeatWeekly: WritableSignal<boolean> = signal<boolean>(false);

}
