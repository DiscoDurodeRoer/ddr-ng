import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { SafeShowcase1Component } from './showcases/safe-showcase-1/safe-showcase-1.component';
import { SafeShowcase2Component } from './showcases/safe-showcase-2/safe-showcase-2.component';
import { SafeShowcase3Component } from './showcases/safe-showcase-3/safe-showcase-3.component';
import { SafeShowcase4Component } from './showcases/safe-showcase-4/safe-showcase-4.component';
import { Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'safe-showcase',
  templateUrl: './safe-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    SafeShowcase1Component,
    SafeShowcase2Component,
    SafeShowcase3Component,
    SafeShowcase4Component,
    DdrTranslatePipe
  ],
})
export class SafeShowcaseComponent {

  public documentation: Documentation = {
    examples: [
      {
        source: 'safe-showcase/showcases/safe-showcase-1/safe-showcase-1.component',
      },
      {
        source: 'safe-showcase/showcases/safe-showcase-2/safe-showcase-2.component',
      },
      {
        source: 'safe-showcase/showcases/safe-showcase-3/safe-showcase-3.component',
      },
      {
        source: 'safe-showcase/showcases/safe-showcase-4/safe-showcase-4.component',
      }
    ],
    params: [
      {
        item: {
          name: 'value',
          description: 'safe.param.value',
          required: true,
          type: 'any'
        }
      },
      {
        item: {
          name: 'type',
          description: 'safe.param.type',
          required: false,
          type: 'DdrSafeType',
          default: 'html',
          values: "'html' | 'style' | 'url' | 'resourceUrl'"
        }
      }
    ]
  }

}