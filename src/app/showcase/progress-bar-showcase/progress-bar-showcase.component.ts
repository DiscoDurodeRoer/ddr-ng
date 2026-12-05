import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { ProgressBarShowcase1Component } from './showcases/progress-bar-showcase-1/progress-bar-showcase-1.component';
import { ProgressBarShowcase2Component } from './showcases/progress-bar-showcase-2/progress-bar-showcase-2.component';
import { ProgressBarShowcase3Component } from './showcases/progress-bar-showcase-3/progress-bar-showcase-3.component';
import { ProgressBarShowcase4Component } from './showcases/progress-bar-showcase-4/progress-bar-showcase-4.component';
import { ProgressBarShowcase5Component } from './showcases/progress-bar-showcase-5/progress-bar-showcase-5.component';
import { ProgressBarShowcase6Component } from './showcases/progress-bar-showcase-6/progress-bar-showcase-6.component';
import { Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'progress-bar-showcase',
  templateUrl: './progress-bar-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    ProgressBarShowcase1Component,
    ProgressBarShowcase2Component,
    ProgressBarShowcase3Component,
    ProgressBarShowcase4Component,
    ProgressBarShowcase5Component,
    ProgressBarShowcase6Component,
    DdrTranslatePipe,
  ],
})
export class ProgressBarShowcaseComponent {

  public documentation: Documentation = {
    accessibility: [
      {
        item: {
          feature: "role=\"progressbar\"",
          description: 'progressbar.accessibility.1'
        }
      },
    ],
    examples: [
      {
        source: 'progress-bar-showcase/showcases/progress-bar-showcase-1/progress-bar-showcase-1.component',
      },
      {
        source: 'progress-bar-showcase/showcases/progress-bar-showcase-2/progress-bar-showcase-2.component',
      },
      {
        source: 'progress-bar-showcase/showcases/progress-bar-showcase-3/progress-bar-showcase-3.component',
      },
      {
        source: 'progress-bar-showcase/showcases/progress-bar-showcase-4/progress-bar-showcase-4.component',
      },
      {
        source: 'progress-bar-showcase/showcases/progress-bar-showcase-5/progress-bar-showcase-5.component',
      },
      {
        source: 'progress-bar-showcase/showcases/progress-bar-showcase-6/progress-bar-showcase-6.component',
      }
    ],
    api: {},
    styles: [
      {
        item: {
          class: 'ddr-progress-bar',
          description: 'progressbar.style.progressbar'
        }
      },
      {
        item: {
          class: 'ddr-progress-bar__float-text',
          description: 'progressbar.style.float.text'
        }
      },
      {
        item: {
          class: 'ddr-progress-bar__float-text--less-50',
          description: 'progressbar.style.float.text.less.50'
        }
      },
      {
        item: {
          class: 'ddr-progress-bar__float-text--greather-50',
          description: 'progressbar.style.float.text.greather.50'
        }
      }
    ]
  }

}
