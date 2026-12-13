import { Component } from '@angular/core';
import { DdrAccordionComponent } from 'ddr-ng/components/accordion';
import { DdrAccordionMultipleComponent } from 'ddr-ng/components/accordion-multiple';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'accordion-multiple-showcase-6',
  templateUrl: './accordion-multiple-showcase-6.component.html',
  imports: [
    DdrAccordionMultipleComponent,
    DdrAccordionComponent,
    DdrTranslatePipe
  ]
})
export class AccordionMultipleShowcase6Component {

  public items: number[] = [1, 2, 3];

}
