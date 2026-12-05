import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { LoadIframeShowcase1Component } from './showcases/load-iframe-showcase-1/load-iframe-showcase-1.component';
import { Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'load-iframe-showcase',
  templateUrl: './load-iframe-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    LoadIframeShowcase1Component,
    DdrTranslatePipe
  ]
})
export class LoadIframeShowcaseComponent {

  public documentation: Documentation = {
    examples: [
      {
        source: 'load-iframe-showcase/showcases/load-iframe-showcase-1/load-iframe-showcase-1.component',
      }
    ],
    api: {
      selector: 'ddrLoadIframe',
      outputs: [
        {
          name: 'loadIframe',
          description: 'load.iframe.output.loadiframe'
        }
      ]
    },
  }

}
