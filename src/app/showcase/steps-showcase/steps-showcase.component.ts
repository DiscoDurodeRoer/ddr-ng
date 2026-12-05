import { Component } from '@angular/core';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { StepsShowcase1Component } from './showcases/steps-showcase-1/steps-showcase-1.component';
import { StepsShowcase2Component } from './showcases/steps-showcase-2/steps-showcase-2.component';
import { StepsShowcase3Component } from './showcases/steps-showcase-3/steps-showcase-3.component';
import { StepsShowcase4Component } from './showcases/steps-showcase-4/steps-showcase-4.component';
import { StepsShowcase5Component } from './showcases/steps-showcase-5/steps-showcase-5.component';
import { StepsShowcase6Component } from './showcases/steps-showcase-6/steps-showcase-6.component';
import { StepsShowcase7Component } from './showcases/steps-showcase-7/steps-showcase-7.component';
import { StepsShowcase8Component } from './showcases/steps-showcase-8/steps-showcase-8.component';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { CLASSES, Documentation } from '../base-showcase/bean/documentation';
import { StepsShowcase10Component } from './showcases/steps-showcase-10/steps-showcase-10.component';
import { StepsShowcase11Component } from './showcases/steps-showcase-11/steps-showcase-11.component';
import { StepsShowcase12Component } from './showcases/steps-showcase-12/steps-showcase-12.component';
import { StepsShowcase9Component } from './showcases/steps-showcase-9/steps-showcase-9.component';
import { StepsShowcase13Component } from './showcases/steps-showcase-13/steps-showcase-13.component';
import { StepsShowcase14Component } from './showcases/steps-showcase-14/steps-showcase-14.component';
import { StepsShowcase15Component } from './showcases/steps-showcase-15/steps-showcase-15.component';
import { StepsShowcase16Component } from './showcases/steps-showcase-16/steps-showcase-16.component';

@Component({
  selector: 'steps-showcase',
  templateUrl: './steps-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    StepsShowcase1Component,
    StepsShowcase2Component,
    StepsShowcase3Component,
    StepsShowcase4Component,
    StepsShowcase5Component,
    StepsShowcase6Component,
    StepsShowcase7Component,
    StepsShowcase8Component,
    StepsShowcase9Component,
    StepsShowcase10Component,
    StepsShowcase11Component,
    StepsShowcase12Component,
    StepsShowcase13Component,
    StepsShowcase14Component,
    StepsShowcase15Component,
    StepsShowcase16Component,
    DdrTranslatePipe
  ],
})
export class StepsShowcaseComponent {

  public documentation: Documentation = {
    examples: [
      {
        source: 'steps-showcase/showcases/steps-showcase-1/steps-showcase-1.component',
      },
      {
        source: 'steps-showcase/showcases/steps-showcase-2/steps-showcase-2.component',
        classes: [
          CLASSES['PersonStep']
        ]
      },
      {
        source: 'steps-showcase/showcases/steps-showcase-3/steps-showcase-3.component',
      },
      {
        source: 'steps-showcase/showcases/steps-showcase-4/steps-showcase-4.component',
      },
      {
        source: 'steps-showcase/showcases/steps-showcase-5/steps-showcase-5.component',
      },
      {
        source: 'steps-showcase/showcases/steps-showcase-6/steps-showcase-6.component',
      },
      {
        source: 'steps-showcase/showcases/steps-showcase-7/steps-showcase-7.component',
      },
      {
        source: 'steps-showcase/showcases/steps-showcase-8/steps-showcase-8.component',
        classes: [
          CLASSES['PersonStep']
        ]
      },
      {
        source: 'steps-showcase/showcases/steps-showcase-9/steps-showcase-9.component',
      },
      {
        source: 'steps-showcase/showcases/steps-showcase-10/steps-showcase-10.component',
      },
      {
        source: 'steps-showcase/showcases/steps-showcase-11/steps-showcase-11.component',
      },
      {
        source: 'steps-showcase/showcases/steps-showcase-12/steps-showcase-12.component',
      },
      {
        source: 'steps-showcase/showcases/steps-showcase-13/steps-showcase-13.component',
      },
      {
        source: 'steps-showcase/showcases/steps-showcase-14/steps-showcase-14.component',
        classes: [
          CLASSES['DdrButton']
        ]
      },
      {
        source: 'steps-showcase/showcases/steps-showcase-15/steps-showcase-15.component',
        classes: [
          CLASSES['DdrButton']
        ]
      },
      {
        source: 'steps-showcase/showcases/steps-showcase-16/steps-showcase-16.component',
        classes: [
          CLASSES['DdrButtonSelectable'],
          CLASSES['DdrButton'],
        ]
      }
    ],
    api: {
      selector: ['ddr-steps', 'ddr-step'],
      inputs: [
        {
          name: 'titleStep',
          component: 'ddr-step',
          description: 'steps.input.titlestep'
        },
        {
          name: 'canGoNext',
          component: 'ddr-step',
          description: 'steps.input.cangonext'
        }
      ]
    },
    templates: [
      {
        item: {
          name: 'stepContent',
          component: 'ddr-step',
          description: 'steps.templates.stepcontent'
        }
      }
    ],
    translations: [
      {
        item: {
          name: 'next',
          description: 'steps.translation.next'
        }
      },
      {
        item: {
          name: 'previous',
          description: 'steps.translation.previous'
        }
      }
    ],
    styles: [
      {
        item: {
          class: 'ddr-steps',
          description: 'steps.style.steps'
        }
      },
      {
        item: {
          class: 'ddr-steps__horizontal',
          description: 'steps.style.horizontal'
        }
      },
      {
        item: {
          class: 'ddr-steps__horizontal__info-step',
          description: 'steps.style.horizontal.info.step'
        }
      },
      {
        item: {
          class: 'ddr-steps__horizontal__info-step--hover',
          description: 'steps.style.horizontal.step.hover'
        }
      },
      {
        item: {
          class: 'ddr-steps__horizontal__info-step__number-step',
          description: 'steps.style.horizontal.step.number'
        }
      },
      {
        item: {
          class: 'ddr-steps__horizontal__info-step__number-step--open',
          description: 'steps.style.horizontal.step.open'
        }
      },
      {
        item: {
          class: 'ddr-steps__horizontal__info-step__number-step--closed',
          description: 'steps.style.horizontal.step.closed'
        }
      },
      {
        item: {
          class: 'ddr-steps__horizontal__info-step__title-step',
          description: 'steps.style.horizontal.title.step'
        }
      },
      {
        item: {
          class: 'ddr-steps__horizontal__line',
          description: 'steps.style.horizontal.line'
        }
      },
      {
        item: {
          class: 'ddr-steps__template',
          description: 'steps.style.template'
        }
      },
      {
        item: {
          class: 'ddr-steps__template__content',
          description: 'steps.style.template.content'
        }
      },
      {
        item: {
          class: 'ddr-steps__template__content',
          description: 'steps.style.template.content'
        }
      },
      {
        item: {
          class: 'ddr-steps__vertical__info-step',
          description: 'steps.style.vertical.info.step'
        }
      },
      {
        item: {
          class: 'ddr-steps__vertical__info-step--hover',
          description: 'steps.style.vertical.info.step.hover'
        }
      },
      {
        item: {
          class: 'ddr-steps__vertical__info-step--hover',
          description: 'steps.style.vertical.info.step.hover'
        }
      },
      {
        item: {
          class: 'ddr-steps__vertical__info-step__number-step',
          description: 'steps.style.vertical.info.step.number'
        }
      },
      {
        item: {
          class: 'ddr-steps__vertical__info-step__number-step--open',
          description: 'steps.style.vertical.info.step.number.open'
        }
      },
      {
        item: {
          class: 'ddr-steps__vertical__info-step__number-step--closed',
          description: 'steps.style.vertical.info.step.number.closed'
        }
      },
      {
        item: {
          class: 'ddr-steps__vertical__info-step__title-step',
          description: 'steps.style.vertical.info.step.number.title.step'
        }
      }
    ]
  }
}
