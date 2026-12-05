import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { ButtonMultipleShowcase1Component } from './showcases/button-multiple-showcase-1/button-multiple-showcase-1.component';
import { ButtonMultipleShowcase2Component } from './showcases/button-multiple-showcase-2/button-multiple-showcase-2.component';
import { ButtonMultipleShowcase3Component } from './showcases/button-multiple-showcase-3/button-multiple-showcase-3.component';
import { ButtonMultipleShowcase4Component } from './showcases/button-multiple-showcase-4/button-multiple-showcase-4.component';
import { ButtonMultipleShowcase5Component } from './showcases/button-multiple-showcase-5/button-multiple-showcase-5.component';
import { ButtonMultipleShowcase6Component } from './showcases/button-multiple-showcase-6/button-multiple-showcase-6.component';
import { CLASSES, Documentation } from '../base-showcase/bean/documentation';
import { ButtonMultipleShowcase7Component } from './showcases/button-multiple-showcase-7/button-multiple-showcase-7.component';

@Component({
  selector: 'button-multiple-showcase',
  templateUrl: './button-multiple-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    ButtonMultipleShowcase1Component,
    ButtonMultipleShowcase2Component,
    ButtonMultipleShowcase3Component,
    ButtonMultipleShowcase4Component,
    ButtonMultipleShowcase5Component,
    ButtonMultipleShowcase6Component,
    ButtonMultipleShowcase7Component,
    DdrTranslatePipe,
  ]
})
export class ButtonMultipleShowcaseComponent {

  public documentation: Documentation = {
    examples: [
      {
        source: 'button-multiple-showcase/showcases/button-multiple-showcase-1/button-multiple-showcase-1.component',
        classes: [
          CLASSES['DdrButtonSelectable'],
          CLASSES['DdrButton']
        ],
      },
      {
        source: 'button-multiple-showcase/showcases/button-multiple-showcase-2/button-multiple-showcase-2.component',
        classes: [
          CLASSES['DdrButtonSelectable'],
          CLASSES['DdrButton']
        ]
      },
      {
        source: 'button-multiple-showcase/showcases/button-multiple-showcase-3/button-multiple-showcase-3.component',
        classes: [
          CLASSES['DdrButtonSelectable'],
          CLASSES['DdrButton']
        ]
      },
      {
        source: 'button-multiple-showcase/showcases/button-multiple-showcase-4/button-multiple-showcase-4.component',
        classes: [
          CLASSES['DdrButtonSelectable'],
          CLASSES['DdrButton']
        ]
      },
      {
        source: 'button-multiple-showcase/showcases/button-multiple-showcase-5/button-multiple-showcase-5.component',
        classes: [
          CLASSES['DdrButtonSelectable'],
          CLASSES['DdrButton']
        ]
      },
      {
        source: 'button-multiple-showcase/showcases/button-multiple-showcase-6/button-multiple-showcase-6.component',
        classes: [
          CLASSES['DdrButtonSelectable'],
          CLASSES['DdrButton']
        ]
      },
      {
        source: 'button-multiple-showcase/showcases/button-multiple-showcase-7/button-multiple-showcase-7.component',
        classes: [
          CLASSES['DdrButtonSelectable'],
          CLASSES['DdrButton']
        ]
      }
    ],
    api: {},
    styles: [
      {
        item: {
          class: 'ddr-button-multiple',
          description: 'button.multiple.style.multiple.button'
        }
      },
      {
        item: {
          class: 'ddr-button-multiple__selected',
          description: 'button.multiple.style.selected'
        }
      },
      {
        item: {
          class: 'ddr-button-multiple__first-button',
          description: 'button.multiple.style.first.button'
        }
      },
      {
        item: {
          class: 'ddr-button-multiple__intermediate-button',
          description: 'button.multiple.style.intermediate.button'
        }
      },
      {
        item: {
          class: 'ddr-button-multiple__last-button',
          description: 'button.multiple.style.last.button'
        }
      }
    ]
  }

}
