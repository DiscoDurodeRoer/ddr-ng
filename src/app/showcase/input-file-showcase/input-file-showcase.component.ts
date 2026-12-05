import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { InputFileShowcase1Component } from './showcases/input-file-showcase-1/input-file-showcase-1.component';
import { InputFileShowcase2Component } from './showcases/input-file-showcase-2/input-file-showcase-2.component';
import { InputFileShowcase3Component } from './showcases/input-file-showcase-3/input-file-showcase-3.component';
import { InputFileShowcase4Component } from './showcases/input-file-showcase-4/input-file-showcase-4.component';
import { InputFileShowcase5Component } from './showcases/input-file-showcase-5/input-file-showcase-5.component';
import { InputFileShowcase6Component } from './showcases/input-file-showcase-6/input-file-showcase-6.component';
import { InputFileShowcase7Component } from './showcases/input-file-showcase-7/input-file-showcase-7.component'; import { InputFileShowcase10Component } from './showcases/input-file-showcase-10/input-file-showcase-10.component';
import { InputFileShowcase11Component } from './showcases/input-file-showcase-11/input-file-showcase-11.component';
import { InputFileShowcase8Component } from './showcases/input-file-showcase-8/input-file-showcase-8.component';
import { InputFileShowcase9Component } from './showcases/input-file-showcase-9/input-file-showcase-9.component';
import { CLASSES, Documentation } from '../base-showcase/bean/documentation';
;

@Component({
  selector: 'input-file-showcase',
  templateUrl: './input-file-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    InputFileShowcase1Component,
    InputFileShowcase2Component,
    InputFileShowcase3Component,
    InputFileShowcase4Component,
    InputFileShowcase5Component,
    InputFileShowcase6Component,
    InputFileShowcase7Component,
    InputFileShowcase8Component,
    InputFileShowcase9Component,
    InputFileShowcase10Component,
    InputFileShowcase11Component,
    DdrTranslatePipe
  ]
})
export class InputFileShowcaseComponent {

  public documentation: Documentation = {
    accessibility: [
      {
        item: {
          feature: "ariaLabel",
          description: 'input.file.accessibility.1'
        }
      },
    ],
    examples: [
      {
        source: 'input-file-showcase/showcases/input-file-showcase-1/input-file-showcase-1.component',
        classes: [
          CLASSES['DdrFileHandle']
        ]
      },
      {
        source: 'input-file-showcase/showcases/input-file-showcase-2/input-file-showcase-2.component',
        classes: [
          CLASSES['DdrFileHandle']
        ]
      },
      {
        source: 'input-file-showcase/showcases/input-file-showcase-3/input-file-showcase-3.component',
        classes: [
          CLASSES['DdrFileHandle']
        ]
      },
      {
        source: 'input-file-showcase/showcases/input-file-showcase-4/input-file-showcase-4.component',
        classes: [
          CLASSES['DdrFileHandle']
        ]
      },
      {
        source: 'input-file-showcase/showcases/input-file-showcase-5/input-file-showcase-5.component',
        classes: [
          CLASSES['DdrFileHandle']
        ]
      },
      {
        source: 'input-file-showcase/showcases/input-file-showcase-6/input-file-showcase-6.component',
        classes: [
          CLASSES['DdrFileHandle']
        ]
      },
      {
        source: 'input-file-showcase/showcases/input-file-showcase-7/input-file-showcase-7.component',
        classes: [
          CLASSES['DdrFileHandle']
        ]
      },
      {
        source: 'input-file-showcase/showcases/input-file-showcase-8/input-file-showcase-8.component',
      },
      {
        source: 'input-file-showcase/showcases/input-file-showcase-9/input-file-showcase-9.component',
      },
      {
        source: 'input-file-showcase/showcases/input-file-showcase-10/input-file-showcase-10.component',
      },
      {
        source: 'input-file-showcase/showcases/input-file-showcase-11/input-file-showcase-11.component',
      }
    ],
    api: {},
    styles: [
      {
        item: {
          class: 'ddr-input-file',
          description: 'input.file.style.file'
        }
      }
    ]
  }

}
