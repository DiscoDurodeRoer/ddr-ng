import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { ButtonShowcase1Component } from './showcases/button-showcase-1/button-showcase-1.component';
import { ButtonShowcase10Component } from './showcases/button-showcase-10/button-showcase-10.component';
import { ButtonShowcase11Component } from './showcases/button-showcase-11/button-showcase-11.component';
import { ButtonShowcase12Component } from './showcases/button-showcase-12/button-showcase-12.component';
import { ButtonShowcase13Component } from './showcases/button-showcase-13/button-showcase-13.component';
import { ButtonShowcase2Component } from './showcases/button-showcase-2/button-showcase-2.component';
import { ButtonShowcase3Component } from './showcases/button-showcase-3/button-showcase-3.component';
import { ButtonShowcase4Component } from './showcases/button-showcase-4/button-showcase-4.component';
import { ButtonShowcase5Component } from './showcases/button-showcase-5/button-showcase-5.component';
import { ButtonShowcase6Component } from './showcases/button-showcase-6/button-showcase-6.component';
import { ButtonShowcase7Component } from './showcases/button-showcase-7/button-showcase-7.component';
import { ButtonShowcase8Component } from './showcases/button-showcase-8/button-showcase-8.component';
import { ButtonShowcase9Component } from './showcases/button-showcase-9/button-showcase-9.component';
import { Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'button-showcase',
  templateUrl: './button-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    ButtonShowcase1Component,
    ButtonShowcase2Component,
    ButtonShowcase3Component,
    ButtonShowcase4Component,
    ButtonShowcase5Component,
    ButtonShowcase6Component,
    ButtonShowcase7Component,
    ButtonShowcase8Component,
    ButtonShowcase9Component,
    ButtonShowcase10Component,
    ButtonShowcase11Component,
    ButtonShowcase12Component,
    ButtonShowcase13Component,
    DdrTranslatePipe
  ]
})
export class ButtonShowcaseComponent {

  public documentation: Documentation = {
    accessibility: [
      {
        item: {
          feature: "ariaLabel",
          description: 'button.accessibility.1'
        }
      },
      {
        item: {
          feature: "ariaPressed",
          description: 'button.accessibility.2'
        }
      },
      {
        item: {
          feature: "ariaCurrent",
          description: 'button.accessibility.3'
        }
      },
      {
        item: {
          feature: "aria-hidden=\"true\"",
          description: 'button.accessibility.4'
        }
      },
    ],
    examples: [
      {
        source: 'button-showcase/showcases/button-showcase-1/button-showcase-1.component',
      },
      {
        source: 'button-showcase/showcases/button-showcase-2/button-showcase-2.component',
      },
      {
        source: 'button-showcase/showcases/button-showcase-3/button-showcase-3.component',
      },
      {
        source: 'button-showcase/showcases/button-showcase-4/button-showcase-4.component',
      },
      {
        source: 'button-showcase/showcases/button-showcase-5/button-showcase-5.component',
      },
      {
        source: 'button-showcase/showcases/button-showcase-6/button-showcase-6.component',
      },
      {
        source: 'button-showcase/showcases/button-showcase-7/button-showcase-7.component',
      },
      {
        source: 'button-showcase/showcases/button-showcase-8/button-showcase-8.component',
      },
      {
        source: 'button-showcase/showcases/button-showcase-9/button-showcase-9.component',
      },
      {
        source: 'button-showcase/showcases/button-showcase-10/button-showcase-10.component',
      },
      {
        source: 'button-showcase/showcases/button-showcase-11/button-showcase-11.component',
      },
      {
        source: 'button-showcase/showcases/button-showcase-12/button-showcase-12.component',
      },
      {
        source: 'button-showcase/showcases/button-showcase-13/button-showcase-13.component',
      },
    ],
    api: {
      inputs: [
        {
          name: 'position',
          values: "'top-left' | 'top-right' | 'top-center' | 'bottom-left' | 'bottom-right' | 'bottom-center'"
        }
      ]
    },
    styles: [
      {
        item: {
          class: 'ddr-button',
          description: 'button.style.button'
        }
      },
      {
        item: {
          class: 'btn-ddr--mode-default',
          description: 'button.style.mode.default'
        }
      },
      {
        item: {
          class: 'btn-ddr--mode-save',
          description: 'button.style.mode.save'
        }
      },
      {
        item: {
          class: 'btn-ddr--mode-danger',
          description: 'button.style.mode.danger'
        }
      },
      {
        item: {
          class: 'btn-ddr--block',
          description: 'button.style.block'
        }
      },
      {
        item: {
          class: 'btn-ddr--inline',
          description: 'button.style.inline'
        }
      },
      {
        item: {
          class: 'btn-ddr--border',
          description: 'button.style.border'
        }
      },
      {
        item: {
          class: 'btn-ddr--without-border',
          description: 'button.style.without.border'
        }
      },
      {
        item: {
          class: 'btn-ddr--round',
          description: 'button.style.round'
        }
      },
      {
        item: {
          class: 'btn-ddr--small',
          description: 'button.style.small'
        }
      },
      {
        item: {
          class: 'btn-ddr--medium',
          description: 'button.style.medium'
        }
      },
      {
        item: {
          class: 'btn-ddr--large',
          description: 'button.style.large'
        }
      },
      {
        item: {
          class: 'btn-ddr--disabled',
          description: 'button.style.disabled'
        }
      },
      {
        item: {
          class: 'btn-ddr--float-button',
          description: 'button.style.float.button'
        }
      },
      {
        item: {
          class: 'btn-ddr--float-button--bottom-left',
          description: 'button.style.float.button.bottom.left'
        }
      },
      {
        item: {
          class: 'btn-ddr--float-button--bottom-center',
          description: 'button.style.float.button.bottom.center'
        }
      },
      {
        item: {
          class: 'btn-ddr--float-button--bottom-right',
          description: 'button.style.float.button.bottom.right'
        }
      },
      {
        item: {
          class: 'btn-ddr--float-button--top-left',
          description: 'button.style.float.button.top.left'
        }
      },
      {
        item: {
          class: 'btn-ddr--float-button--top-center',
          description: 'button.style.float.button.top.center'
        }
      },
      {
        item: {
          class: 'btn-ddr--float-button--top-right',
          description: 'button.style.float.button.top.right'
        }
      },
      {
        item: {
          class: 'btn-ddr--transparent',
          description: 'button.style.transparent'
        }
      },
      {
        item: {
          class: 'btn-ddr--icon',
          description: 'button.style.icon'
        }
      },
      {
        item: {
          class: 'btn-ddr--icon-right',
          description: 'button.style.icon.right'
        }
      },
      {
        item: {
          class: 'btn-ddr--icon-left',
          description: 'button.style.icon.left'
        }
      },
      {
        item: {
          class: 'btn-ddr--float-button--items',
          description: 'button.style.float.button.items'
        }
      },
      {
        item: {
          class: 'btn-ddr--img',
          description: 'button.style.img'
        }
      },
      {
        item: {
          class: 'btn-ddr--text',
          description: 'button.style.text'
        }
      },
    ]
  }

}
