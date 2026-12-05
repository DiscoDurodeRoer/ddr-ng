import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { TooltipShowcase1Component } from './showcases/tooltip-showcase-1/tooltip-showcase-1.component';
import { TooltipShowcase2Component } from './showcases/tooltip-showcase-2/tooltip-showcase-2.component';
import { TooltipShowcase3Component } from './showcases/tooltip-showcase-3/tooltip-showcase-3.component';
import { TooltipShowcase4Component } from './showcases/tooltip-showcase-4/tooltip-showcase-4.component';
import { TooltipShowcase5Component } from './showcases/tooltip-showcase-5/tooltip-showcase-5.component';
import { TooltipShowcase6Component } from './showcases/tooltip-showcase-6/tooltip-showcase-6.component';
import { TooltipShowcase7Component } from './showcases/tooltip-showcase-7/tooltip-showcase-7.component';
import { Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'tooltip-showcase',
  templateUrl: './tooltip-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    TooltipShowcase1Component,
    TooltipShowcase2Component,
    TooltipShowcase3Component,
    TooltipShowcase4Component,
    TooltipShowcase5Component,
    TooltipShowcase6Component,
    TooltipShowcase7Component,
    DdrTranslatePipe
  ],
})
export class TooltipShowcaseComponent {

  public documentation: Documentation = {
    examples: [
      {
        source: 'tooltip-showcase/showcases/tooltip-showcase-1/tooltip-showcase-1.component',
      },
      {
        source: 'tooltip-showcase/showcases/tooltip-showcase-2/tooltip-showcase-2.component',
      },
      {
        source: 'tooltip-showcase/showcases/tooltip-showcase-3/tooltip-showcase-3.component',
      },
      {
        source: 'tooltip-showcase/showcases/tooltip-showcase-4/tooltip-showcase-4.component',
      },
      {
        source: 'tooltip-showcase/showcases/tooltip-showcase-5/tooltip-showcase-5.component',
      },
      {
        source: 'tooltip-showcase/showcases/tooltip-showcase-6/tooltip-showcase-6.component',
      },
      {
        source: 'tooltip-showcase/showcases/tooltip-showcase-7/tooltip-showcase-7.component',
      }
    ],
    api: {
      selector: 'ddrTooltip',
      inputs: [
        {
          name: 'tooltipText',
          description: 'tooltip.input.tooltiptext'
        },
        {
          name: 'tooltipWidth',
          description: 'tooltip.input.tooltipwidth'
        },
        {
          name: 'tooltipTemplate',
          description: 'tooltip.input.tooltiptemplate'
        },
        {
          name: 'tooltipTemplateData',
          description: 'tooltip.input.tooltiptemplatedata'
        },
        {
          name: 'tooltipUnderline',
          description: 'tooltip.input.tooltipunderline'
        },
        {
          name: 'tooltipOrientation',
          description: 'tooltip.input.tooltiporientation'
        }
      ]
    },
    styles: [
      {
        item: {
          class: 'ddr-tooltip',
          description: 'tooltip.style'
        }
      },
      {
        item: {
          class: 'ddr-tooltip--top',
          description: 'tooltip.style.top'
        }
      },
      {
        item: {
          class: 'ddr-tooltip--bottom',
          description: 'tooltip.style.bottom'
        }
      },
      {
        item: {
          class: 'ddr-tooltip--left',
          description: 'tooltip.style.left'
        }
      },
      {
        item: {
          class: 'ddr-tooltip--right',
          description: 'tooltip.style.right'
        }
      },
    ]
  }

}
