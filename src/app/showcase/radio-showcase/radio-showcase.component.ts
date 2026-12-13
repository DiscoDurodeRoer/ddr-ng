import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { RadioShowcase1Component } from './showcases/radio-showcase-1/radio-showcase-1.component';
import { RadioShowcase2Component } from './showcases/radio-showcase-2/radio-showcase-2.component';
import { RadioShowcase3Component } from './showcases/radio-showcase-3/radio-showcase-3.component';
import { RadioShowcase4Component } from './showcases/radio-showcase-4/radio-showcase-4.component';
import { RadioShowcase5Component } from './showcases/radio-showcase-5/radio-showcase-5.component';
import { RadioShowcase6Component } from './showcases/radio-showcase-6/radio-showcase-6.component';
import { RadioShowcase10Component } from './showcases/radio-showcase-10/radio-showcase-10.component';
import { RadioShowcase11Component } from './showcases/radio-showcase-11/radio-showcase-11.component';
import { RadioShowcase12Component } from './showcases/radio-showcase-12/radio-showcase-12.component';
import { RadioShowcase13Component } from './showcases/radio-showcase-13/radio-showcase-13.component';
import { RadioShowcase14Component } from './showcases/radio-showcase-14/radio-showcase-14.component';
import { RadioShowcase7Component } from './showcases/radio-showcase-7/radio-showcase-7.component';
import { RadioShowcase8Component } from './showcases/radio-showcase-8/radio-showcase-8.component';
import { RadioShowcase9Component } from './showcases/radio-showcase-9/radio-showcase-9.component';
import { CLASSES, Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'radio-showcase',
  templateUrl: './radio-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    RadioShowcase1Component,
    RadioShowcase2Component,
    RadioShowcase3Component,
    RadioShowcase4Component,
    RadioShowcase5Component,
    RadioShowcase6Component,
    RadioShowcase7Component,
    RadioShowcase8Component,
    RadioShowcase9Component,
    RadioShowcase10Component,
    RadioShowcase11Component,
    RadioShowcase12Component,
    RadioShowcase13Component,
    RadioShowcase14Component,
    DdrTranslatePipe
  ]
})
export class RadioShowcaseComponent {

  public documentation: Documentation = {
    accessibility: [
      {
        item: {
          feature: "aria-hidden=\"true\"",
          description: 'radio.accessibility.1'
        }
      },
    ],
    examples: [
      {
        source: 'radio-showcase/showcases/radio-showcase-1/radio-showcase-1.component',
        classes: [
          CLASSES['DdrSelectItem']
        ]
      },
      {
        source: 'radio-showcase/showcases/radio-showcase-2/radio-showcase-2.component',
        classes: [
          CLASSES['DdrSelectItem']
        ]
      },
      {
        source: 'radio-showcase/showcases/radio-showcase-3/radio-showcase-3.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'radio-showcase/showcases/radio-showcase-4/radio-showcase-4.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'radio-showcase/showcases/radio-showcase-5/radio-showcase-5.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'radio-showcase/showcases/radio-showcase-6/radio-showcase-6.component',
        classes: [
          CLASSES['DdrSelectItem']
        ]
      },
      {
        source: 'radio-showcase/showcases/radio-showcase-7/radio-showcase-7.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'radio-showcase/showcases/radio-showcase-8/radio-showcase-8.component',
        classes: [
          CLASSES['DdrSelectItem'],
        ]
      },
      {
        source: 'radio-showcase/showcases/radio-showcase-9/radio-showcase-9.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'radio-showcase/showcases/radio-showcase-10/radio-showcase-10.component',
        classes: [
          CLASSES['DdrSelectItem']
        ]
      },
      {
        source: 'radio-showcase/showcases/radio-showcase-11/radio-showcase-11.component',
        classes: [
          CLASSES['DdrSelectItem']
        ]
      },
      {
        source: 'radio-showcase/showcases/radio-showcase-12/radio-showcase-12.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'radio-showcase/showcases/radio-showcase-13/radio-showcase-13.component',
        classes: [
          CLASSES['DdrSelectItem']
        ]
      },
      {
        source: 'radio-showcase/showcases/radio-showcase-14/radio-showcase-14.component',
        classes: [
          CLASSES['DdrSelectItem']
        ]
      },
    ],
    api: {},
    styles: [
      {
        item: {
          class: 'ddr-radio',
          description: 'radio.style'
        }
      },
      {
        item: {
          class: 'ddr-radio__label',
          description: 'radio.style.label'
        }
      },
      {
        item: {
          class: 'ddr-radio__label--inline',
          description: 'radio.style.label.inline'
        }
      },
      {
        item: {
          class: 'ddr-radio__container',
          description: 'radio.style.container'
        }
      },
      {
        item: {
          class: 'ddr-radio__container--input',
          description: 'radio.style.container.input'
        }
      },
      {
        item: {
          class: 'ddr-radio__container--input--active',
          description: 'radio.style.container.input.active'
        }
      },
      {
        item: {
          class: 'ddr-radio__container--input--active',
          description: 'radio.style.container.input.active'
        }
      },
      {
        item: {
          class: 'ddr-radio__container--input--desactive',
          description: 'radio.style.container.input.desactive'
        }
      },
      {
        item: {
          class: 'ddr-radio__container--input--desactive',
          description: 'radio.style.container.input.desactive'
        }
      },
      {
        item: {
          class: 'ddr-radio__container--label',
          description: 'radio.style.container.label'
        }
      },
      {
        item: {
          class: 'ddr-radio--small',
          description: 'radio.style.small'
        }
      },
      {
        item: {
          class: 'ddr-radio--large',
          description: 'radio.style.large'
        }
      },
      {
        item: {
          class: 'ddr-radio__container--disabled',
          description: 'radio.style.container.disabled'
        }
      },
      {
        item: {
          class: 'ddr-radio__container--input--disabled',
          description: 'radio.style.container.input.disabled'
        }
      }
    ]
  }

}
