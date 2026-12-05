import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { CheckboxBinaryShowcase1Component } from './showcases/checkbox-binary-showcase-1/checkbox-binary-showcase-1.component';
import { CheckboxBinaryShowcase2Component } from './showcases/checkbox-binary-showcase-2/checkbox-binary-showcase-2.component';
import { CheckboxBinaryShowcase3Component } from './showcases/checkbox-binary-showcase-3/checkbox-binary-showcase-3.component';
import { CheckboxBinaryShowcase4Component } from './showcases/checkbox-binary-showcase-4/checkbox-binary-showcase-4.component';
import { CheckboxBinaryShowcase5Component } from './showcases/checkbox-binary-showcase-5/checkbox-binary-showcase-5.component';
import { CheckboxBinaryShowcase6Component } from './showcases/checkbox-binary-showcase-6/checkbox-binary-showcase-6.component';
import { CheckboxBinaryShowcase7Component } from './showcases/checkbox-binary-showcase-7/checkbox-binary-showcase-7.component';
import { Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'checkbox-binary-showcase',
  templateUrl: './checkbox-binary-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    CheckboxBinaryShowcase1Component,
    CheckboxBinaryShowcase2Component,
    CheckboxBinaryShowcase3Component,
    CheckboxBinaryShowcase4Component,
    CheckboxBinaryShowcase5Component,
    CheckboxBinaryShowcase6Component,
    CheckboxBinaryShowcase7Component,
    DdrTranslatePipe
  ]
})
export class CheckboxBinaryShowcaseComponent {

  public documentation: Documentation = {
    examples: [
      {
        source: 'checkbox-binary-showcase/showcases/checkbox-binary-showcase-1/checkbox-binary-showcase-1.component',
      },
      {
        source: 'checkbox-binary-showcase/showcases/checkbox-binary-showcase-2/checkbox-binary-showcase-2.component',
      },
      {
        source: 'checkbox-binary-showcase/showcases/checkbox-binary-showcase-3/checkbox-binary-showcase-3.component',
      },
      {
        source: 'checkbox-binary-showcase/showcases/checkbox-binary-showcase-4/checkbox-binary-showcase-4.component',
      },
      {
        source: 'checkbox-binary-showcase/showcases/checkbox-binary-showcase-5/checkbox-binary-showcase-5.component',
      },
      {
        source: 'checkbox-binary-showcase/showcases/checkbox-binary-showcase-6/checkbox-binary-showcase-6.component',
      },
      {
        source: 'checkbox-binary-showcase/showcases/checkbox-binary-showcase-7/checkbox-binary-showcase-7.component',
      }
    ],
    api: {},
    styles: [
      {
        item: {
          class: 'ddr-checkbox-binary',
          description: 'checkbox.binary.style.binary'
        }
      }
    ]
  }

}
