import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { CLASSES, Documentation } from '../base-showcase/bean/documentation';
import { LanguageSwitchShowcase1Component } from './showcases/language-switch-showcase-1/language-switch-showcase-1.component';
import { LanguageSwitchShowcase2Component } from './showcases/language-switch-showcase-2/language-switch-showcase-2.component';
import { LanguageSwitchShowcase3Component } from './showcases/language-switch-showcase-3/language-switch-showcase-3.component';
import { LanguageSwitchShowcase4Component } from './showcases/language-switch-showcase-4/language-switch-showcase-4.component';

@Component({
  selector: 'language-switch-showcase',
  templateUrl: './language-switch-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    DdrTranslatePipe,
    LanguageSwitchShowcase1Component,
    LanguageSwitchShowcase2Component,
    LanguageSwitchShowcase3Component,
    LanguageSwitchShowcase4Component
  ],
})
export class LanguageSwitchShowcaseComponent {

  public documentation: Documentation = {
    examples: [
      {
        source: 'language-switch-showcase/showcases/language-switch-showcase-1/language-switch-showcase-1.component',
      },
      {
        source: 'language-switch-showcase/showcases/language-switch-showcase-2/language-switch-showcase-2.component',
        classes: [CLASSES['DdrSelectItem']]
      },
      {
        source: 'language-switch-showcase/showcases/language-switch-showcase-3/language-switch-showcase-3.component',
      },
      {
        source: 'language-switch-showcase/showcases/language-switch-showcase-4/language-switch-showcase-4.component',
        classes: [CLASSES['DdrSelectItem']]
      }
    ],
    api: {},
    styles: [
      {
        item: {
          class: 'ddr-language-switch',
          description: 'language.switch.style'
        }
      }
    ]
  }

}
