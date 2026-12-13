import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { Documentation } from '../base-showcase/bean/documentation';
import { InputEmailShowcase1Component } from './showcases/input-email-showcase-1/input-email-showcase-1.component';
import { InputEmailShowcase2Component } from './showcases/input-email-showcase-2/input-email-showcase-2.component';
import { InputEmailShowcase3Component } from './showcases/input-email-showcase-3/input-email-showcase-3.component';
import { InputEmailShowcase4Component } from './showcases/input-email-showcase-4/input-email-showcase-4.component';
import { InputEmailShowcase5Component } from './showcases/input-email-showcase-5/input-email-showcase-5.component';
import { InputEmailShowcase6Component } from './showcases/input-email-showcase-6/input-email-showcase-6.component';
import { InputEmailShowcase7Component } from './showcases/input-email-showcase-7/input-email-showcase-7.component';
import { InputEmailShowcase8Component } from './showcases/input-email-showcase-8/input-email-showcase-8.component';
import { InputEmailShowcase9Component } from './showcases/input-email-showcase-9/input-email-showcase-9.component';

@Component({
  selector: 'input-email-showcase',
  templateUrl: './input-email-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    InputEmailShowcase1Component,
    InputEmailShowcase2Component,
    InputEmailShowcase3Component,
    InputEmailShowcase4Component,
    InputEmailShowcase5Component,
    InputEmailShowcase6Component,
    InputEmailShowcase7Component,
    InputEmailShowcase8Component,
    InputEmailShowcase9Component,
    DdrTranslatePipe
  ]
})
export class InputEmailShowcaseComponent {

  public documentation: Documentation = {
    accessibility: [
      {
        item: {
          feature: 'type="email"',
          description: 'input.email.accessibility.1'
        }
      },
      {
        item: {
          feature: 'autocomplete',
          description: 'input.email.accessibility.2'
        }
      },
      {
        item: {
          feature: 'aria-invalid / aria-describedby',
          description: 'input.email.accessibility.3'
        }
      },
      {
        item: {
          feature: 'ariaLabel',
          description: 'input.email.accessibility.4'
        }
      },
    ],
    examples: [
      {
        source: 'input-email-showcase/showcases/input-email-showcase-1/input-email-showcase-1.component',
      },
      {
        source: 'input-email-showcase/showcases/input-email-showcase-2/input-email-showcase-2.component',
      },
      {
        source: 'input-email-showcase/showcases/input-email-showcase-3/input-email-showcase-3.component',
      },
      {
        source: 'input-email-showcase/showcases/input-email-showcase-4/input-email-showcase-4.component',
      },
      {
        source: 'input-email-showcase/showcases/input-email-showcase-5/input-email-showcase-5.component',
      },
      {
        source: 'input-email-showcase/showcases/input-email-showcase-6/input-email-showcase-6.component',
      },
      {
        source: 'input-email-showcase/showcases/input-email-showcase-7/input-email-showcase-7.component',
      },
      {
        source: 'input-email-showcase/showcases/input-email-showcase-8/input-email-showcase-8.component',
      },
      {
        source: 'input-email-showcase/showcases/input-email-showcase-9/input-email-showcase-9.component',
      },
    ],
    api: {},
    templates: [
      {
        item: {
          name: 'templateValid',
          description: 'input.email.template.templatevalid'
        }
      },
      {
        item: {
          name: 'templateErrors',
          description: 'input.email.template.templateerrors'
        }
      }
    ],
    styles: [
      {
        item: {
          class: 'ddr-input-email',
          description: 'input.email.style'
        }
      },
      {
        item: {
          class: 'ddr-input-email__input',
          description: 'input.email.style.input'
        }
      }
    ]
  }

}
