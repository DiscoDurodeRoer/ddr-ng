import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { Documentation } from '../base-showcase/bean/documentation';
import { AccordionMultipleShowcase1Component } from './showcases/accordion-multiple-showcase-1/accordion-multiple-showcase-1.component';
import { AccordionMultipleShowcase2Component } from './showcases/accordion-multiple-showcase-2/accordion-multiple-showcase-2.component';
import { AccordionMultipleShowcase3Component } from './showcases/accordion-multiple-showcase-3/accordion-multiple-showcase-3.component';
import { AccordionMultipleShowcase4Component } from './showcases/accordion-multiple-showcase-4/accordion-multiple-showcase-4.component';
import { AccordionMultipleShowcase5Component } from './showcases/accordion-multiple-showcase-5/accordion-multiple-showcase-5.component';
import { AccordionMultipleShowcase6Component } from './showcases/accordion-multiple-showcase-6/accordion-multiple-showcase-6.component';
import { AccordionMultipleShowcase7Component } from './showcases/accordion-multiple-showcase-7/accordion-multiple-showcase-7.component';

@Component({
  selector: 'accordion-multiple-showcase',
  templateUrl: './accordion-multiple-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    DdrTranslatePipe,
    AccordionMultipleShowcase1Component,
    AccordionMultipleShowcase2Component,
    AccordionMultipleShowcase3Component,
    AccordionMultipleShowcase4Component,
    AccordionMultipleShowcase5Component,
    AccordionMultipleShowcase6Component,
    AccordionMultipleShowcase7Component
  ],
})
export class AccordionMultipleShowcaseComponent {

  public documentation: Documentation = {
    examples: [
      {
        source: 'accordion-multiple-showcase/showcases/accordion-multiple-showcase-1/accordion-multiple-showcase-1.component',
      },
      {
        source: 'accordion-multiple-showcase/showcases/accordion-multiple-showcase-2/accordion-multiple-showcase-2.component',
      },
      {
        source: 'accordion-multiple-showcase/showcases/accordion-multiple-showcase-3/accordion-multiple-showcase-3.component',
      },
      {
        source: 'accordion-multiple-showcase/showcases/accordion-multiple-showcase-4/accordion-multiple-showcase-4.component',
      },
      {
        source: 'accordion-multiple-showcase/showcases/accordion-multiple-showcase-5/accordion-multiple-showcase-5.component',
      },
      {
        source: 'accordion-multiple-showcase/showcases/accordion-multiple-showcase-6/accordion-multiple-showcase-6.component',
      },
      {
        source: 'accordion-multiple-showcase/showcases/accordion-multiple-showcase-7/accordion-multiple-showcase-7.component',
      },
    ],
    api: {},
    slots: [
      {
        item: {
          selector: 'ddr-accordion',
          description: 'accordion.multiple.slot.accordion'
        }
      }
    ],
    styles: [
      {
        item: {
          class: 'ddr-accordion-multiple',
          description: 'accordion.multiple.style'
        }
      }
    ]
  }

}
