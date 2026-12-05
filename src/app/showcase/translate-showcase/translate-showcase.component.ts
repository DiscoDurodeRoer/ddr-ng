import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { TranslateShowcase1Component } from './showcases/translate-showcase-1/translate-showcase-1.component';
import { TranslateShowcase2Component } from './showcases/translate-showcase-2/translate-showcase-2.component';
import { Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'translate-showcase',
  templateUrl: './translate-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    TranslateShowcase1Component,
    TranslateShowcase2Component,
    DdrTranslatePipe
  ]
})
export class TranslateShowcaseComponent {

  public documentation: Documentation = {
    examples: [
      {
        source: 'translate-showcase/showcases/translate-showcase-1/translate-showcase-1.component',
      },
      {
        source: 'translate-showcase/showcases/translate-showcase-2/translate-showcase-2.component',
      }
    ],
    service: {
      name: 'DdrTranslateService',
      methods: [
        {
          item: {
            name: 'getData',
            description: 'translate.method.getdata'
          }
        },
        {
          item: {
            name: 'getTranslate',
            description: 'translate.method.gettranslate'
          }
        }
      ]
    }
  }

}
