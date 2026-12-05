import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { PaginatorPipeShowcase1Component } from './showcases/paginator-pipe-showcase-1/paginator-pipe-showcase-1.component';
import { PaginatorPipeShowcase2Component } from './showcases/paginator-pipe-showcase-2/paginator-pipe-showcase-2.component';
import { PaginatorPipeShowcase3Component } from './showcases/paginator-pipe-showcase-3/paginator-pipe-showcase-3.component';
import { Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'app-paginator-pipe-showcase',
  templateUrl: './paginator-pipe-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    DdrTranslatePipe,
    PaginatorPipeShowcase1Component,
    PaginatorPipeShowcase2Component,
    PaginatorPipeShowcase3Component
  ]
})
export class PaginatorPipeShowcaseComponent {

  public documentation: Documentation = {
    examples: [
      {
        source: 'paginator-pipe-showcase/showcases/paginator-pipe-showcase-1/paginator-pipe-showcase-1.component',
      },
      {
        source: 'paginator-pipe-showcase/showcases/paginator-pipe-showcase-2/paginator-pipe-showcase-2.component',
      },
      {
        source: 'paginator-pipe-showcase/showcases/paginator-pipe-showcase-3/paginator-pipe-showcase-3.component',
      }
    ],
    params: [
      {
        item: {
          name: 'items',
          description: 'paginator.pipe.params.items',
          required: true,
          type: 'any[] | null | undefined'
        }
      },
      {
        item: {
          name: 'page',
          description: 'paginator.pipe.params.page',
          required: true,
          type: 'number'
        }
      },
      {
        item: {
          name: 'pageSize',
          description: 'paginator.pipe.params.pagesize',
          required: true,
          type: 'number'
        }
      },
      {
        item: {
          name: 'startZero',
          description: 'paginator.pipe.params.startzero',
          required: false,
          type: 'boolean',
          default: 'false'
        }
      }
    ]
  }

}
