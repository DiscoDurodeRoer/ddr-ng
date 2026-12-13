import { JsonPipe } from '@angular/common';
import { Component, Signal, signal, WritableSignal } from '@angular/core';
import { DdrAvailability, DdrBusyRange, DdrGridAvailabilityComponent, DdrSlot } from 'ddr-ng/components/grid-availability';

@Component({
  selector: 'grid-availability-showcase-6',
  templateUrl: './grid-availability-showcase-6.component.html',
  imports: [
    DdrGridAvailabilityComponent,
    JsonPipe
  ]
})
export class GridAvailabilityShowcase6Component {

  // Lunes a viernes de 9:00 a 14:00 y sábado de 10:00 a 13:00; el domingo no hay franja (no disponible)
  public availability: Signal<DdrAvailability[]> = signal<DdrAvailability[]>([
    ...[1, 2, 3, 4, 5].map((dayweek: number) => ({ dayweek, startHour: '09:00', endHour: '14:00' })),
    { dayweek: 6, startHour: '10:00', endHour: '13:00' },
  ]);

  // Ocupado el martes de 10:00 a 12:00 y el jueves de 11:00 a 12:00 de la semana actual
  public busy: Signal<DdrBusyRange[]> = signal<DdrBusyRange[]>([
    this.busyRange(1, 10, 12),
    this.busyRange(3, 11, 12),
  ]);

  // Último hueco libre pulsado: con slotDuration 2, los huecos cuya reserva de 2 horas no cabe en la franja
  // o se solapa con una ocupación quedan como no reservables y no se pueden pulsar
  public slot: WritableSignal<DdrSlot | null> = signal<DdrSlot | null>(null);

  // Rango ocupado en el día de la semana actual (0 = lunes) entre dos horas
  private busyRange(offset: number, startHour: number, endHour: number): DdrBusyRange {
    const monday: Date = new Date();
    monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
    const day = (hour: number) => new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + offset, hour, 0);
    return { startDate: day(startHour), endDate: day(endHour) };
  }

}
