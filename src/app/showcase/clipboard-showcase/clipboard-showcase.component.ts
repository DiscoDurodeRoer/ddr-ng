import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { ClipboardShowcase1Component } from './showcases/clipboard-showcase-1/clipboard-showcase-1.component';
import { ClipboardShowcase2Component } from './showcases/clipboard-showcase-2/clipboard-showcase-2.component';
import { Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'clipboard-showcase',
  templateUrl: './clipboard-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    ClipboardShowcase1Component,
    ClipboardShowcase2Component,
    DdrTranslatePipe
  ]
})
export class ClipboardShowcaseComponent {

  public documentation: Documentation = {
    examples: [
      {
        source: 'clipboard-showcase/showcases/clipboard-showcase-1/clipboard-showcase-1.component',
      },
      {
        source: 'clipboard-showcase/showcases/clipboard-showcase-2/clipboard-showcase-2.component',
      }
    ],
    api: {
      selector: 'ddrClipboard',
      inputs: [
        {
          name: 'clipboard',
          description: 'clipboard.input.clipboard'
        },
        {
          name: 'clipboardTrigger',
          description: 'clipboard.input.clipboardtrigger'
        }
      ]
    },
  }

}
