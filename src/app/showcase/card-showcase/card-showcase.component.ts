import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { CardShowcase1Component } from './showcases/card-showcase-1/card-showcase-1.component';
import { CardShowcase2Component } from './showcases/card-showcase-2/card-showcase-2.component';
import { CardShowcase3Component } from './showcases/card-showcase-3/card-showcase-3.component';
import { CardShowcase4Component } from './showcases/card-showcase-4/card-showcase-4.component';
import { CardShowcase5Component } from './showcases/card-showcase-5/card-showcase-5.component';
import { CardShowcase6Component } from './showcases/card-showcase-6/card-showcase-6.component';
import { CardShowcase7Component } from './showcases/card-showcase-7/card-showcase-7.component';
import { Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'card-showcase',
  templateUrl: './card-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    CardShowcase1Component,
    CardShowcase2Component,
    CardShowcase3Component,
    CardShowcase4Component,
    CardShowcase5Component,
    CardShowcase6Component,
    CardShowcase7Component,
    DdrTranslatePipe
  ],
})
export class CardShowcaseComponent {

  public documentation: Documentation = {
    examples: [
      {
        source: 'card-showcase/showcases/card-showcase-1/card-showcase-1.component',
      },
      {
        source: 'card-showcase/showcases/card-showcase-2/card-showcase-2.component',
      },
      {
        source: 'card-showcase/showcases/card-showcase-3/card-showcase-3.component',
      },
      {
        source: 'card-showcase/showcases/card-showcase-4/card-showcase-4.component',
      },
      {
        source: 'card-showcase/showcases/card-showcase-5/card-showcase-5.component',
      },
      {
        source: 'card-showcase/showcases/card-showcase-6/card-showcase-6.component',
      },
      {
        source: 'card-showcase/showcases/card-showcase-7/card-showcase-7.component',
      }
    ],
    api: {},
    slots: [
      {
        item: {
          selector: '[card-title]',
          description: 'card.slot.title'
        }
      },
      {
        item: {
          selector: '[card-content]',
          description: 'card.slot.content'
        }
      },
      {
        item: {
          selector: '[card-footer]',
          description: 'card.slot.footer'
        }
      },
    ],
    styles: [
      {
        item: {
          class: 'ddr-card',
          description: 'card.style.card'
        }
      },
      {
        item: {
          class: 'ddr-card--rounded',
          description: 'card.style.rounded'
        }
      },
      {
        item: {
          class: 'ddr-card--shadow',
          description: 'card.style.shadow'
        }
      },
      {
        item: {
          class: 'ddr-card__title',
          description: 'card.style.title'
        }
      },
      {
        item: {
          class: 'ddr-card__body',
          description: 'card.style.body'
        }
      },
      {
        item: {
          class: 'ddr-card__footer',
          description: 'card.style.footer'
        }
      },
    ]
  }

}
