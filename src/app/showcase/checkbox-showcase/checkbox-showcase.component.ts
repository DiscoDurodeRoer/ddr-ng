import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { CheckboxShowcase1Component } from './showcases/checkbox-showcase-1/checkbox-showcase-1.component';
import { CheckboxShowcase10Component } from './showcases/checkbox-showcase-10/checkbox-showcase-10.component';
import { CheckboxShowcase11Component } from './showcases/checkbox-showcase-11/checkbox-showcase-11.component';
import { CheckboxShowcase12Component } from './showcases/checkbox-showcase-12/checkbox-showcase-12.component';
import { CheckboxShowcase13Component } from './showcases/checkbox-showcase-13/checkbox-showcase-13.component';
import { CheckboxShowcase14Component } from './showcases/checkbox-showcase-14/checkbox-showcase-14.component';
import { CheckboxShowcase15Component } from './showcases/checkbox-showcase-15/checkbox-showcase-15.component';
import { CheckboxShowcase16Component } from './showcases/checkbox-showcase-16/checkbox-showcase-16.component';
import { CheckboxShowcase2Component } from './showcases/checkbox-showcase-2/checkbox-showcase-2.component';
import { CheckboxShowcase3Component } from './showcases/checkbox-showcase-3/checkbox-showcase-3.component';
import { CheckboxShowcase4Component } from './showcases/checkbox-showcase-4/checkbox-showcase-4.component';
import { CheckboxShowcase5Component } from './showcases/checkbox-showcase-5/checkbox-showcase-5.component';
import { CheckboxShowcase6Component } from './showcases/checkbox-showcase-6/checkbox-showcase-6.component';
import { CheckboxShowcase7Component } from './showcases/checkbox-showcase-7/checkbox-showcase-7.component';
import { CheckboxShowcase8Component } from './showcases/checkbox-showcase-8/checkbox-showcase-8.component';
import { CheckboxShowcase9Component } from './showcases/checkbox-showcase-9/checkbox-showcase-9.component';
import { CLASSES, Documentation } from '../base-showcase/bean/documentation';


@Component({
  selector: 'checkbox-showcase',
  templateUrl: './checkbox-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    CheckboxShowcase1Component,
    CheckboxShowcase2Component,
    CheckboxShowcase3Component,
    CheckboxShowcase4Component,
    CheckboxShowcase5Component,
    CheckboxShowcase6Component,
    CheckboxShowcase7Component,
    CheckboxShowcase8Component,
    CheckboxShowcase9Component,
    CheckboxShowcase10Component,
    CheckboxShowcase11Component,
    CheckboxShowcase12Component,
    CheckboxShowcase13Component,
    CheckboxShowcase14Component,
    CheckboxShowcase15Component,
    CheckboxShowcase16Component,
    DdrTranslatePipe,
  ]
})
export class CheckboxShowcaseComponent {

  public documentation: Documentation = {
    accessibility: [
      {
        item: {
          feature: "aria-hidden=\"true\"",
          description: 'checkbox.accessibility.1'
        }
      },
    ],
    examples: [
      {
        source: 'checkbox-showcase/showcases/checkbox-showcase-1/checkbox-showcase-1.component',
        classes: [
          CLASSES['DdrSelectItem']
        ]
      },
      {
        source: 'checkbox-showcase/showcases/checkbox-showcase-2/checkbox-showcase-2.component',
        classes: [
          CLASSES['DdrSelectItem']
        ]
      },
      {
        source: 'checkbox-showcase/showcases/checkbox-showcase-3/checkbox-showcase-3.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'checkbox-showcase/showcases/checkbox-showcase-4/checkbox-showcase-4.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'checkbox-showcase/showcases/checkbox-showcase-5/checkbox-showcase-5.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'checkbox-showcase/showcases/checkbox-showcase-6/checkbox-showcase-6.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'checkbox-showcase/showcases/checkbox-showcase-7/checkbox-showcase-7.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'checkbox-showcase/showcases/checkbox-showcase-8/checkbox-showcase-8.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'checkbox-showcase/showcases/checkbox-showcase-9/checkbox-showcase-9.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'checkbox-showcase/showcases/checkbox-showcase-10/checkbox-showcase-10.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'checkbox-showcase/showcases/checkbox-showcase-11/checkbox-showcase-11.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'checkbox-showcase/showcases/checkbox-showcase-12/checkbox-showcase-12.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'checkbox-showcase/showcases/checkbox-showcase-13/checkbox-showcase-13.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'checkbox-showcase/showcases/checkbox-showcase-14/checkbox-showcase-14.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'checkbox-showcase/showcases/checkbox-showcase-15/checkbox-showcase-15.component',
        classes: [
          CLASSES['DdrSelectItem']
        ]
      },
      {
        source: 'checkbox-showcase/showcases/checkbox-showcase-16/checkbox-showcase-16.component',
        classes: [
          CLASSES['DdrSelectItem']
        ]
      }
    ],
    api: {},
    styles: [
      {
        item: {
          class: 'ddr-checkbox',
          description: 'checkbox.style.checkbox'
        }
      },
      {
        item: {
          class: 'ddr-checkbox__label',
          description: 'checkbox.style.label'
        }
      },
      {
        item: {
          class: 'ddr-checkbox__label--inline',
          description: 'checkbox.style.label.inline'
        }
      },
      {
        item: {
          class: 'ddr-checkbox__container',
          description: 'checkbox.style.container'
        }
      },
      {
        item: {
          class: 'ddr-checkbox__container--input',
          description: 'checkbox.style.input'
        }
      },
      {
        item: {
          class: 'ddr-checkbox__container--input--active',
          description: 'checkbox.style.input.active'
        }
      },
      {
        item: {
          class: 'ddr-checkbox__container--input--desactive',
          description: 'checkbox.style.input.desactive'
        }
      },
      {
        item: {
          class: 'ddr-checkbox__container--input--disabled',
          description: 'checkbox.style.input.disabled'
        }
      },
      {
        item: {
          class: 'ddr-checkbox__container--label',
          description: 'checkbox.style.container.label'
        }
      },
      {
        item: {
          class: 'ddr-checkbox--small',
          description: 'checkbox.style.small'
        }
      },
      {
        item: {
          class: 'ddr-checkbox--large',
          description: 'checkbox.style.large'
        }
      },
      {
        item: {
          class: 'ddr-checkbox__container--disabled',
          description: 'checkbox.style.container.disabled'
        }
      }
    ]
  }

}
