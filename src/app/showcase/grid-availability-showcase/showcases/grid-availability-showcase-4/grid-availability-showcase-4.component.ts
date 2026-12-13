import { Component, Signal, signal } from '@angular/core';
import { DdrAvailability, DdrGridAvailabilityComponent } from 'ddr-ng/components/grid-availability';

@Component({
  selector: 'grid-availability-showcase-4',
  templateUrl: './grid-availability-showcase-4.component.html',
  imports: [
    DdrGridAvailabilityComponent
  ]
})
export class GridAvailabilityShowcase4Component {

  // Sin franjas disponibles: en modo solo lectura se muestra ddr-no-data
  public availability: Signal<DdrAvailability[]> = signal<DdrAvailability[]>([]);

}
