import { Component } from '@angular/core';
import { Documentation } from '../base-showcase/bean/documentation';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { PaginatorShowcase1Component } from './showcases/paginator-showcase-1/paginator-showcase-1.component';
import { PaginatorShowcase2Component } from './showcases/paginator-showcase-2/paginator-showcase-2.component';
import { PaginatorShowcase3Component } from './showcases/paginator-showcase-3/paginator-showcase-3.component';
import { PaginatorShowcase4Component } from './showcases/paginator-showcase-4/paginator-showcase-4.component';
import { PaginatorShowcase5Component } from './showcases/paginator-showcase-5/paginator-showcase-5.component';
import { PaginatorShowcase6Component } from './showcases/paginator-showcase-6/paginator-showcase-6.component';
import { PaginatorShowcase7Component } from './showcases/paginator-showcase-7/paginator-showcase-7.component';
import { PaginatorShowcase10Component } from './showcases/paginator-showcase-10/paginator-showcase-10.component';
import { PaginatorShowcase11Component } from './showcases/paginator-showcase-11/paginator-showcase-11.component';
import { PaginatorShowcase8Component } from './showcases/paginator-showcase-8/paginator-showcase-8.component';
import { PaginatorShowcase9Component } from './showcases/paginator-showcase-9/paginator-showcase-9.component';
import { PaginatorShowcase12Component } from './showcases/paginator-showcase-12/paginator-showcase-12.component';
import { PaginatorShowcase13Component } from './showcases/paginator-showcase-13/paginator-showcase-13.component';
import { PaginatorShowcase14Component } from './showcases/paginator-showcase-14/paginator-showcase-14.component';
import { PaginatorShowcase15Component } from './showcases/paginator-showcase-15/paginator-showcase-15.component';

@Component({
  selector: 'app-paginator-showcase',
  templateUrl: './paginator-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    DdrTranslatePipe,
    PaginatorShowcase1Component,
    PaginatorShowcase2Component,
    PaginatorShowcase3Component,
    PaginatorShowcase4Component,
    PaginatorShowcase5Component,
    PaginatorShowcase6Component,
    PaginatorShowcase7Component,
    PaginatorShowcase8Component,
    PaginatorShowcase9Component,
    PaginatorShowcase10Component,
    PaginatorShowcase11Component,
    PaginatorShowcase12Component,
    PaginatorShowcase13Component,
    PaginatorShowcase14Component,
    PaginatorShowcase15Component,
  ]
})
export class PaginatorShowcaseComponent {

  public documentation: Documentation = {
    examples: [
      {
        source: 'paginator-showcase/showcases/paginator-showcase-1/paginator-showcase-1.component',
      },
      {
        source: 'paginator-showcase/showcases/paginator-showcase-2/paginator-showcase-2.component',
      },
      {
        source: 'paginator-showcase/showcases/paginator-showcase-3/paginator-showcase-3.component',
      },
      {
        source: 'paginator-showcase/showcases/paginator-showcase-4/paginator-showcase-4.component',
      },
      {
        source: 'paginator-showcase/showcases/paginator-showcase-5/paginator-showcase-5.component',
      },
      {
        source: 'paginator-showcase/showcases/paginator-showcase-6/paginator-showcase-6.component',
      },
      {
        source: 'paginator-showcase/showcases/paginator-showcase-7/paginator-showcase-7.component',
      },
      {
        source: 'paginator-showcase/showcases/paginator-showcase-8/paginator-showcase-8.component',
      },
      {
        source: 'paginator-showcase/showcases/paginator-showcase-9/paginator-showcase-9.component',
      },
      {
        source: 'paginator-showcase/showcases/paginator-showcase-10/paginator-showcase-10.component',
      },
      {
        source: 'paginator-showcase/showcases/paginator-showcase-11/paginator-showcase-11.component',
      },
      {
        source: 'paginator-showcase/showcases/paginator-showcase-12/paginator-showcase-12.component',
      },
      {
        source: 'paginator-showcase/showcases/paginator-showcase-13/paginator-showcase-13.component',
      },
      {
        source: 'paginator-showcase/showcases/paginator-showcase-14/paginator-showcase-14.component',
      },
      {
        source: 'paginator-showcase/showcases/paginator-showcase-15/paginator-showcase-15.component',
      }
    ],
    api: {
      inputs: [
        {
          name: 'labelPrevious',
          description: 'paginator.input.labelprevious'
        }
      ]
    },
    translations: [
      {
        item: {
          name: 'paginator.previous',
          description: 'paginator.translation.labelprevious'
        }
      },
      {
        item: {
          name: 'paginator.next',
          description: 'paginator.translation.labelnext'
        }
      },
      {
        item: {
          name: 'paginator.of',
          description: 'paginator.translation.labelof'
        }
      },
      {
        item: {
          name: 'paginator.pagesize',
          description: 'paginator.translation.labelpagesize'
        }
      },
      {
        item: {
          name: 'paginator.go.to.page',
          description: 'paginator.translation.labelgotopage'
        }
      },
      {
        item: {
          name: 'paginator.button.go.to.page',
          description: 'paginator.translation.labelbuttongotopage'
        }
      },
      {
        item: {
          name: 'paginator.items',
          description: 'paginator.translation.labelitems'
        }
      }
    ],
    styles: [
      {
        item: {
          class: 'ddr-paginator',
          description: 'paginator.styles.container'
        }
      },
      {
        item: {
          class: 'ddr-paginator--center',
          description: 'paginator.styles.center'
        }
      },
      {
        item: {
          class: 'ddr-paginator--left',
          description: 'paginator.styles.left'
        }
      },
      {
        item: {
          class: 'ddr-paginator--right',
          description: 'paginator.styles.right'
        }
      },
      {
        item: {
          class: 'ddr-paginator__summary',
          description: 'paginator.styles.summary'
        }
      },
      {
        item: {
          class: 'ddr-paginator__buttons',
          description: 'paginator.styles.buttons'
        }
      },
      {
        item: {
          class: 'ddr-paginator__gotopage',
          description: 'paginator.styles.gotopage'
        }
      },
      {
        item: {
          class: 'ddr-paginator__pagesize',
          description: 'paginator.styles.pagesize'
        }
      },
    ]
  }
}
