import { Component, signal, WritableSignal } from '@angular/core';
import { DdrAccordionComponent } from 'ddr-ng/components/accordion';
import { DdrAccordionMultipleComponent } from 'ddr-ng/components/accordion-multiple';
import { DdrButtonComponent } from 'ddr-ng/components/button';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'accordion-multiple-showcase-7',
  templateUrl: './accordion-multiple-showcase-7.component.html',
  imports: [
    DdrAccordionMultipleComponent,
    DdrAccordionComponent,
    DdrButtonComponent,
    DdrTranslatePipe
  ]
})
export class AccordionMultipleShowcase7Component {

  // Estado de cada acordeón, actualizado con el evento clickOpen (también al abrir/cerrar desde los botones)
  public firstOpen: WritableSignal<boolean> = signal<boolean>(false);
  public secondOpen: WritableSignal<boolean> = signal<boolean>(false);

}
