import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { TreeShowcase1Component } from './showcases/tree-showcase-1/tree-showcase-1.component';
import { TreeShowcase10Component } from './showcases/tree-showcase-10/tree-showcase-10.component';
import { TreeShowcase11Component } from './showcases/tree-showcase-11/tree-showcase-11.component';
import { TreeShowcase12Component } from './showcases/tree-showcase-12/tree-showcase-12.component';
import { TreeShowcase2Component } from './showcases/tree-showcase-2/tree-showcase-2.component';
import { TreeShowcase3Component } from './showcases/tree-showcase-3/tree-showcase-3.component';
import { TreeShowcase4Component } from './showcases/tree-showcase-4/tree-showcase-4.component';
import { TreeShowcase5Component } from './showcases/tree-showcase-5/tree-showcase-5.component';
import { TreeShowcase6Component } from './showcases/tree-showcase-6/tree-showcase-6.component';
import { TreeShowcase7Component } from './showcases/tree-showcase-7/tree-showcase-7.component';
import { TreeShowcase8Component } from './showcases/tree-showcase-8/tree-showcase-8.component';
import { TreeShowcase9Component } from './showcases/tree-showcase-9/tree-showcase-9.component';
import { CLASSES, Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'tree-showcase',
  templateUrl: './tree-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    TreeShowcase1Component,
    TreeShowcase2Component,
    TreeShowcase3Component,
    TreeShowcase4Component,
    TreeShowcase5Component,
    TreeShowcase6Component,
    TreeShowcase7Component,
    TreeShowcase8Component,
    TreeShowcase9Component,
    TreeShowcase10Component,
    TreeShowcase11Component,
    TreeShowcase12Component,
    DdrTranslatePipe
  ]
})
export class TreeShowcaseComponent {

  public documentation: Documentation = {
    examples: [
      {
        source: 'tree-showcase/showcases/tree-showcase-1/tree-showcase-1.component',
        classes: [
          CLASSES['DdrTreeNode'],
          CLASSES['TreeData']
        ]
      },
      {
        source: 'tree-showcase/showcases/tree-showcase-2/tree-showcase-2.component',
        classes: [
          CLASSES['DdrTreeNode'],
          CLASSES['TreeData']
        ]
      },
      {
        source: 'tree-showcase/showcases/tree-showcase-3/tree-showcase-3.component',
        classes: [
          CLASSES['DdrTreeNode'],
          CLASSES['TreeData']
        ]
      },
      {
        source: 'tree-showcase/showcases/tree-showcase-4/tree-showcase-4.component',
        classes: [
          CLASSES['DdrTreeNode'],
          CLASSES['TreeData']
        ]
      },
      {
        source: 'tree-showcase/showcases/tree-showcase-5/tree-showcase-5.component',
        classes: [
          CLASSES['DdrTreeNode'],
          CLASSES['TreeData']
        ]
      },
      {
        source: 'tree-showcase/showcases/tree-showcase-6/tree-showcase-6.component',
        classes: [
          CLASSES['DdrTreeNode'],
          CLASSES['TreeData']
        ]
      },
      {
        source: 'tree-showcase/showcases/tree-showcase-7/tree-showcase-7.component',
        classes: [
          CLASSES['DdrTreeNode'],
          CLASSES['TreeData']
        ]
      },
      {
        source: 'tree-showcase/showcases/tree-showcase-8/tree-showcase-8.component',
        classes: [
          CLASSES['DdrTreeNode'],
          CLASSES['TreeData']
        ]
      },
      {
        source: 'tree-showcase/showcases/tree-showcase-9/tree-showcase-9.component',
      },
      {
        source: 'tree-showcase/showcases/tree-showcase-10/tree-showcase-10.component',
        classes: [
          CLASSES['DdrTreeNode'],
          CLASSES['TreeData']
        ]
      },
      {
        source: 'tree-showcase/showcases/tree-showcase-11/tree-showcase-11.component',
        classes: [
          CLASSES['DdrTreeNode'],
          CLASSES['TreeData']
        ]
      },
      {
        source: 'tree-showcase/showcases/tree-showcase-12/tree-showcase-12.component',
        classes: [
          CLASSES['TreeData']
        ]
      }
    ],
    api: {},
    templates: [
      {
        item: {
          name: 'templateNode',
          description: 'tree.template.templatenode'
        }
      }
    ],
    translations: [
      {
        item: {
          name: 'tree.no.data',
          description: 'tree.translation.no.data'
        }
      }
    ],
    styles: [
      {
        item: {
          class: 'ddr-tree',
          description: 'tree.style.tree'
        }
      },
      {
        item: {
          class: 'ddr-tree--transparent',
          description: 'tree.style.tree.transparent'
        }
      },
      {
        item: {
          class: 'ddr-tree__no-data',
          description: 'tree.style.no.data'
        }
      },
      {
        item: {
          class: 'ddr-tree__container',
          description: 'tree.style.container'
        }
      },
      {
        item: {
          class: 'ddr-tree__container__node',
          description: 'tree.style.container.node'
        }
      },
      {
        item: {
          class: 'ddr-tree__container__node__content',
          description: 'tree.style.container.node.content'
        }
      },
      {
        item: {
          class: 'ddr-tree__container__node__content__icon',
          description: 'tree.style.container.node.content.icon'
        }
      },
      {
        item: {
          class: 'ddr-tree__container__node__content__text',
          description: 'tree.style.container.node.content.text'
        }
      },
      {
        item: {
          class: 'ddr-tree__container__node__content__custom',
          description: 'tree.style.container.node.content.custom'
        }
      },
      {
        item: {
          class: 'ddr-tree__container__node__actions',
          description: 'tree.style.container.node.actions'
        }
      },
    ]
  }

}
