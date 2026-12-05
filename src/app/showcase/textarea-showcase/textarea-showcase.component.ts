import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { TextareaShowcase1Component } from './showcases/textarea-showcase-1/textarea-showcase-1.component';
import { TextareaShowcase2Component } from './showcases/textarea-showcase-2/textarea-showcase-2.component';
import { TextareaShowcase3Component } from './showcases/textarea-showcase-3/textarea-showcase-3.component';
import { TextareaShowcase4Component } from './showcases/textarea-showcase-4/textarea-showcase-4.component';
import { TextareaShowcase5Component } from './showcases/textarea-showcase-5/textarea-showcase-5.component';
import { TextareaShowcase6Component } from './showcases/textarea-showcase-6/textarea-showcase-6.component';
import { TextareaShowcase7Component } from './showcases/textarea-showcase-7/textarea-showcase-7.component';
import { TextareaShowcase8Component } from './showcases/textarea-showcase-8/textarea-showcase-8.component';
import { TextareaShowcase9Component } from './showcases/textarea-showcase-9/textarea-showcase-9.component';
import { TextareaShowcase10Component } from './showcases/textarea-showcase-10/textarea-showcase-10.component';
import { TextareaShowcase11Component } from './showcases/textarea-showcase-11/textarea-showcase-11.component';
import { TextareaShowcase12Component } from './showcases/textarea-showcase-12/textarea-showcase-12.component';
import { TextareaShowcase13Component } from './showcases/textarea-showcase-13/textarea-showcase-13.component';
import { TextareaShowcase14Component } from './showcases/textarea-showcase-14/textarea-showcase-14.component';
import { TextareaShowcase15Component } from './showcases/textarea-showcase-15/textarea-showcase-15.component';
import { TextareaShowcase16Component } from './showcases/textarea-showcase-16/textarea-showcase-16.component';
import { TextareaShowcase17Component } from './showcases/textarea-showcase-17/textarea-showcase-17.component';
import { Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'textarea-showcase',
  templateUrl: './textarea-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    TextareaShowcase1Component,
    TextareaShowcase2Component,
    TextareaShowcase3Component,
    TextareaShowcase4Component,
    TextareaShowcase5Component,
    TextareaShowcase6Component,
    TextareaShowcase7Component,
    TextareaShowcase8Component,
    TextareaShowcase9Component,
    TextareaShowcase10Component,
    TextareaShowcase11Component,
    TextareaShowcase12Component,
    TextareaShowcase13Component,
    TextareaShowcase14Component,
    TextareaShowcase15Component,
    TextareaShowcase16Component,
    TextareaShowcase17Component,
    DdrTranslatePipe,
  ]
})
export class TextareaShowcaseComponent {

  public documentation: Documentation = {
    accessibility: [
      {
        item: {
          feature: "label",
          description: 'textarea.accessibility.1'
        }
      },
      {
        item: {
          feature: "ariaLabel",
          description: 'textarea.accessibility.2'
        }
      },
    ],
    examples: [
      {
        source: 'textarea-showcase/showcases/textarea-showcase-1/textarea-showcase-1.component',
      },
      {
        source: 'textarea-showcase/showcases/textarea-showcase-2/textarea-showcase-2.component',
      },
      {
        source: 'textarea-showcase/showcases/textarea-showcase-3/textarea-showcase-3.component',
      },
      {
        source: 'textarea-showcase/showcases/textarea-showcase-4/textarea-showcase-4.component',
      },
      {
        source: 'textarea-showcase/showcases/textarea-showcase-5/textarea-showcase-5.component',
      },
      {
        source: 'textarea-showcase/showcases/textarea-showcase-6/textarea-showcase-6.component',
      },
      {
        source: 'textarea-showcase/showcases/textarea-showcase-7/textarea-showcase-7.component',
      },
      {
        source: 'textarea-showcase/showcases/textarea-showcase-8/textarea-showcase-8.component',
      },
      {
        source: 'textarea-showcase/showcases/textarea-showcase-9/textarea-showcase-9.component',
      },
      {
        source: 'textarea-showcase/showcases/textarea-showcase-10/textarea-showcase-10.component',
      },
      {
        source: 'textarea-showcase/showcases/textarea-showcase-11/textarea-showcase-11.component',
      },
      {
        source: 'textarea-showcase/showcases/textarea-showcase-12/textarea-showcase-12.component',
      },
      {
        source: 'textarea-showcase/showcases/textarea-showcase-13/textarea-showcase-13.component',
      },
      {
        source: 'textarea-showcase/showcases/textarea-showcase-14/textarea-showcase-14.component',
      },
      {
        source: 'textarea-showcase/showcases/textarea-showcase-15/textarea-showcase-15.component',
      },
      {
        source: 'textarea-showcase/showcases/textarea-showcase-16/textarea-showcase-16.component',
      },
      {
        source: 'textarea-showcase/showcases/textarea-showcase-17/textarea-showcase-17.component',
      }
    ],
    api: {},
    templates: [
      {
        item: {
          name: 'templateValid',
          description: 'textarea.template.templatevalid'
        }
      },
      {
        item: {
          name: 'templateErrors',
          description: 'textarea.template.templateerrors'
        }
      }
    ],
    styles: [
      {
        item: {
          class: 'ddr-textarea',
          description: 'textarea.style'
        }
      },
      {
        item: {
          class: 'ddr-textarea__label',
          description: 'textarea.style.label'
        }
      },
      {
        item: {
          class: 'ddr-textarea__label--inline',
          description: 'textarea.style.label.inline'
        }
      },
      {
        item: {
          class: 'ddr-textarea__label--inline',
          description: 'textarea.style.label.inline'
        }
      },
      {
        item: {
          class: 'ddr-textarea__textarea',
          description: 'textarea.style.textarea'
        }
      },
      {
        item: {
          class: 'ddr-textarea__textarea--inline',
          description: 'textarea.style.textarea.inline'
        }
      },
    ]
  }

}
