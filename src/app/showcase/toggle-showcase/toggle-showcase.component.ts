import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { ToggleShowcase1Component } from './showcases/toggle-showcase-1/toggle-showcase-1.component';
import { ToggleShowcase2Component } from './showcases/toggle-showcase-2/toggle-showcase-2.component';
import { ToggleShowcase3Component } from './showcases/toggle-showcase-3/toggle-showcase-3.component';
import { ToggleShowcase4Component } from './showcases/toggle-showcase-4/toggle-showcase-4.component';
import { ToggleShowcase5Component } from './showcases/toggle-showcase-5/toggle-showcase-5.component';
import { ToggleShowcase6Component } from './showcases/toggle-showcase-6/toggle-showcase-6.component';
import { ToggleShowcase10Component } from './showcases/toggle-showcase-10/toggle-showcase-10.component';
import { ToggleShowcase7Component } from './showcases/toggle-showcase-7/toggle-showcase-7.component';
import { ToggleShowcase8Component } from './showcases/toggle-showcase-8/toggle-showcase-8.component';
import { ToggleShowcase9Component } from './showcases/toggle-showcase-9/toggle-showcase-9.component';
import { Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'toggle-showcase',
  templateUrl: './toggle-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    ToggleShowcase1Component,
    ToggleShowcase2Component,
    ToggleShowcase3Component,
    ToggleShowcase4Component,
    ToggleShowcase5Component,
    ToggleShowcase6Component,
    ToggleShowcase7Component,
    ToggleShowcase8Component,
    ToggleShowcase9Component,
    ToggleShowcase10Component,
    DdrTranslatePipe
  ]
})
export class ToggleShowcaseComponent {

  public documentation: Documentation = {
    accessibility: [
      {
        item: {
          feature: "ariaLabel",
          description: 'toggle.accessibility.1'
        }
      },
      {
        item: {
          feature: "aria-expanded",
          description: 'toggle.accessibility.2'
        }
      },
    ],
    examples: [
      {
        source: 'toggle-showcase/showcases/toggle-showcase-1/toggle-showcase-1.component',
      },
      {
        source: 'toggle-showcase/showcases/toggle-showcase-2/toggle-showcase-2.component',
      },
      {
        source: 'toggle-showcase/showcases/toggle-showcase-3/toggle-showcase-3.component',
      },
      {
        source: 'toggle-showcase/showcases/toggle-showcase-4/toggle-showcase-4.component',
      },
      {
        source: 'toggle-showcase/showcases/toggle-showcase-5/toggle-showcase-5.component',
      },
      {
        source: 'toggle-showcase/showcases/toggle-showcase-6/toggle-showcase-6.component',
      },
      {
        source: 'toggle-showcase/showcases/toggle-showcase-7/toggle-showcase-7.component',
      },
      {
        source: 'toggle-showcase/showcases/toggle-showcase-8/toggle-showcase-8.component',
      },
      {
        source: 'toggle-showcase/showcases/toggle-showcase-9/toggle-showcase-9.component',
      },
      {
        source: 'toggle-showcase/showcases/toggle-showcase-10/toggle-showcase-10.component',
      }
    ],
    api: {},
    styles: [
      {
        item: {
          class: 'ddr-toggle',
          description: 'toggle.style'
        }
      },
      {
        item: {
          class: 'ddr-toggle--inline',
          description: 'toggle.style.inline'
        }
      },
      {
        item: {
          class: 'ddr-toggle__label',
          description: 'toggle.style.label'
        }
      },
      {
        item: {
          class: 'ddr-toggle__label--inline',
          description: 'toggle.style.label.inline'
        }
      },
      {
        item: {
          class: 'ddr-toggle__button',
          description: 'toggle.style.button'
        }
      },
      {
        item: {
          class: 'ddr-toggle__button--on',
          description: 'toggle.style.button.on'
        }
      },
      {
        item: {
          class: 'ddr-toggle__button--off',
          description: 'toggle.style.button.off'
        }
      },
      {
        item: {
          class: 'ddr-toggle__button--small',
          description: 'toggle.style.button.small'
        }
      },
      {
        item: {
          class: 'ddr-toggle__button--medium',
          description: 'toggle.style.button.medium'
        }
      },
      {
        item: {
          class: 'ddr-toggle__button--large',
          description: 'toggle.style.button.large'
        }
      },
    ]
  }

}
