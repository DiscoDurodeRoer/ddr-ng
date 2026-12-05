import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { InputNumberShowcase1Component } from './showcases/input-number-showcase-1/input-number-showcase-1.component';
import { InputNumberShowcase2Component } from './showcases/input-number-showcase-2/input-number-showcase-2.component';
import { InputNumberShowcase3Component } from './showcases/input-number-showcase-3/input-number-showcase-3.component';
import { InputNumberShowcase4Component } from './showcases/input-number-showcase-4/input-number-showcase-4.component';
import { InputNumberShowcase5Component } from './showcases/input-number-showcase-5/input-number-showcase-5.component';
import { InputNumberShowcase6Component } from './showcases/input-number-showcase-6/input-number-showcase-6.component';
import { InputNumberShowcase7Component } from './showcases/input-number-showcase-7/input-number-showcase-7.component';
import { InputNumberShowcase8Component } from './showcases/input-number-showcase-8/input-number-showcase-8.component';
import { InputNumberShowcase9Component } from './showcases/input-number-showcase-9/input-number-showcase-9.component';
import { InputNumberShowcase10Component } from './showcases/input-number-showcase-10/input-number-showcase-10.component';
import { InputNumberShowcase11Component } from './showcases/input-number-showcase-11/input-number-showcase-11.component';
import { InputNumberShowcase12Component } from './showcases/input-number-showcase-12/input-number-showcase-12.component';
import { InputNumberShowcase13Component } from './showcases/input-number-showcase-13/input-number-showcase-13.component';
import { InputNumberShowcase14Component } from './showcases/input-number-showcase-14/input-number-showcase-14.component';
import { InputNumberShowcase15Component } from './showcases/input-number-showcase-15/input-number-showcase-15.component';
import { InputNumberShowcase16Component } from './showcases/input-number-showcase-16/input-number-showcase-16.component';
import { InputNumberShowcase17Component } from './showcases/input-number-showcase-17/input-number-showcase-17.component';
import { InputNumberShowcase18Component } from './showcases/input-number-showcase-18/input-number-showcase-18.component';
import { InputNumberShowcase19Component } from './showcases/input-number-showcase-19/input-number-showcase-19.component';
import { InputNumberShowcase20Component } from './showcases/input-number-showcase-20/input-number-showcase-20.component';
import { InputNumberShowcase21Component } from './showcases/input-number-showcase-21/input-number-showcase-21.component';
import { Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'app-input-number-showcase',
  templateUrl: './input-number-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    InputNumberShowcase1Component,
    InputNumberShowcase2Component,
    InputNumberShowcase3Component,
    InputNumberShowcase4Component,
    InputNumberShowcase5Component,
    InputNumberShowcase6Component,
    InputNumberShowcase7Component,
    InputNumberShowcase8Component,
    InputNumberShowcase9Component,
    InputNumberShowcase10Component,
    InputNumberShowcase11Component,
    InputNumberShowcase12Component,
    InputNumberShowcase13Component,
    InputNumberShowcase14Component,
    InputNumberShowcase15Component,
    InputNumberShowcase16Component,
    InputNumberShowcase17Component,
    InputNumberShowcase18Component,
    InputNumberShowcase19Component,
    InputNumberShowcase20Component,
    InputNumberShowcase21Component,
    DdrTranslatePipe
  ]
})
export class InputNumberShowcaseComponent {

  public documentation: Documentation = {
    accessibility: [
      {
        item: {
          feature: "ariaLabel",
          description: 'input.number.accessibility.1'
        }
      },
    ],
    examples: [
      {
        source: 'input-number-showcase/showcases/input-number-showcase-1/input-number-showcase-1.component',
      },
      {
        source: 'input-number-showcase/showcases/input-number-showcase-2/input-number-showcase-2.component',
      },
      {
        source: 'input-number-showcase/showcases/input-number-showcase-3/input-number-showcase-3.component',
      },
      {
        source: 'input-number-showcase/showcases/input-number-showcase-4/input-number-showcase-4.component',
      },
      {
        source: 'input-number-showcase/showcases/input-number-showcase-5/input-number-showcase-5.component',
      },
      {
        source: 'input-number-showcase/showcases/input-number-showcase-6/input-number-showcase-6.component',
      },
      {
        source: 'input-number-showcase/showcases/input-number-showcase-7/input-number-showcase-7.component',
      },
      {
        source: 'input-number-showcase/showcases/input-number-showcase-8/input-number-showcase-8.component',
      },
      {
        source: 'input-number-showcase/showcases/input-number-showcase-9/input-number-showcase-9.component',
      },
      {
        source: 'input-number-showcase/showcases/input-number-showcase-10/input-number-showcase-10.component',
      },
      {
        source: 'input-number-showcase/showcases/input-number-showcase-11/input-number-showcase-11.component',
      },
      {
        source: 'input-number-showcase/showcases/input-number-showcase-12/input-number-showcase-12.component',
      },
      {
        source: 'input-number-showcase/showcases/input-number-showcase-13/input-number-showcase-13.component',
      },
      {
        source: 'input-number-showcase/showcases/input-number-showcase-14/input-number-showcase-14.component',
      },
      {
        source: 'input-number-showcase/showcases/input-number-showcase-15/input-number-showcase-15.component',
      },
      {
        source: 'input-number-showcase/showcases/input-number-showcase-16/input-number-showcase-16.component',
      },
      {
        source: 'input-number-showcase/showcases/input-number-showcase-17/input-number-showcase-17.component',
      },
      {
        source: 'input-number-showcase/showcases/input-number-showcase-18/input-number-showcase-18.component',
      },
      {
        source: 'input-number-showcase/showcases/input-number-showcase-19/input-number-showcase-19.component',
      },
      {
        source: 'input-number-showcase/showcases/input-number-showcase-20/input-number-showcase-20.component',
      },
      {
        source: 'input-number-showcase/showcases/input-number-showcase-21/input-number-showcase-21.component',
      }
    ],
    api: {
      inputsOutputs: [
        {
          name: 'value',
          default: '0'
        }
      ]
    },
    templates: [
      {
        item: {
          name: 'templateValid',
          description: 'input.number.template.templatevalid'
        }
      },
      {
        item: {
          name: 'templateErrors',
          description: 'input.number.template.templateerrors'
        }
      }
    ],
    styles: [
      {
        item: {
          class: 'ddr-input-number',
          description: 'input.number.styles.container'
        }
      },
      {
        item: {
          class: 'ddr-input-number__input',
          description: 'input.number.styles.input'
        }
      }
    ]
  }

}
