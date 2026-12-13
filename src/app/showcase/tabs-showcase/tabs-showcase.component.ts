import { Component } from '@angular/core';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { TabsShowcase1Component } from './showcases/tabs-showcase-1/tabs-showcase-1.component';
import { TabsShowcase2Component } from './showcases/tabs-showcase-2/tabs-showcase-2.component';
import { TabsShowcase3Component } from './showcases/tabs-showcase-3/tabs-showcase-3.component';
import { TabsShowcase4Component } from './showcases/tabs-showcase-4/tabs-showcase-4.component';
import { TabsShowcase5Component } from './showcases/tabs-showcase-5/tabs-showcase-5.component';
import { Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'tabs-showcase',
  templateUrl: './tabs-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    DdrTranslatePipe,
    TabsShowcase1Component,
    TabsShowcase2Component,
    TabsShowcase3Component,
    TabsShowcase4Component,
    TabsShowcase5Component
  ]
})
export class TabsShowcaseComponent {

  public documentation: Documentation = {
    examples: [
      {
        source: 'tabs-showcase/showcases/tabs-showcase-1/tabs-showcase-1.component',
      },
      {
        source: 'tabs-showcase/showcases/tabs-showcase-2/tabs-showcase-2.component',
      },
      {
        source: 'tabs-showcase/showcases/tabs-showcase-3/tabs-showcase-3.component',
      },
      {
        source: 'tabs-showcase/showcases/tabs-showcase-4/tabs-showcase-4.component',
      },
      {
        source: 'tabs-showcase/showcases/tabs-showcase-5/tabs-showcase-5.component',
      }
    ],
    api: {
      selector: ['ddr-tabs', 'ddr-tab-item'],
      inputs: [
        {
          name: 'titleTab',
          component: 'ddr-tab-item',
          description: 'tabs.input.titleTab'
        },
        {
          name: 'icon',
          component: 'ddr-tab-item',
          description: 'tabs.input.icon'
        },
        {
          name: 'counter',
          component: 'ddr-tab-item',
          description: 'tabs.input.counter'
        }
      ]
    },
    templates: [
      {
        item: {
          name: 'tabContent',
          description: 'tabs.template.tabcontent',
          component: 'ddr-tab-item'
        }
      }
    ],
    styles: [
      {
        item: {
          class: 'ddr-tabs',
          description: 'tabs.style.tabs'
        }
      },
      {
        item: {
          class: 'ddr-tabs__title',
          description: 'tabs.style.title'
        }
      },
      {
        item: {
          class: 'ddr-tabs__title--selected',
          description: 'tabs.style.title.selected'
        }
      },
      {
        item: {
          class: 'ddr-tabs--vertical',
          description: 'tabs.style.vertical'
        }
      },
      {
        item: {
          class: 'ddr-tabs__titles',
          description: 'tabs.style.titles'
        }
      },
      {
        item: {
          class: 'ddr-tabs__counter',
          description: 'tabs.style.counter'
        }
      },
      {
        item: {
          class: 'ddr-tabs__content',
          description: 'tabs.style.content'
        }
      }
    ]
  }
  
}
