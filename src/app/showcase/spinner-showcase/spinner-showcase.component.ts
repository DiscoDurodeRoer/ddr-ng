import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { SpinnerShowcase1Component } from './showcases/spinner-showcase-1/spinner-showcase-1.component';
import { SpinnerShowcase2Component } from './showcases/spinner-showcase-2/spinner-showcase-2.component';
import { Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'spinner-showcase',
  templateUrl: './spinner-showcase.component.html',
  styleUrl: './spinner-showcase.component.scss',
  imports: [
    BaseShowcaseComponent,
    SpinnerShowcase1Component,
    SpinnerShowcase2Component,
    DdrTranslatePipe
  ]
})
export class SpinnerShowcaseComponent {

  public documentation: Documentation = {
    accessibility: [
      {
        item: {
          feature: "role=\"status\"",
          description: 'spinner.accessibility.1'
        }
      },
      {
        item: {
          feature: "alt=\"spinner\"",
          description: 'spinner.accessibility.2'
        }
      },
    ],
    examples: [
      {
        source: 'spinner-showcase/showcases/spinner-showcase-1/spinner-showcase-1.component',
      },
      {
        source: 'spinner-showcase/showcases/spinner-showcase-2/spinner-showcase-2.component',
      },
    ],
    service: {
      name: 'DdrSpinnerService',
      methods: [
        {
          item: {
            name: 'showSpinner',
            description: 'spinner.method.showspinner'
          }
        },
        {
          item: {
            name: 'hideSpinner',
            description: 'spinner.method.hidespinner'
          }
        },
        {
          item: {
            name: 'changeSpinnerPath',
            description: 'spinner.method.changespinnerpath'
          }
        }
      ]
    },
    styles: [
      {
        item: {
          class: 'ddr-spinner',
          description: 'spinner.style'
        }
      },
      {
        item: {
          class: 'ddr-spinner--overlay',
          description: 'spinner.style.overlay'
        }
      },
      {
        item: {
          class: 'ddr-spinner--overlay__spinner',
          description: 'spinner.style.overlay.spinner'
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
