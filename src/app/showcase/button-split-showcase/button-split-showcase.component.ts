import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { ButtonSplitShowcase10Component } from './showcases/button-split-showcase-10/button-split-showcase-10.component';
import { ButtonSplitShowcase11Component } from './showcases/button-split-showcase-11/button-split-showcase-11.component';
import { ButtonSplitShowcase12Component } from './showcases/button-split-showcase-12/button-split-showcase-12.component';
import { ButtonSplitShowcase2Component } from './showcases/button-split-showcase-2/button-split-showcase-2.component';
import { ButtonSplitShowcase3Component } from './showcases/button-split-showcase-3/button-split-showcase-3.component';
import { ButtonSplitShowcase4Component } from './showcases/button-split-showcase-4/button-split-showcase-4.component';
import { ButtonSplitShowcase5Component } from './showcases/button-split-showcase-5/button-split-showcase-5.component';
import { ButtonSplitShowcase6Component } from './showcases/button-split-showcase-6/button-split-showcase-6.component';
import { ButtonSplitShowcase7Component } from './showcases/button-split-showcase-7/button-split-showcase-7.component';
import { ButtonSplitShowcase8Component } from './showcases/button-split-showcase-8/button-split-showcase-8.component';
import { ButtonSplitShowcase9Component } from './showcases/button-split-showcase-9/button-split-showcase-9.component';
import { ButtonSplitShowcase1Component } from './showcases/button-split-showcase-1/button-split-showcase-1.component';
import { CLASSES, Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'button-split-showcase',
  templateUrl: './button-split-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    DdrTranslatePipe,
    ButtonSplitShowcase1Component,
    ButtonSplitShowcase2Component,
    ButtonSplitShowcase3Component,
    ButtonSplitShowcase4Component,
    ButtonSplitShowcase5Component,
    ButtonSplitShowcase6Component,
    ButtonSplitShowcase7Component,
    ButtonSplitShowcase8Component,
    ButtonSplitShowcase9Component,
    ButtonSplitShowcase10Component,
    ButtonSplitShowcase11Component,
    ButtonSplitShowcase12Component,
  ]
})
export class ButtonSplitShowcaseComponent {

  public documentation: Documentation = {
    examples: [
      {
        source: 'button-split-showcase/showcases/button-split-showcase-1/button-split-showcase-1.component',
        classes: [
          CLASSES['DdrAction']
        ],
      },
      {
        source: 'button-split-showcase/showcases/button-split-showcase-2/button-split-showcase-2.component',
        classes: [
          CLASSES['DdrAction']
        ],
      },
      {
        source: 'button-split-showcase/showcases/button-split-showcase-3/button-split-showcase-3.component',
        classes: [
          CLASSES['DdrAction']
        ],
      },
      {
        source: 'button-split-showcase/showcases/button-split-showcase-4/button-split-showcase-4.component',
      },
      {
        source: 'button-split-showcase/showcases/button-split-showcase-5/button-split-showcase-5.component',
      },
      {
        source: 'button-split-showcase/showcases/button-split-showcase-6/button-split-showcase-6.component',
        classes: [
          CLASSES['DdrAction']
        ],
      },
      {
        source: 'button-split-showcase/showcases/button-split-showcase-7/button-split-showcase-7.component',
        classes: [
          CLASSES['DdrAction'],
          CLASSES['DdrButtonSelectable'],
          CLASSES['DdrButton']
        ],
      },
      {
        source: 'button-split-showcase/showcases/button-split-showcase-8/button-split-showcase-8.component',
        classes: [
          CLASSES['DdrAction']
        ],
      },
      {
        source: 'button-split-showcase/showcases/button-split-showcase-9/button-split-showcase-9.component',
        classes: [
          CLASSES['DdrAction']
        ],
      },
      {
        source: 'button-split-showcase/showcases/button-split-showcase-10/button-split-showcase-10.component',
        classes: [
          CLASSES['DdrAction']
        ],
      },
      {
        source: 'button-split-showcase/showcases/button-split-showcase-11/button-split-showcase-11.component',
        classes: [
          CLASSES['DdrAction']
        ],
      },
      {
        source: 'button-split-showcase/showcases/button-split-showcase-12/button-split-showcase-12.component',
        classes: [
          CLASSES['DdrAction']
        ],
      }
    ],
    api: {},
    styles: [
      {
        item: {
          class: 'ddr-button-split',
          description: 'button.split.style.button.split'
        }
      },
      {
        item: {
          class: 'ddr-button-split--transparent',
          description: 'button.split.style.transparent'
        }
      },
      {
        item: {
          class: 'ddr-button-split--without-border',
          description: 'button.split.style.without.border'
        }
      },
      {
        item: {
          class: 'ddr-button-split__action-principal',
          description: 'button.split.style.action.principal'
        }
      },
      {
        item: {
          class: 'ddr-button-split__action-principal--more-actions',
          description: 'button.split.style.more.actions'
        }
      },
      {
        item: {
          class: 'ddr-button-split__action-secondaries',
          description: 'button.split.style.action.secondaries'
        }
      },
      {
        item: {
          class: 'ddr-button-split__action-secondaries-no-border-left',
          description: 'button.split.style.action.secondaries.without.border.left'
        }
      },
      {
        item: {
          class: 'ddr-button-split__options ddr-button-split__options--position-bottom-right',
          description: 'button.split.style.position.bottom.right'
        }
      },
      {
        item: {
          class: 'ddr-button-split__options ddr-button-split__options--position-bottom-left',
          description: 'button.split.style.position.bottom.left'
        }
      },
      {
        item: {
          class: 'ddr-button-split__options ddr-button-split__options--position-top-left',
          description: 'button.split.style.position.top.left'
        }
      },
      {
        item: {
          class: 'ddr-button-split__options ddr-button-split__options--position-top-right',
          description: 'button.split.style.position.top.right'
        }
      },
      {
        item: {
          class: 'dddr-button-split__options--with-text',
          description: 'button.split.style.with.text'
        }
      },
    ]
  }

}
