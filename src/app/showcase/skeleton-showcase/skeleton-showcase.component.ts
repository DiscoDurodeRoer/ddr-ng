import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { SkeletonShowcase1Component } from './showcases/skeleton-showcase-1/skeleton-showcase-1.component';
import { SkeletonShowcase2Component } from './showcases/skeleton-showcase-2/skeleton-showcase-2.component';
import { Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'skeleton-showcase',
  templateUrl: './skeleton-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    SkeletonShowcase1Component,
    SkeletonShowcase2Component,
    DdrTranslatePipe,
  ],
})
export class SkeletonShowcaseComponent {

  public documentation: Documentation = {
    examples: [
      {
        source: 'skeleton-showcase/showcases/skeleton-showcase-1/skeleton-showcase-1.component',
      },
      {
        source: 'skeleton-showcase/showcases/skeleton-showcase-2/skeleton-showcase-2.component',
      }
    ],
    api: {
      selector: 'ddrSkeleton',
      inputs: [
        {
          name: 'skeletonWidth',
          description: 'skeleton.input.skeletonwidth'
        },
        {
          name: 'skeletonHeight',
          description: 'skeleton.input.skeletonheight'
        },
        {
          name: 'skeletonBorderRadius',
          description: 'skeleton.input.skeletonborderradius'
        }
      ]
    },
  }

}
