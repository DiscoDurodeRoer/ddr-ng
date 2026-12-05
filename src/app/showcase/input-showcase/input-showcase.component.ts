import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { InputShowcase1Component } from './showcases/input-showcase-1/input-showcase-1.component';
import { InputShowcase12Component } from './showcases/input-showcase-12/input-showcase-12.component';
import { InputShowcase10Component } from './showcases/input-showcase-10/input-showcase-10.component';
import { InputShowcase11Component } from './showcases/input-showcase-11/input-showcase-11.component';
import { InputShowcase2Component } from './showcases/input-showcase-2/input-showcase-2.component';
import { InputShowcase3Component } from './showcases/input-showcase-3/input-showcase-3.component';
import { InputShowcase4Component } from './showcases/input-showcase-4/input-showcase-4.component';
import { InputShowcase5Component } from './showcases/input-showcase-5/input-showcase-5.component';
import { InputShowcase6Component } from './showcases/input-showcase-6/input-showcase-6.component';
import { InputShowcase7Component } from './showcases/input-showcase-7/input-showcase-7.component';
import { InputShowcase8Component } from './showcases/input-showcase-8/input-showcase-8.component';
import { InputShowcase9Component } from './showcases/input-showcase-9/input-showcase-9.component';
import { InputShowcase13Component } from './showcases/input-showcase-13/input-showcase-13.component';
import { InputShowcase14Component } from './showcases/input-showcase-14/input-showcase-14.component';
import { InputShowcase15Component } from './showcases/input-showcase-15/input-showcase-15.component';
import { InputShowcase16Component } from './showcases/input-showcase-16/input-showcase-16.component';
import { InputShowcase17Component } from './showcases/input-showcase-17/input-showcase-17.component';
import { InputShowcase18Component } from './showcases/input-showcase-18/input-showcase-18.component';
import { InputShowcase19Component } from './showcases/input-showcase-19/input-showcase-19.component';
import { InputShowcase20Component } from './showcases/input-showcase-20/input-showcase-20.component';
import { InputShowcase21Component } from './showcases/input-showcase-21/input-showcase-21.component';
import { InputShowcase22Component } from './showcases/input-showcase-22/input-showcase-22.component';
import { InputShowcase23Component } from './showcases/input-showcase-23/input-showcase-23.component';
import { Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'input-showcase',
  templateUrl: './input-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    InputShowcase1Component,
    InputShowcase2Component,
    InputShowcase3Component,
    InputShowcase4Component,
    InputShowcase5Component,
    InputShowcase6Component,
    InputShowcase7Component,
    InputShowcase8Component,
    InputShowcase9Component,
    InputShowcase10Component,
    InputShowcase11Component,
    InputShowcase12Component,
    InputShowcase13Component,
    InputShowcase14Component,
    InputShowcase15Component,
    InputShowcase16Component,
    InputShowcase17Component,
    InputShowcase18Component,
    InputShowcase19Component,
    InputShowcase20Component,
    InputShowcase21Component,
    InputShowcase22Component,
    InputShowcase23Component,
    DdrTranslatePipe,
  ]
})
export class InputShowcaseComponent {

  public documentation: Documentation = {
    accessibility: [
      {
        item: {
          feature: "label",
          description: 'input.accessibility.1'
        }
      },
      {
        item: {
          feature: "ariaLabel",
          description: 'input.accessibility.2'
        }
      },
    ],
    examples: [
      {
        source: 'input-showcase/showcases/input-showcase-1/input-showcase-1.component',
      },
      {
        source: 'input-showcase/showcases/input-showcase-2/input-showcase-2.component',
      },
      {
        source: 'input-showcase/showcases/input-showcase-3/input-showcase-3.component',
      },
      {
        source: 'input-showcase/showcases/input-showcase-4/input-showcase-4.component',
      },
      {
        source: 'input-showcase/showcases/input-showcase-5/input-showcase-5.component',
      },
      {
        source: 'input-showcase/showcases/input-showcase-6/input-showcase-6.component',
      },
      {
        source: 'input-showcase/showcases/input-showcase-7/input-showcase-7.component',
      },
      {
        source: 'input-showcase/showcases/input-showcase-8/input-showcase-8.component',
      },
      {
        source: 'input-showcase/showcases/input-showcase-9/input-showcase-9.component',
        name: 'input.example.9.1'
      },
      {
        source: 'input-showcase/showcases/input-showcase-10/input-showcase-10.component',
      },
      {
        source: 'input-showcase/showcases/input-showcase-11/input-showcase-11.component',
      },
      {
        source: 'input-showcase/showcases/input-showcase-12/input-showcase-12.component',
      },
      {
        source: 'input-showcase/showcases/input-showcase-13/input-showcase-13.component',
      },
      {
        source: 'input-showcase/showcases/input-showcase-14/input-showcase-14.component',
      },
      {
        source: 'input-showcase/showcases/input-showcase-15/input-showcase-15.component',
      },
      {
        source: 'input-showcase/showcases/input-showcase-16/input-showcase-16.component',
      },
      {
        source: 'input-showcase/showcases/input-showcase-17/input-showcase-17.component',
      },
      {
        source: 'input-showcase/showcases/input-showcase-18/input-showcase-18.component',
      },
      {
        source: 'input-showcase/showcases/input-showcase-19/input-showcase-19.component',
      },
      {
        source: 'input-showcase/showcases/input-showcase-20/input-showcase-20.component',
      },
      {
        source: 'input-showcase/showcases/input-showcase-21/input-showcase-21.component',
      },
      {
        source: 'input-showcase/showcases/input-showcase-22/input-showcase-22.component',
      },
      {
        source: 'input-showcase/showcases/input-showcase-23/input-showcase-23.component',
      }
    ],
    api: {},
    templates: [
      {
        item: {
          name: 'templateValid',
          description: 'input.template.templatevalid'
        }
      },
      {
        item: {
          name: 'templateErrors',
          description: 'input.template.templateerrors'
        }
      }
    ],
    styles: [
      {
        item: {
          class: 'ddr-input',
          description: 'input.styles.input'
        }
      },
      {
        item: {
          class: 'ddr-input__input-container',
          description: 'input.styles.container'
        }
      },
      {
        item: {
          class: 'ddr-input__input-container--inline',
          description: 'input.styles.container.inline'
        }
      },
      {
        item: {
          class: 'ddr-input__input-container__label',
          description: 'input.styles.container.label'
        }
      },
      {
        item: {
          class: 'ddr-input__input-container__label--inline',
          description: 'input.styles.container.label.inline'
        }
      },
      {
        item: {
          class: 'ddr-input__input-container__label--transparent',
          description: 'input.styles.container.label.transparent'
        }
      },

      {
        item: {
          class: 'ddr-input__input-container__input',
          description: 'input.styles.container.input'
        }
      },
      {
        item: {
          class: 'ddr-input__input-container__input--border',
          description: 'input.styles.container.input.border'
        }
      },
      {
        item: {
          class: 'ddr-input__input-container__input--without-border',
          description: 'input.styles.container.input.without.border'
        }
      },
      {
        item: {
          class: 'ddr-input__input-container__input--small',
          description: 'input.styles.container.input.small'
        }
      },
      {
        item: {
          class: 'ddr-input__input-container__input--medium',
          description: 'input.styles.container.input.medium'
        }
      },
      {
        item: {
          class: 'ddr-input__input-container__input--large',
          description: 'input.styles.container.input.large'
        }
      },
      {
        item: {
          class: 'ddr-input__input-container__input--inline',
          description: 'input.styles.container.input.inline'
        }
      },
      {
        item: {
          class: 'ddr-input__input-container__input--disabled',
          description: 'input.styles.container.input.disabled'
        }
      },
      {
        item: {
          class: 'ddr-input__input-container__input--transparent',
          description: 'input.styles.container.input.transparent'
        }
      },
      {
        item: {
          class: 'ddr-input__input-container__input--border-transparent',
          description: 'input.styles.container.input.border.transparent'
        }
      },
    ]
  }

}
