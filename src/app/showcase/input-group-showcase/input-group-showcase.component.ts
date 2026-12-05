import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { InputGroupShowcase1Component } from './showcases/input-group-showcase-1/input-group-showcase-1.component';
import { InputGroupShowcase10Component } from './showcases/input-group-showcase-10/input-group-showcase-10.component';
import { InputGroupShowcase11Component } from './showcases/input-group-showcase-11/input-group-showcase-11.component';
import { InputGroupShowcase12Component } from './showcases/input-group-showcase-12/input-group-showcase-12.component';
import { InputGroupShowcase2Component } from './showcases/input-group-showcase-2/input-group-showcase-2.component';
import { InputGroupShowcase3Component } from './showcases/input-group-showcase-3/input-group-showcase-3.component';
import { InputGroupShowcase4Component } from './showcases/input-group-showcase-4/input-group-showcase-4.component';
import { InputGroupShowcase5Component } from './showcases/input-group-showcase-5/input-group-showcase-5.component';
import { InputGroupShowcase6Component } from './showcases/input-group-showcase-6/input-group-showcase-6.component';
import { InputGroupShowcase7Component } from './showcases/input-group-showcase-7/input-group-showcase-7.component';
import { InputGroupShowcase8Component } from './showcases/input-group-showcase-8/input-group-showcase-8.component';
import { InputGroupShowcase9Component } from './showcases/input-group-showcase-9/input-group-showcase-9.component';
import { InputGroupShowcase13Component } from './showcases/input-group-showcase-13/input-group-showcase-13.component';
import { InputGroupShowcase14Component } from './showcases/input-group-showcase-14/input-group-showcase-14.component';
import { InputGroupShowcase15Component } from './showcases/input-group-showcase-15/input-group-showcase-15.component';
import { InputGroupShowcase16Component } from './showcases/input-group-showcase-16/input-group-showcase-16.component';
import { InputGroupShowcase17Component } from './showcases/input-group-showcase-17/input-group-showcase-17.component';
import { Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'input-group-showcase',
  templateUrl: './input-group-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    InputGroupShowcase1Component,
    InputGroupShowcase2Component,
    InputGroupShowcase3Component,
    InputGroupShowcase4Component,
    InputGroupShowcase5Component,
    InputGroupShowcase6Component,
    InputGroupShowcase7Component,
    InputGroupShowcase8Component,
    InputGroupShowcase9Component,
    InputGroupShowcase10Component,
    InputGroupShowcase11Component,
    InputGroupShowcase12Component,
    InputGroupShowcase13Component,
    InputGroupShowcase14Component,
    InputGroupShowcase15Component,
    InputGroupShowcase16Component,
    InputGroupShowcase17Component,
    DdrTranslatePipe
  ]
})
export class InputGroupShowcaseComponent {

  public documentation: Documentation = {
    accessibility: [
      {
        item: {
          feature: "ariaLabel",
          description: 'input.group.accessibility.1'
        }
      },
    ],
    examples: [
      {
        source: 'input-group-showcase/showcases/input-group-showcase-1/input-group-showcase-1.component',
      },
      {
        source: 'input-group-showcase/showcases/input-group-showcase-2/input-group-showcase-2.component',
      },
      {
        source: 'input-group-showcase/showcases/input-group-showcase-3/input-group-showcase-3.component',
      },
      {
        source: 'input-group-showcase/showcases/input-group-showcase-4/input-group-showcase-4.component',
      },
      {
        source: 'input-group-showcase/showcases/input-group-showcase-5/input-group-showcase-5.component',
      },
      {
        source: 'input-group-showcase/showcases/input-group-showcase-6/input-group-showcase-6.component',
      },
      {
        source: 'input-group-showcase/showcases/input-group-showcase-7/input-group-showcase-7.component',
      },
      {
        source: 'input-group-showcase/showcases/input-group-showcase-8/input-group-showcase-8.component',
        name: 'input.group.example.8.1'
      },
      {
        source: 'input-group-showcase/showcases/input-group-showcase-9/input-group-showcase-9.component',
      },
      {
        source: 'input-group-showcase/showcases/input-group-showcase-10/input-group-showcase-10.component',
      },
      {
        source: 'input-group-showcase/showcases/input-group-showcase-11/input-group-showcase-11.component',
      },
      {
        source: 'input-group-showcase/showcases/input-group-showcase-12/input-group-showcase-12.component',
      },
      {
        source: 'input-group-showcase/showcases/input-group-showcase-13/input-group-showcase-13.component',
      },
      {
        source: 'input-group-showcase/showcases/input-group-showcase-14/input-group-showcase-14.component',
      },
      {
        source: 'input-group-showcase/showcases/input-group-showcase-15/input-group-showcase-15.component',
      },
      {
        source: 'input-group-showcase/showcases/input-group-showcase-16/input-group-showcase-16.component',
      },
      {
        source: 'input-group-showcase/showcases/input-group-showcase-17/input-group-showcase-17.component',
      }
    ],
    api: {
      inputs: [
        {
          name: 'ariaLabel',
          description: 'input.group.aria.label'
        }
      ]
    },
    templates: [
      {
        item: {
          name: 'templateValid',
          description: 'input.group.template.templatevalid'
        }
      },
      {
        item: {
          name: 'templateErrors',
          description: 'input.group.template.templateerrors'
        }
      }
    ],
    styles: [
      {
        item: {
          class: 'ddr-input-group',
          description: 'input.group.style'
        }
      },
      {
        item: {
          class: 'ddr-input-group__input',
          description: 'input.group.style.input'
        }
      },
      {
        item: {
          class: 'ddr-input-group__button',
          description: 'input.group.style.button'
        }
      },
      {
        item: {
          class: 'ddr-input-group__button--is-valid',
          description: 'input.group.style.button.is.valid'
        }
      },
      {
        item: {
          class: 'ddr-input-group__button--is-invalid',
          description: 'input.group.style.button.is.invalid'
        }
      },
    ]
  }

}
