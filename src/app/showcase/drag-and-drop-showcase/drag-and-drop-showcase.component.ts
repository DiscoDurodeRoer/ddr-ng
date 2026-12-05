import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { DragAndDropShowcase1Component } from './showcases/drag-and-drop-showcase-1/drag-and-drop-showcase-1.component';
import { DragAndDropShowcase2Component } from './showcases/drag-and-drop-showcase-2/drag-and-drop-showcase-2.component';
import { Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'drag-and-drop-showcase',
  templateUrl: './drag-and-drop-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    DragAndDropShowcase1Component,
    DragAndDropShowcase2Component,
    DdrTranslatePipe,
  ]
})
export class DragAndDropShowcaseComponent {

  public documentation: Documentation = {
    examples: [
      {
        source: 'drag-and-drop-showcase/showcases/drag-and-drop-showcase-1/drag-and-drop-showcase-1.component',
      },
      {
        source: 'drag-and-drop-showcase/showcases/drag-and-drop-showcase-2/drag-and-drop-showcase-2.component',
      }
    ],
    api: {
      selector: 'ddrDragDrop',
      inputs: [
        {
          name: 'dragDropEnabled',
          description: 'drag.drop.input.dragdropenabled'
        }
      ],
      outputs: [
        {
          name: 'dragDropFiles',
          description: 'drag.drop.output.dragdropfiles'
        }
      ]
    },
  }
  
}