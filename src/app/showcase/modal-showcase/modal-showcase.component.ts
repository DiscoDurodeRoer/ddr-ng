import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { ModalShowcase1Component } from './showcases/modal-showcase-1/modal-showcase-1.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { ModalShowcase2Component } from './showcases/modal-showcase-2/modal-showcase-2.component';
import { ModalShowcase3Component } from './showcases/modal-showcase-3/modal-showcase-3.component';
import { ModalShowcase4Component } from './showcases/modal-showcase-4/modal-showcase-4.component';
import { Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'modal-showcase',
  templateUrl: './modal-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    DdrTranslatePipe,
    ModalShowcase1Component,
    ModalShowcase2Component,
    ModalShowcase3Component,
    ModalShowcase4Component
  ]
})
export class ModalShowcaseComponent {

  public documentation: Documentation = {
    examples: [
      {
        source: 'modal-showcase/showcases/modal-showcase-1/modal-showcase-1.component',
      },
      {
        source: 'modal-showcase/showcases/modal-showcase-2/modal-showcase-2.component',
      },
      {
        source: 'modal-showcase/showcases/modal-showcase-3/modal-showcase-3.component',
      },
      {
        source: 'modal-showcase/showcases/modal-showcase-4/modal-showcase-4.component',
      },
    ],
    api: {
      inputs: [
        {
          name: 'type',
          values: '\'confirm\' | \'info\' | \'no-buttons\''
        }
      ]
    },
    service: {
      name: 'DdrModalService',
      methods: [
        {
          item: {
            name: 'add',
            description: 'modal.service.add'
          }
        },
        {
          item: {
            name: 'remove',
            description: 'modal.service.remove'
          }
        },
        {
          item: {
            name: 'open',
            description: 'modal.service.open'
          }
        },
        {
          item: {
            name: 'close',
            description: 'modal.service.close'
          }
        },
      ]
    },
    slots: [
      {
        item: {
          selector: '[modal-title]',
          description: 'modal.slot.title'
        }
      },
      {
        item: {
          selector: '[modal-content]',
          description: 'modal.slot.content'
        }
      },
    ],
    styles: [
      {
        item: {
          class: 'ddr-modal',
          description: 'modal.style.modal'
        }
      },
      {
        item: {
          class: 'ddr-modal__content',
          description: 'modal.style.content'
        }
      },
      {
        item: {
          class: 'ddr-modal__content--large',
          description: 'modal.style.large'
        }
      },
      {
        item: {
          class: 'ddr-modal__content--medium',
          description: 'modal.style.medium'
        }
      },
      {
        item: {
          class: 'ddr-modal__content--small',
          description: 'modal.style.small'
        }
      },
      {
        item: {
          class: 'ddr-modal__content--title',
          description: 'modal.style.content.title'
        }
      },
      {
        item: {
          class: 'ddr-modal__content--close',
          description: 'modal.style.content.close'
        }
      },
      {
        item: {
          class: 'ddr-modal__content--card-buttons',
          description: 'modal.style.content.card.buttons'
        }
      },
      {
        item: {
          class: 'ddr-modal__content--card-buttons__button',
          description: 'modal.style.content.card.buttons.button'
        }
      },
    ]
  }

}
