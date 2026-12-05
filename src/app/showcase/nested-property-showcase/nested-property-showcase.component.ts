import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { NestedPropertyShowcase1Component } from './showcases/nested-property-showcase-1/nested-property-showcase-1.component';
import { NestedPropertyShowcase2Component } from './showcases/nested-property-showcase-2/nested-property-showcase-2.component';
import { NestedPropertyShowcase3Component } from './showcases/nested-property-showcase-3/nested-property-showcase-3.component';
import { NestedPropertyShowcase4Component } from './showcases/nested-property-showcase-4/nested-property-showcase-4.component';
import { NestedPropertyShowcase5Component } from './showcases/nested-property-showcase-5/nested-property-showcase-5.component';
import { NestedPropertyShowcase6Component } from './showcases/nested-property-showcase-6/nested-property-showcase-6.component';
import { NestedPropertyShowcase7Component } from './showcases/nested-property-showcase-7/nested-property-showcase-7.component';
import { Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'nested-property-showcase',
  templateUrl: './nested-property-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    NestedPropertyShowcase1Component,
    NestedPropertyShowcase2Component,
    NestedPropertyShowcase3Component,
    NestedPropertyShowcase4Component,
    NestedPropertyShowcase5Component,
    NestedPropertyShowcase6Component,
    NestedPropertyShowcase7Component,
    DdrTranslatePipe
  ]
})
export class NestedPropertyShowcaseComponent {

  public documentation: Documentation = {
    examples: [
      {
        source: 'nested-property-showcase/showcases/nested-property-showcase-1/nested-property-showcase-1.component',
      },
      {
        source: 'nested-property-showcase/showcases/nested-property-showcase-2/nested-property-showcase-2.component',
      },
      {
        source: 'nested-property-showcase/showcases/nested-property-showcase-3/nested-property-showcase-3.component',
      },
      {
        source: 'nested-property-showcase/showcases/nested-property-showcase-4/nested-property-showcase-4.component',
      },
      {
        source: 'nested-property-showcase/showcases/nested-property-showcase-5/nested-property-showcase-5.component',
      },
      {
        source: 'nested-property-showcase/showcases/nested-property-showcase-6/nested-property-showcase-6.component',
      },
      {
        source: 'nested-property-showcase/showcases/nested-property-showcase-7/nested-property-showcase-7.component',
      }
    ],
    params: [
      {
        item: {
          name: 'object',
          description: 'nested.property.param.object',
          required: true,
          type: 'any'
        }
      },
      {
        item: {
          name: 'path',
          description: 'nested.property.param.path',
          required: true,
          type: 'string'
        }
      }
    ]
  }

}
