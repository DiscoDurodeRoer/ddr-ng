import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { TableShowcase1Component } from './showcases/table-showcase-1/table-showcase-1.component';
import { TableShowcase10Component } from './showcases/table-showcase-10/table-showcase-10.component';
import { TableShowcase11Component } from './showcases/table-showcase-11/table-showcase-11.component';
import { TableShowcase2Component } from './showcases/table-showcase-2/table-showcase-2.component';
import { TableShowcase3Component } from './showcases/table-showcase-3/table-showcase-3.component';
import { TableShowcase4Component } from './showcases/table-showcase-4/table-showcase-4.component';
import { TableShowcase5Component } from './showcases/table-showcase-5/table-showcase-5.component';
import { TableShowcase6Component } from './showcases/table-showcase-6/table-showcase-6.component';
import { TableShowcase7Component } from './showcases/table-showcase-7/table-showcase-7.component';
import { TableShowcase8Component } from './showcases/table-showcase-8/table-showcase-8.component';
import { TableShowcase9Component } from './showcases/table-showcase-9/table-showcase-9.component';
import { CLASSES, Documentation } from '../base-showcase/bean/documentation';
import { TableShowcase12Component } from './showcases/table-showcase-12/table-showcase-12.component';
import { TableShowcase13Component } from './showcases/table-showcase-13/table-showcase-13.component';
import { TableShowcase14Component } from './showcases/table-showcase-14/table-showcase-14.component';
import { TableShowcase15Component } from './showcases/table-showcase-15/table-showcase-15.component';
import { TableShowcase16Component } from './showcases/table-showcase-16/table-showcase-16.component';
import { TableShowcase17Component } from './showcases/table-showcase-17/table-showcase-17.component';
import { TableShowcase18Component } from './showcases/table-showcase-18/table-showcase-18.component';
import { TableShowcase19Component } from './showcases/table-showcase-19/table-showcase-19.component';

@Component({
  selector: 'table-showcase',
  templateUrl: './table-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    TableShowcase1Component,
    TableShowcase2Component,
    TableShowcase3Component,
    TableShowcase4Component,
    TableShowcase5Component,
    TableShowcase6Component,
    TableShowcase7Component,
    TableShowcase8Component,
    TableShowcase9Component,
    TableShowcase10Component,
    TableShowcase11Component,
    TableShowcase12Component,
    TableShowcase13Component,
    TableShowcase14Component,
    TableShowcase15Component,
    TableShowcase16Component,
    TableShowcase17Component,
    TableShowcase18Component,
    TableShowcase19Component,
    DdrTranslatePipe,
  ]
})
export class TableShowcaseComponent {

  public documentation: Documentation = {
    examples: [
      {
        source: 'table-showcase/showcases/table-showcase-1/table-showcase-1.component',
        classes: [
          CLASSES['DdrTableCol'],
          CLASSES['DdrTableItem'],
          CLASSES['PersonTable']
        ]
      },
      {
        source: 'table-showcase/showcases/table-showcase-2/table-showcase-2.component',
        classes: [
          CLASSES['DdrTableCol'],
          CLASSES['DdrTableItem'],
          CLASSES['PersonTable']
        ]
      },
      {
        source: 'table-showcase/showcases/table-showcase-3/table-showcase-3.component',
        classes: [
          CLASSES['DdrTableCol'],
          CLASSES['DdrTableItem'],
          CLASSES['PersonTable']
        ]
      },
      {
        source: 'table-showcase/showcases/table-showcase-4/table-showcase-4.component',
        classes: [
          CLASSES['DdrTableCol'],
          CLASSES['DdrTableItem'],
          CLASSES['PersonTable']
        ]
      },
      {
        source: 'table-showcase/showcases/table-showcase-5/table-showcase-5.component',
        classes: [
          CLASSES['DdrTableCol'],
          CLASSES['DdrTableItem'],
          CLASSES['PersonTable']
        ]
      },
      {
        source: 'table-showcase/showcases/table-showcase-6/table-showcase-6.component',
        classes: [
          CLASSES['DdrTableCol'],
          CLASSES['DdrTableItem'],
          CLASSES['PersonTable']
        ]
      },
      {
        source: 'table-showcase/showcases/table-showcase-7/table-showcase-7.component',
        classes: [
          CLASSES['DdrTableCol'],
          CLASSES['DdrTableItem'],
          CLASSES['PersonTable']
        ]
      },
      {
        source: 'table-showcase/showcases/table-showcase-8/table-showcase-8.component',
        classes: [
          CLASSES['DdrTableCol'],
          CLASSES['DdrTableItem'],
          CLASSES['DdrAction'],
          CLASSES['PersonTable']
        ]
      },
      {
        source: 'table-showcase/showcases/table-showcase-9/table-showcase-9.component',
        classes: [
          CLASSES['DdrTableCol'],
          CLASSES['DdrTableItem'],
          CLASSES['PersonTable']
        ]
      },
      {
        source: 'table-showcase/showcases/table-showcase-10/table-showcase-10.component',
        classes: [
          CLASSES['DdrTableCol'],
          CLASSES['DdrTableItem'],
          CLASSES['DdrAction'],
          CLASSES['PersonTable']
        ]
      },
      {
        source: 'table-showcase/showcases/table-showcase-11/table-showcase-11.component',
        classes: [
          CLASSES['DdrTableCol'],
          CLASSES['DdrTableItem'],
          CLASSES['PersonTable']
        ]
      },
      {
        source: 'table-showcase/showcases/table-showcase-12/table-showcase-12.component',
        classes: [
          CLASSES['DdrTableCol'],
          CLASSES['DdrTableItem'],
          CLASSES['PersonTable']
        ]
      },
      {
        source: 'table-showcase/showcases/table-showcase-13/table-showcase-13.component',      
        classes: [
          CLASSES['DdrTableCol'],
          CLASSES['DdrTableItem'],
          CLASSES['PersonTable']
        ]
      },
      {
        source: 'table-showcase/showcases/table-showcase-14/table-showcase-14.component',      
        classes: [
          CLASSES['DdrTableCol'],
          CLASSES['DdrTableItem'],
          CLASSES['PersonTable']
        ]
      },
      {
        source: 'table-showcase/showcases/table-showcase-15/table-showcase-15.component',      
        classes: [
          CLASSES['DdrTableCol'],
          CLASSES['DdrTableItem'],
          CLASSES['PersonTable']
        ]
      },
      {
        source: 'table-showcase/showcases/table-showcase-16/table-showcase-16.component',
        classes: [
          CLASSES['PersonTable']
        ]
      },
      {
        source: 'table-showcase/showcases/table-showcase-17/table-showcase-17.component',
        classes: [
          CLASSES['PersonTable']
        ]
      },
      {
        source: 'table-showcase/showcases/table-showcase-18/table-showcase-18.component',
        classes: [
          CLASSES['PersonTable']
        ]
      },
      {
        source: 'table-showcase/showcases/table-showcase-19/table-showcase-19.component',
        classes: [
          CLASSES['PersonTable']
        ]
      },
    ],
    api: {
      inputs: [
        {
          name: 'optionsPageSizePagination',
          description: 'table.input.optionsrowspagination'
        },
        {
          name: 'allowSort',
          description: 'table.input.cansort'
        }
      ],
      outputs: [
        {
          name: 'changePageSize',
          description: 'table.output.changerow'
        }
      ]
    },
    templates: [
      {
        item: {
          name: 'itemTemplate',
          description: 'table.template.itemtemplate'
        }
      }
    ],
    translations: [
      {
        item: {
          name: 'table.no.results',
          description: 'table.translation.no.results'
        }
      },
      {
        item: {
          name: 'paginator.of',
          description: 'table.translation.of'
        }
      },
      {
        item: {
          name: 'paginator.items',
          description: 'table.translation.items'
        }
      },
      {
        item: {
          name: 'paginator.pagesize',
          description: 'table.translation.pagesize'
        }
      },
    ],
    styles: [
      {
        item: {
          class: 'ddr-table',
          description: 'table.style.table'
        }
      },
      {
        item: {
          class: 'ddr-table__table',
          description: 'table.style.table.table'
        }
      },
      {
        item: {
          class: 'ddr-table__table--header-row',
          description: 'table.style.header.row'
        }
      },
      {
        item: {
          class: 'ddr-table__table--header-row--checkbox',
          description: 'table.style.header.row.checkbox'
        }
      },
      {
        item: {
          class: 'ddr-table__table--header-cell',
          description: 'table.style.header.cell'
        }
      },
      {
        item: {
          class: 'ddr-table__table--header-cell--tooltip',
          description: 'table.style.header.cell.tooltip'
        }
      },
      {
        item: {
          class: 'ddr-table__table--header-cell--sort',
          description: 'table.style.header.cell.sort'
        }
      },
      {
        item: {
          class: 'ddr-table__table--body-row',
          description: 'table.style.body.row'
        }
      },
      {
        item: {
          class: 'ddr-table__table--border',
          description: 'table.style.border'
        }
      },
      {
        item: {
          class: 'ddr-table__table--body-row--hoveable',
          description: 'table.style.body.row.hoveable'
        }
      },
      {
        item: {
          class: 'ddr-table__table--body-row--checkbox',
          description: 'table.style.body.row.checkbox'
        }
      },
      {
        item: {
          class: 'ddr-table__table--body-cell',
          description: 'table.style.body.cell'
        }
      },
      {
        item: {
          class: 'ddr-table__table--body-cell--title-mobile',
          description: 'table.style.body.cell.title.mobile'
        }
      },
      {
        item: {
          class: 'ddr-table__table--body-cell--text-mobile',
          description: 'table.style.body.cell.text.mobile'
        }
      },
      {
        item: {
          class: 'ddr-table__table--body-row--actions',
          description: 'table.style.body.row.actions'
        }
      },
      {
        item: {
          class: 'ddr-table__table--foot-row',
          description: 'table.style.foot.row'
        }
      },
      {
        item: {
          class: 'ddr-table__table--foot-cell',
          description: 'table.style.foot.cell'
        }
      }
    ]
  }

}
