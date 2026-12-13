import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { SpinnerBlockShowcase1Component } from './showcases/spinner-block-showcase-1/spinner-block-showcase-1.component';
import { SpinnerBlockShowcase2Component } from './showcases/spinner-block-showcase-2/spinner-block-showcase-2.component';
import { SpinnerBlockShowcase3Component } from './showcases/spinner-block-showcase-3/spinner-block-showcase-3.component';
import { SpinnerBlockShowcase4Component } from './showcases/spinner-block-showcase-4/spinner-block-showcase-4.component';
import { Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'spinner-block',
  templateUrl: './spinner-block-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    SpinnerBlockShowcase1Component,
    SpinnerBlockShowcase2Component,
    SpinnerBlockShowcase3Component,
    SpinnerBlockShowcase4Component,
    DdrTranslatePipe
  ]
})
export class SpinnerBlockComponent {

  public documentation: Documentation = {
    examples: [
      {
        source: 'spinner-block-showcase/showcases/spinner-block-showcase-1/spinner-block-showcase-1.component',
      },
      {
        source: 'spinner-block-showcase/showcases/spinner-block-showcase-2/spinner-block-showcase-2.component',
      },
      {
        source: 'spinner-block-showcase/showcases/spinner-block-showcase-3/spinner-block-showcase-3.component',
      },
      {
        source: 'spinner-block-showcase/showcases/spinner-block-showcase-4/spinner-block-showcase-4.component',
      }
    ],
    api: {
      selector: 'ddrSpinnerBlock',
      inputs: [
        {
          name: 'spinnerShow',
          description: 'spinner.block.spinnershow'
        },
        {
          name: 'spinnerPathImg',
          description: 'spinner.block.spinnerpathimg'
        },
        {
          name: 'spinnerLabel',
          description: 'spinner.block.spinnerlabel'
        },
        {
          name: 'spinnerSize',
          description: 'spinner.block.spinnersize'
        }
      ]
    },
    styles: [
      {
        item: {
          class: 'ddr-spinner-block',
          description: 'spinner.block.style.host'
        }
      },
      {
        item: {
          class: 'ddr-spinner-block--relative',
          description: 'spinner.block.style.host.relative'
        }
      },
      {
        item: {
          class: 'ddr-spinner',
          description: 'spinner.style'
        }
      },
      {
        item: {
          class: 'ddr-spinner--overlay-embedded',
          description: 'spinner.style.overlay.embedded'
        }
      },
      {
        item: {
          class: 'ddr-spinner--overlay-embedded__spinner-embedded',
          description: 'spinner.style.overlay.spinner.embedded'
        }
      },
      {
        item: {
          class: 'ddr-spinner__spinner-default',
          description: 'spinner.style.spinner.default'
        }
      }
    ]
  }

}