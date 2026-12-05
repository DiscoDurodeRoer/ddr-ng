import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { InputPasswordShowcase1Component } from './showcases/input-password-showcase-1/input-password-showcase-1.component';
import { InputPasswordShowcase2Component } from './showcases/input-password-showcase-2/input-password-showcase-2.component';
import { InputPasswordShowcase3Component } from './showcases/input-password-showcase-3/input-password-showcase-3.component';
import { InputPasswordShowcase4Component } from './showcases/input-password-showcase-4/input-password-showcase-4.component';
import { InputPasswordShowcase5Component } from './showcases/input-password-showcase-5/input-password-showcase-5.component';
import { InputPasswordShowcase6Component } from './showcases/input-password-showcase-6/input-password-showcase-6.component';
import { InputPasswordShowcase7Component } from './showcases/input-password-showcase-7/input-password-showcase-7.component';
import { InputPasswordShowcase8Component } from './showcases/input-password-showcase-8/input-password-showcase-8.component';
import { InputPasswordShowcase9Component } from './showcases/input-password-showcase-9/input-password-showcase-9.component';
import { InputPasswordShowcase10Component } from './showcases/input-password-showcase-10/input-password-showcase-10.component';
import { InputPasswordShowcase11Component } from './showcases/input-password-showcase-11/input-password-showcase-11.component';
import { InputPasswordShowcase13Component } from './showcases/input-password-showcase-13/input-password-showcase-13.component';
import { InputPasswordShowcase14Component } from './showcases/input-password-showcase-14/input-password-showcase-14.component';
import { InputPasswordShowcase15Component } from './showcases/input-password-showcase-15/input-password-showcase-15.component';
import { InputPasswordShowcase12Component } from './showcases/input-password-showcase-12/input-password-showcase-12.component';
import { Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'input-password-showcase',
  templateUrl: './input-password-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    InputPasswordShowcase1Component,
    InputPasswordShowcase2Component,
    InputPasswordShowcase3Component,
    InputPasswordShowcase4Component,
    InputPasswordShowcase5Component,
    InputPasswordShowcase6Component,
    InputPasswordShowcase7Component,
    InputPasswordShowcase8Component,
    InputPasswordShowcase9Component,
    InputPasswordShowcase10Component,
    InputPasswordShowcase11Component,
    InputPasswordShowcase12Component,
    InputPasswordShowcase13Component,
    InputPasswordShowcase14Component,
    InputPasswordShowcase15Component,
    DdrTranslatePipe
  ]
})
export class InputPasswordShowcaseComponent {

  public documentation: Documentation = {
    accessibility: [
      {
        item: {
          feature: "ariaLabel",
          description: 'input.password.accessibility.1'
        }
      },
    ],
    examples: [
      {
        source: 'input-password-showcase/showcases/input-password-showcase-1/input-password-showcase-1.component',
      },
      {
        source: 'input-password-showcase/showcases/input-password-showcase-2/input-password-showcase-2.component',
      },
      {
        source: 'input-password-showcase/showcases/input-password-showcase-3/input-password-showcase-3.component',
      },
      {
        source: 'input-password-showcase/showcases/input-password-showcase-4/input-password-showcase-4.component',
      },
      {
        source: 'input-password-showcase/showcases/input-password-showcase-5/input-password-showcase-5.component',
      },
      {
        source: 'input-password-showcase/showcases/input-password-showcase-6/input-password-showcase-6.component',
      },
      {
        source: 'input-password-showcase/showcases/input-password-showcase-7/input-password-showcase-7.component',
      },
      {
        source: 'input-password-showcase/showcases/input-password-showcase-8/input-password-showcase-8.component',
      },
      {
        source: 'input-password-showcase/showcases/input-password-showcase-9/input-password-showcase-9.component',
      },
      {
        source: 'input-password-showcase/showcases/input-password-showcase-10/input-password-showcase-10.component',
      },
      {
        source: 'input-password-showcase/showcases/input-password-showcase-11/input-password-showcase-11.component',
      },
      {
        source: 'input-password-showcase/showcases/input-password-showcase-12/input-password-showcase-12.component',
      },
      {
        source: 'input-password-showcase/showcases/input-password-showcase-13/input-password-showcase-13.component',
      },
      {
        source: 'input-password-showcase/showcases/input-password-showcase-14/input-password-showcase-14.component',
      },
      {
        source: 'input-password-showcase/showcases/input-password-showcase-15/input-password-showcase-15.component',
      },
    ],
    api: {},
    templates: [
      {
        item: {
          name: 'templateValid',
          description: 'input.password.template.templatevalid'
        }
      },
      {
        item: {
          name: 'templateErrors',
          description: 'input.password.template.templateerrors'
        }
      }
    ],
    styles: [
      {
        item: {
          class: 'ddr-input-password',
          description: 'input.password.input'
        }
      }
    ]
  }

}
