import { JsonPipe } from '@angular/common';
import { Component, Signal, signal, WritableSignal } from '@angular/core';
import { DdrAvailability, DdrBusyRange, DdrGridAvailabilityComponent, DdrSlot } from 'ddr-ng/components/grid-availability';

@Component({
  selector: 'grid-availability-showcase-2',
  templateUrl: './grid-availability-showcase-2.component.html',
  imports: [
    DdrGridAvailabilityComponent,
    JsonPipe
  ]
})
export class GridAvailabilityShowcase2Component {

  public availability: Signal<DdrAvailability[]> = signal<DdrAvailability[]>(
    [1, 2, 3, 4, 5].map((dayweek: number) => ({ dayweek, startHour: '09:00', endHour: '14:00' }))
  );

  public busy: Signal<DdrBusyRange[]> = signal<DdrBusyRange[]>(this.createBusy());

  // Último hueco emitido por selectSlot
  public slot: WritableSignal<DdrSlot | null> = signal<DdrSlot | null>(null);

  // Una ocupación de 10:00 a 11:00 cada día laborable de la semana actual
  private createBusy(): DdrBusyRange[] {
    const monday: Date = new Date();
    monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
    return [0, 1, 2, 3, 4].map((offset: number) => {
      const start: Date = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + offset, 10, 0);
      const end: Date = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + offset, 11, 0);
      return { startDate: start, endDate: end };
    });
  }

}
