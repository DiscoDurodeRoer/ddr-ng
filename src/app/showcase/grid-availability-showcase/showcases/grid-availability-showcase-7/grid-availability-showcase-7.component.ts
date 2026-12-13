import { JsonPipe } from '@angular/common';
import { Component, Signal, signal, WritableSignal } from '@angular/core';
import {
  DdrAvailability,
  DdrBlockedRange,
  DdrBusyRange,
  DdrGridAvailabilityComponent,
  DdrSlot
} from 'ddr-ng/components/grid-availability';

@Component({
  selector: 'grid-availability-showcase-7',
  templateUrl: './grid-availability-showcase-7.component.html',
  imports: [
    DdrGridAvailabilityComponent,
    JsonPipe
  ]
})
export class GridAvailabilityShowcase7Component {

  // Lunes a viernes de 9:00 a 14:00
  public availability: Signal<DdrAvailability[]> = signal<DdrAvailability[]>(
    [1, 2, 3, 4, 5].map((dayweek: number) => ({ dayweek, startHour: '09:00', endHour: '14:00' }))
  );

  // Una cita el lunes de 10:00 a 11:00
  public busy: Signal<DdrBusyRange[]> = signal<DdrBusyRange[]>([
    { startDate: this.dayOfWeek(0, 10), endDate: this.dayOfWeek(0, 11) },
  ]);

  // Ausencias con su motivo (texto o clave de traducción): pueden durar varios días. La semana siguiente entera es de
  // vacaciones, así que no le quedan huecos libres y se muestra el motivo de cada día
  public blocked: Signal<DdrBlockedRange[]> = signal<DdrBlockedRange[]>([
    { startDate: this.dayOfWeek(1, 12), endDate: this.dayOfWeek(3, 11), reason: 'grid.availability.reason.holidays' },
    { startDate: this.dayOfWeek(4, 12), endDate: this.dayOfWeek(4, 14), reason: 'grid.availability.reason.sickness' },
    { startDate: this.dayOfWeek(7, 0), endDate: this.dayOfWeek(14, 0), reason: 'grid.availability.reason.holidays' },
  ]);

  // Último hueco libre pulsado
  public slot: WritableSignal<DdrSlot | null> = signal<DdrSlot | null>(null);

  // Día de la semana actual (0 = lunes) a una hora
  private dayOfWeek(offset: number, hour: number): Date {
    const monday: Date = new Date();
    monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
    return new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + offset, hour, 0);
  }

}
