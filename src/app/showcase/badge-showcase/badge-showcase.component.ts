import {
  Component,
  ViewEncapsulation,
} from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { BadgeShowcase1Component } from './showcases/badge-showcase-1/badge-showcase-1.component';
import { BadgeShowcase2Component } from './showcases/badge-showcase-2/badge-showcase-2.component';
import { BadgeShowcase3Component } from './showcases/badge-showcase-3/badge-showcase-3.component';
import { BadgeShowcase4Component } from './showcases/badge-showcase-4/badge-showcase-4.component';
import { BadgeShowcase5Component } from './showcases/badge-showcase-5/badge-showcase-5.component';
import { BadgeShowcase6Component } from './showcases/badge-showcase-6/badge-showcase-6.component';
import { BadgeShowcase7Component } from './showcases/badge-showcase-7/badge-showcase-7.component';
import { Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'badge-showcase',
  templateUrl: './badge-showcase.component.html',
  encapsulation: ViewEncapsulation.None,
  imports: [
    BaseShowcaseComponent,
    BadgeShowcase1Component,
    BadgeShowcase2Component,
    BadgeShowcase3Component,
    BadgeShowcase4Component,
    BadgeShowcase5Component,
    BadgeShowcase6Component,
    BadgeShowcase7Component,
    DdrTranslatePipe
  ]
})
export class BadgeShowcaseComponent {

  public documentation: Documentation = {
    examples: [
      {
        source: 'badge-showcase/showcases/badge-showcase-1/badge-showcase-1.component',
      },
      {
        source: 'badge-showcase/showcases/badge-showcase-2/badge-showcase-2.component',
      },
      {
        source: 'badge-showcase/showcases/badge-showcase-3/badge-showcase-3.component',
      },
      {
        source: 'badge-showcase/showcases/badge-showcase-4/badge-showcase-4.component',
      },
      {
        source: 'badge-showcase/showcases/badge-showcase-5/badge-showcase-5.component',
      },
      {
        source: 'badge-showcase/showcases/badge-showcase-6/badge-showcase-6.component',
      },
      {
        source: 'badge-showcase/showcases/badge-showcase-7/badge-showcase-7.component',
      }
    ],
    api: {},
    templates: [
      {
        item: {
          name: 'templateContent',
          description: 'badge.template.template'
        }
      }
    ],
    styles: [
      {
        item: {
          class: 'ddr-badge',
          description: 'badge.style.badge'
        }
      },
      {
        item: {
          class: 'ddr-badge--clickable',
          description: 'badge.style.clickable'
        }
      },
      {
        item: {
          class: 'ddr-badge--info',
          description: 'badge.style.info'
        }
      },
      {
        item: {
          class: 'ddr-badge--danger',
          description: 'badge.style.danger'
        }
      },
      {
        item: {
          class: 'ddr-badge--warning',
          description: 'badge.style.warning'
        }
      },
      {
        item: {
          class: 'ddr-badge--success',
          description: 'badge.style.success'
        }
      },
      {
        item: {
          class: 'ddr-badge--small',
          description: 'badge.style.small'
        }
      },
      {
        item: {
          class: 'ddr-badge--medium',
          description: 'badge.style.medium'
        }
      },
      {
        item: {
          class: 'ddr-badge--large',
          description: 'badge.style.large'
        }
      }
    ]
  }

}
