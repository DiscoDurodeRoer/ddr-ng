import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { DropdownShowcase1Component } from './showcases/dropdown-showcase-1/dropdown-showcase-1.component';
import { DropdownShowcase10Component } from './showcases/dropdown-showcase-10/dropdown-showcase-10.component';
import { DropdownShowcase11Component } from './showcases/dropdown-showcase-11/dropdown-showcase-11.component';
import { DropdownShowcase12Component } from './showcases/dropdown-showcase-12/dropdown-showcase-12.component';
import { DropdownShowcase13Component } from './showcases/dropdown-showcase-13/dropdown-showcase-13.component';
import { DropdownShowcase14Component } from './showcases/dropdown-showcase-14/dropdown-showcase-14.component';
import { DropdownShowcase15Component } from './showcases/dropdown-showcase-15/dropdown-showcase-15.component';
import { DropdownShowcase16Component } from './showcases/dropdown-showcase-16/dropdown-showcase-16.component';
import { DropdownShowcase17Component } from './showcases/dropdown-showcase-17/dropdown-showcase-17.component';
import { DropdownShowcase2Component } from './showcases/dropdown-showcase-2/dropdown-showcase-2.component';
import { DropdownShowcase3Component } from './showcases/dropdown-showcase-3/dropdown-showcase-3.component';
import { DropdownShowcase4Component } from './showcases/dropdown-showcase-4/dropdown-showcase-4.component';
import { DropdownShowcase5Component } from './showcases/dropdown-showcase-5/dropdown-showcase-5.component';
import { DropdownShowcase6Component } from './showcases/dropdown-showcase-6/dropdown-showcase-6.component';
import { DropdownShowcase7Component } from './showcases/dropdown-showcase-7/dropdown-showcase-7.component';
import { DropdownShowcase8Component } from './showcases/dropdown-showcase-8/dropdown-showcase-8.component';
import { DropdownShowcase9Component } from './showcases/dropdown-showcase-9/dropdown-showcase-9.component';
import { DropdownShowcase18Component } from './showcases/dropdown-showcase-18/dropdown-showcase-18.component';
import { DropdownShowcase19Component } from './showcases/dropdown-showcase-19/dropdown-showcase-19.component';
import { DropdownShowcase20Component } from './showcases/dropdown-showcase-20/dropdown-showcase-20.component';
import { DropdownShowcase21Component } from './showcases/dropdown-showcase-21/dropdown-showcase-21.component';
import { DropdownShowcase22Component } from './showcases/dropdown-showcase-22/dropdown-showcase-22.component';
import { DropdownShowcase23Component } from './showcases/dropdown-showcase-23/dropdown-showcase-23.component';
import { DropdownShowcase24Component } from './showcases/dropdown-showcase-24/dropdown-showcase-24.component';
import { DropdownShowcase25Component } from './showcases/dropdown-showcase-25/dropdown-showcase-25.component';
import { DropdownShowcase26Component } from './showcases/dropdown-showcase-26/dropdown-showcase-26.component';
import { CLASSES, Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'dropdown-showcase',
  templateUrl: './dropdown-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    DropdownShowcase1Component,
    DropdownShowcase2Component,
    DropdownShowcase3Component,
    DropdownShowcase4Component,
    DropdownShowcase5Component,
    DropdownShowcase6Component,
    DropdownShowcase7Component,
    DropdownShowcase8Component,
    DropdownShowcase9Component,
    DropdownShowcase10Component,
    DropdownShowcase11Component,
    DropdownShowcase12Component,
    DropdownShowcase13Component,
    DropdownShowcase14Component,
    DropdownShowcase15Component,
    DropdownShowcase16Component,
    DropdownShowcase17Component,
    DropdownShowcase18Component,
    DropdownShowcase19Component,
    DropdownShowcase20Component,
    DropdownShowcase21Component,
    DropdownShowcase22Component,
    DropdownShowcase23Component,
    DropdownShowcase24Component,
    DropdownShowcase25Component,
    DropdownShowcase26Component,
    DdrTranslatePipe,
  ]
})
export class DropdownShowcaseComponent {

  public documentation: Documentation = {
    accessibility: [
      {
        item: {
          feature: "ariaLabel",
          description: 'dropdown.accessibility.1'
        }
      },
    ],
    examples: [
      {
        source: 'dropdown-showcase/showcases/dropdown-showcase-1/dropdown-showcase-1.component',
        classes: [
          CLASSES['DdrSelectItem'],
        ]
      },
      {
        source: 'dropdown-showcase/showcases/dropdown-showcase-2/dropdown-showcase-2.component',
        classes: [
          CLASSES['DdrSelectItem'],
        ]
      },
      {
        source: 'dropdown-showcase/showcases/dropdown-showcase-3/dropdown-showcase-3.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-showcase/showcases/dropdown-showcase-4/dropdown-showcase-4.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-showcase/showcases/dropdown-showcase-5/dropdown-showcase-5.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-showcase/showcases/dropdown-showcase-6/dropdown-showcase-6.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-showcase/showcases/dropdown-showcase-7/dropdown-showcase-7.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-showcase/showcases/dropdown-showcase-8/dropdown-showcase-8.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-showcase/showcases/dropdown-showcase-9/dropdown-showcase-9.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-showcase/showcases/dropdown-showcase-10/dropdown-showcase-10.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-showcase/showcases/dropdown-showcase-11/dropdown-showcase-11.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-showcase/showcases/dropdown-showcase-12/dropdown-showcase-12.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-showcase/showcases/dropdown-showcase-13/dropdown-showcase-13.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-showcase/showcases/dropdown-showcase-14/dropdown-showcase-14.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-showcase/showcases/dropdown-showcase-15/dropdown-showcase-15.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-showcase/showcases/dropdown-showcase-16/dropdown-showcase-16.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-showcase/showcases/dropdown-showcase-17/dropdown-showcase-17.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-showcase/showcases/dropdown-showcase-18/dropdown-showcase-18.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-showcase/showcases/dropdown-showcase-19/dropdown-showcase-19.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-showcase/showcases/dropdown-showcase-20/dropdown-showcase-20.component',
        classes: [
          CLASSES['DdrSelectItem']
        ]
      },
      {
        source: 'dropdown-showcase/showcases/dropdown-showcase-21/dropdown-showcase-21.component',
        classes: [
          CLASSES['DdrSelectItem']
        ]
      },
      {
        source: 'dropdown-showcase/showcases/dropdown-showcase-22/dropdown-showcase-22.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-showcase/showcases/dropdown-showcase-23/dropdown-showcase-23.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-showcase/showcases/dropdown-showcase-24/dropdown-showcase-24.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-showcase/showcases/dropdown-showcase-25/dropdown-showcase-25.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-showcase/showcases/dropdown-showcase-26/dropdown-showcase-26.component',
      }
    ],
    api: {
      inputsOutputs: [
        {
          name: 'value',
          description: 'dropdown.value.input'
        }
      ]
    },
    templates: [
      {
        item: {
          name: 'itemTemplate',
          description: 'dropdown.template.itemtemplate'
        }
      },
      {
        item: {
          name: 'templateValid',
          description: 'dropdown.template.templatevalid'
        }
      },
      {
        item: {
          name: 'templateErrors',
          description: 'dropdown.template.templateerrors'
        }
      }
    ],
    translations: [
      {
        item: {
          name: 'dropdown.no.results',
          description: 'dropdown.translation.no.results'
        }
      }
    ],
    styles: [
      {
        item: {
          class: 'ddr-dropdown',
          description: 'dropdown.style.dropdown'
        }
      },
      {
        item: {
          class: 'ddr-dropdown--selectionable',
          description: 'dropdown.style.selectionable'
        }
      },
      {
        item: {
          class: 'ddr-dropdown__panel-items',
          description: 'dropdown.style.panel.items'
        }
      },
      {
        item: {
          class: 'ddr-dropdown__panel-items--top',
          description: 'dropdown.style.panel.items.top'
        }
      },
      {
        item: {
          class: 'ddr-dropdown__panel-items--modal',
          description: 'dropdown.style.panel.items.modal'
        }
      },
      {
        item: {
          class: 'ddr-dropdown__panel-items--search',
          description: 'dropdown.style.panel.items.search'
        }
      },
      {
        item: {
          class: 'ddr-dropdown__panel-items--search--input',
          description: 'dropdown.style.panel.items.search.input'
        }
      },
      {
        item: {
          class: 'ddr-dropdown__panel-items--no-results',
          description: 'dropdown.style.panel.items.no.results'
        }
      },
      {
        item: {
          class: 'ddr-dropdown__panel-items--no-results--no-filter',
          description: 'dropdown.style.panel.items.no.results.no.filter'
        }
      },
      {
        item: {
          class: 'ddr-dropdown__panel-items__with-filter',
          description: 'dropdown.style.panel.items.with.filter'
        }
      },
      {
        item: {
          class: 'ddr-dropdown__panel-items__item',
          description: 'dropdown.style.panel.items.item'
        }
      },
      {
        item: {
          class: 'ddr-dropdown__panel-items__item--active',
          description: 'dropdown.style.panel.items.item.active'
        }
      }
    ]
  }

}
