import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { AccordionShowcase1Component } from './showcases/accordion-showcase-1/accordion-showcase-1.component';
import { AccordionShowcase2Component } from './showcases/accordion-showcase-2/accordion-showcase-2.component';
import { AccordionShowcase3Component } from './showcases/accordion-showcase-3/accordion-showcase-3.component';
import { AccordionShowcase4Component } from './showcases/accordion-showcase-4/accordion-showcase-4.component';
import { AccordionShowcase5Component } from './showcases/accordion-showcase-5/accordion-showcase-5.component';
import { Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'accordion-showcase',
  templateUrl: './accordion-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    DdrTranslatePipe,
    AccordionShowcase1Component,
    AccordionShowcase2Component,
    AccordionShowcase3Component,
    AccordionShowcase4Component,
    AccordionShowcase5Component
  ],
})
export class AccordionShowcaseComponent {

  public documentation: Documentation = {
    accessibility: [
      {
        item: {
          feature: "aria-hidden=\"true\"",
          description: 'accordion.accessibility.1'
        }
      },
    ],
    examples: [
      {
        source: 'accordion-showcase/showcases/accordion-showcase-1/accordion-showcase-1.component',
      },
      {
        source: 'accordion-showcase/showcases/accordion-showcase-2/accordion-showcase-2.component',
      },
      {
        source: 'accordion-showcase/showcases/accordion-showcase-3/accordion-showcase-3.component',
      },
      {
        source: 'accordion-showcase/showcases/accordion-showcase-4/accordion-showcase-4.component',
      },
      {
        source: 'accordion-showcase/showcases/accordion-showcase-5/accordion-showcase-5.component',
      },
    ],
    api: {},
    slots: [
      {
        item: {
          selector: '[content-accordion]',
          description: 'accordion.slot.content'
        }
      }
    ],
    styles: [
      {
        item: {
          class: 'ddr-accordion',
          description: 'accordion.style.accordion'
        }
      },
      {
        item: {
          class: 'ddr-accordion--shadow',
          description: 'accordion.style.shadow'
        }
      },
      {
        item: {
          class: 'ddr-accordion__title',
          description: 'accordion.style.title'
        }
      },
      {
        item: {
          class: 'ddr-accordion__title--is-opened',
          description: 'accordion.style.title.opened'
        }
      },
      {
        item: {
          class: 'ddr-accordion__title--is-closed',
          description: 'accordion.style.title.closed'
        }
      },
      {
        item: {
          class: 'ddr-accordion__title--slim',
          description: 'accordion.style.slim'
        }
      },
      {
        item: {
          class: 'ddr-accordion__title--text',
          description: 'accordion.style.accordion'
        }
      },
      {
        item: {
          class: 'ddr-accordion__title--icon',
          description: 'accordion.style.title.icon'
        }
      },
      {
        item: {
          class: 'ddr-accordion__content',
          description: 'accordion.style.content'
        }
      },
      {
        item: {
          class: 'ddr-accordion__content--is-opened',
          description: 'accordion.style.content.is.opened'
        }
      },
      {
        item: {
          class: 'ddr-accordion__content--is-closed',
          description: 'accordion.style.content.is.closed'
        }
      },
      {
        item: {
          class: 'ddr-accordion__content--slim',
          description: 'accordion.style.content.slim'
        }
      },
    ]
  }
}
