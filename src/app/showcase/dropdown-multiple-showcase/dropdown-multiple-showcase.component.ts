import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { DropdownMultipleShowcase1Component } from './showcases/dropdown-multiple-showcase-1/dropdown-multiple-showcase-1.component';
import { DropdownMultipleShowcase10Component } from './showcases/dropdown-multiple-showcase-10/dropdown-multiple-showcase-10.component';
import { DropdownMultipleShowcase11Component } from './showcases/dropdown-multiple-showcase-11/dropdown-multiple-showcase-11.component';
import { DropdownMultipleShowcase12Component } from './showcases/dropdown-multiple-showcase-12/dropdown-multiple-showcase-12.component';
import { DropdownMultipleShowcase13Component } from './showcases/dropdown-multiple-showcase-13/dropdown-multiple-showcase-13.component';
import { DropdownMultipleShowcase14Component } from './showcases/dropdown-multiple-showcase-14/dropdown-multiple-showcase-14.component';
import { DropdownMultipleShowcase15Component } from './showcases/dropdown-multiple-showcase-15/dropdown-multiple-showcase-15.component';
import { DropdownMultipleShowcase2Component } from './showcases/dropdown-multiple-showcase-2/dropdown-multiple-showcase-2.component';
import { DropdownMultipleShowcase3Component } from './showcases/dropdown-multiple-showcase-3/dropdown-multiple-showcase-3.component';
import { DropdownMultipleShowcase4Component } from './showcases/dropdown-multiple-showcase-4/dropdown-multiple-showcase-4.component';
import { DropdownMultipleShowcase5Component } from './showcases/dropdown-multiple-showcase-5/dropdown-multiple-showcase-5.component';
import { DropdownMultipleShowcase6Component } from './showcases/dropdown-multiple-showcase-6/dropdown-multiple-showcase-6.component';
import { DropdownMultipleShowcase7Component } from './showcases/dropdown-multiple-showcase-7/dropdown-multiple-showcase-7.component';
import { DropdownMultipleShowcase8Component } from './showcases/dropdown-multiple-showcase-8/dropdown-multiple-showcase-8.component';
import { DropdownMultipleShowcase9Component } from './showcases/dropdown-multiple-showcase-9/dropdown-multiple-showcase-9.component';
import { DropdownMultipleShowcase18Component } from './showcases/dropdown-multiple-showcase-18/dropdown-multiple-showcase-18.component';
import { DropdownMultipleShowcase19Component } from './showcases/dropdown-multiple-showcase-19/dropdown-multiple-showcase-19.component';
import { DropdownMultipleShowcase20Component } from './showcases/dropdown-multiple-showcase-20/dropdown-multiple-showcase-20.component';
import { DropdownMultipleShowcase21Component } from './showcases/dropdown-multiple-showcase-21/dropdown-multiple-showcase-21.component';
import { DropdownMultipleShowcase22Component } from './showcases/dropdown-multiple-showcase-22/dropdown-multiple-showcase-22.component';
import { DropdownMultipleShowcase23Component } from './showcases/dropdown-multiple-showcase-23/dropdown-multiple-showcase-23.component';
import { DropdownMultipleShowcase24Component } from './showcases/dropdown-multiple-showcase-24/dropdown-multiple-showcase-24.component';
import { DropdownMultipleShowcase16Component } from './showcases/dropdown-multiple-showcase-16/dropdown-multiple-showcase-16.component';
import { DropdownMultipleShowcase17Component } from './showcases/dropdown-multiple-showcase-17/dropdown-multiple-showcase-17.component';
import { CLASSES, Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'dropdown-multiple-showcase',
  templateUrl: './dropdown-multiple-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    DropdownMultipleShowcase1Component,
    DropdownMultipleShowcase2Component,
    DropdownMultipleShowcase3Component,
    DropdownMultipleShowcase4Component,
    DropdownMultipleShowcase5Component,
    DropdownMultipleShowcase6Component,
    DropdownMultipleShowcase7Component,
    DropdownMultipleShowcase8Component,
    DropdownMultipleShowcase9Component,
    DropdownMultipleShowcase10Component,
    DropdownMultipleShowcase11Component,
    DropdownMultipleShowcase12Component,
    DropdownMultipleShowcase13Component,
    DropdownMultipleShowcase14Component,
    DropdownMultipleShowcase15Component,
    DropdownMultipleShowcase16Component,
    DropdownMultipleShowcase17Component,
    DropdownMultipleShowcase18Component,
    DropdownMultipleShowcase19Component,
    DropdownMultipleShowcase20Component,
    DropdownMultipleShowcase21Component,
    DropdownMultipleShowcase22Component,
    DropdownMultipleShowcase23Component,
    DropdownMultipleShowcase24Component,
    DdrTranslatePipe
  ]
})
export class DropdownMultipleShowcaseComponent {

  public documentation: Documentation = {
    accessibility: [
      {
        item: {
          feature: "ariaLabel",
          description: 'dropdown.multiple.accessibility.1'
        }
      },
    ],
    examples: [
      {
        source: 'dropdown-multiple-showcase/showcases/dropdown-multiple-showcase-1/dropdown-multiple-showcase-1.component',
        classes: [
          CLASSES['DdrSelectItem']
        ]
      },
      {
        source: 'dropdown-multiple-showcase/showcases/dropdown-multiple-showcase-2/dropdown-multiple-showcase-2.component',
        classes: [
          CLASSES['DdrSelectItem']
        ]
      },
      {
        source: 'dropdown-multiple-showcase/showcases/dropdown-multiple-showcase-3/dropdown-multiple-showcase-3.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-multiple-showcase/showcases/dropdown-multiple-showcase-4/dropdown-multiple-showcase-4.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-multiple-showcase/showcases/dropdown-multiple-showcase-5/dropdown-multiple-showcase-5.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-multiple-showcase/showcases/dropdown-multiple-showcase-6/dropdown-multiple-showcase-6.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-multiple-showcase/showcases/dropdown-multiple-showcase-7/dropdown-multiple-showcase-7.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-multiple-showcase/showcases/dropdown-multiple-showcase-8/dropdown-multiple-showcase-8.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-multiple-showcase/showcases/dropdown-multiple-showcase-9/dropdown-multiple-showcase-9.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-multiple-showcase/showcases/dropdown-multiple-showcase-10/dropdown-multiple-showcase-10.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-multiple-showcase/showcases/dropdown-multiple-showcase-11/dropdown-multiple-showcase-11.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-multiple-showcase/showcases/dropdown-multiple-showcase-12/dropdown-multiple-showcase-12.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-multiple-showcase/showcases/dropdown-multiple-showcase-13/dropdown-multiple-showcase-13.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-multiple-showcase/showcases/dropdown-multiple-showcase-14/dropdown-multiple-showcase-14.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-multiple-showcase/showcases/dropdown-multiple-showcase-15/dropdown-multiple-showcase-15.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-multiple-showcase/showcases/dropdown-multiple-showcase-16/dropdown-multiple-showcase-16.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-multiple-showcase/showcases/dropdown-multiple-showcase-17/dropdown-multiple-showcase-17.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-multiple-showcase/showcases/dropdown-multiple-showcase-18/dropdown-multiple-showcase-18.component',
        classes: [
          CLASSES['DdrSelectItem']
        ]
      },
      {
        source: 'dropdown-multiple-showcase/showcases/dropdown-multiple-showcase-19/dropdown-multiple-showcase-19.component',
        classes: [
          CLASSES['DdrSelectItem']
        ]
      },
      {
        source: 'dropdown-multiple-showcase/showcases/dropdown-multiple-showcase-20/dropdown-multiple-showcase-20.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-multiple-showcase/showcases/dropdown-multiple-showcase-21/dropdown-multiple-showcase-21.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-multiple-showcase/showcases/dropdown-multiple-showcase-22/dropdown-multiple-showcase-22.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-multiple-showcase/showcases/dropdown-multiple-showcase-23/dropdown-multiple-showcase-23.component',
        classes: [
          CLASSES['DdrSelectItem'],
          CLASSES['ProgrammingLanguage']
        ]
      },
      {
        source: 'dropdown-multiple-showcase/showcases/dropdown-multiple-showcase-24/dropdown-multiple-showcase-24.component',
      }
    ],
    api: {},
    templates: [
      {
        item: {
          name: 'itemTemplate',
          description: 'dropdown.multiple.template.itemtemplate'
        }
      },
      {
        item: {
          name: 'templateValid',
          description: 'dropdown.multiple.template.templatevalid'
        }
      },
      {
        item: {
          name: 'templateErrors',
          description: 'dropdown.multiple.template.templateerrors'
        }
      }
    ],
    translations: [
      {
        item: {
          name: 'dropdown.multiple.no.results',
          description: 'dropdown.multiple.translation.no.results'
        }
      }
    ],
    // classes: [
    //   CLASSES['DdrSelectItem'],
    //   CLASSES['ProgrammingLanguage']
    // ],
    styles: [
      {
        item: {
          class: 'ddr-dropdown-multiple',
          description: 'dropdown.multiple.style.dropdown'
        }
      }
    ]
  }

}
