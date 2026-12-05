import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { DetailShowcase1Component } from './showcases/detail-showcase-1/detail-showcase-1.component';
import { DetailShowcase2Component } from './showcases/detail-showcase-2/detail-showcase-2.component';
import { CLASSES, Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'detail-showcase',
  templateUrl: './detail-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    DdrTranslatePipe,
    DetailShowcase1Component,
    DetailShowcase2Component
  ]
})
export class ShowcaseDdrDetailComponent {

  public documentation: Documentation = {
    examples: [
      {
        source: 'detail-showcase/showcases/detail-showcase-1/detail-showcase-1.component',
        classes: [
          CLASSES['DdrButtonSelectable'],
          CLASSES['DdrButton'],
        ]
      },
      {
        source: 'detail-showcase/showcases/detail-showcase-2/detail-showcase-2.component',
        classes: [
          CLASSES['DdrButtonSelectable'],
          CLASSES['DdrButton'],
        ]
      }
    ],
    api: {},
    slots: [
      {
        item: {
          selector: '[detail-title]',
          description: 'detail.slot.title'
        }
      },
      {
        item: {
          selector: '[detail-content]',
          description: 'detail.slot.content'
        }
      }
    ],
    service: {
      name: 'DdrDetailService',
      methods: [
        {
          item: {
            name: 'add',
            description: 'detail.service.add'
          }
        },
        {
          item: {
            name: 'remove',
            description: 'detail.service.remove'
          }
        },
        {
          item: {
            name: 'open',
            description: 'detail.service.open'
          }
        },
        {
          item: {
            name: 'close',
            description: 'detail.service.close'
          }
        },
      ]
    },
    styles: [
      {
        item: {
          class: 'ddr-detail',
          description: 'detail.styles.detail'
        }
      },
      {
        item: {
          class: 'ddr-detail--left',
          description: 'detail.styles.detail.left'
        }
      },
      {
        item: {
          class: 'ddr-detail--right',
          description: 'detail.styles.detail.right'
        }
      },
      {
        item: {
          class: 'ddr-detail__content',
          description: 'detail.styles.content'
        }
      },
      {
        item: {
          class: 'ddr-detail__content--title',
          description: 'detail.styles.title'
        }
      },
      {
        item: {
          class: 'ddr-detail__content--close',
          description: 'detail.styles.close'
        }
      }
    ]
  }

}
