import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { NoDataShowcase1Component } from './showcases/no-data-showcase-1/no-data-showcase-1.component';
import { Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'no-data-showcase',
  templateUrl: './no-data-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    DdrTranslatePipe,
    NoDataShowcase1Component
  ],
})
export class NoDataShowcaseComponent {

  public documentation: Documentation = {
    examples: [
      {
        source: 'no-data-showcase/showcases/no-data-showcase-1/no-data-showcase-1.component',
      }
    ],
    api: {},
    styles: [
      {
        item: {
          class: 'ddr-no-data',
          description: 'no.data.style.no.data'
        }
      },
      {
        item: {
          class: 'ddr-no-data--large',
          description: 'no.data.style.large'
        }
      },
      {
        item: {
          class: 'ddr-no-data--medium',
          description: 'no.data.style.medium'
        }
      },
      {
        item: {
          class: 'ddr-no-data--small',
          description: 'no.data.style.small'
        }
      },
      {
        item: {
          class: 'ddr-no-data__icon',
          description: 'no.data.style.icon'
        }
      },
      {
        item: {
          class: 'ddr-no-data__text',
          description: 'no.data.style.text'
        }
      },
    ]
  }

}
