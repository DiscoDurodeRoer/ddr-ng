import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { ClickOutsideShowcase1Component } from './showcases/click-outside-showcase-1/click-outside-showcase-1.component';
import { ClickOutsideShowcase2Component } from './showcases/click-outside-showcase-2/click-outside-showcase-2.component';
import { CLASSES, Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'click-outside-showcase',
  templateUrl: './click-outside-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    ClickOutsideShowcase1Component,
    ClickOutsideShowcase2Component,
    DdrTranslatePipe
  ]
})
export class ClickOutsideShowcaseComponent {

  public documentation: Documentation = {
    examples: [
      {
        source: 'click-outside-showcase/showcases/click-outside-showcase-1/click-outside-showcase-1.component',
        classes: [
          CLASSES['DdrButtonSelectable'],
          CLASSES['DdrButton']
        ]
      },
      {
        source: 'click-outside-showcase/showcases/click-outside-showcase-2/click-outside-showcase-2.component',
      }
    ],
    api: {
      selector: 'ddrClickOutside',
      inputs: [
        {
          name: 'clickOutsideDelay',
          description: 'clickoutside.input.clickoutsidedelay'
        },
        {
          name: 'clickOutsideEnabled',
          description: 'clickoutside.input.clickoutsideenabled'
        }
      ],
      outputs: [
        {
          name: 'clickOutside',
          description: 'clickoutside.output.clickoutside'
        }
      ]
    },
  }
  
}