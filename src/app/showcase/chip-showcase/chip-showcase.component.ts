import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { ChipShowcase1Component } from './showcases/chip-showcase-1/chip-showcase-1.component';
import { ChipShowcase2Component } from './showcases/chip-showcase-2/chip-showcase-2.component';
import { ChipShowcase3Component } from './showcases/chip-showcase-3/chip-showcase-3.component';
import { ChipShowcase4Component } from './showcases/chip-showcase-4/chip-showcase-4.component';
import { ChipShowcase5Component } from './showcases/chip-showcase-5/chip-showcase-5.component';
import { ChipShowcase6Component } from './showcases/chip-showcase-6/chip-showcase-6.component';
import { ChipShowcase7Component } from './showcases/chip-showcase-7/chip-showcase-7.component';
import { ChipShowcase8Component } from './showcases/chip-showcase-8/chip-showcase-8.component';
import { ChipShowcase9Component } from './showcases/chip-showcase-9/chip-showcase-9.component';
import { ChipShowcase10Component } from './showcases/chip-showcase-10/chip-showcase-10.component';
import { ChipShowcase11Component } from './showcases/chip-showcase-11/chip-showcase-11.component';
import { ChipShowcase12Component } from './showcases/chip-showcase-12/chip-showcase-12.component';
import { ChipShowcase13Component } from './showcases/chip-showcase-13/chip-showcase-13.component';
import { ChipShowcase14Component } from './showcases/chip-showcase-14/chip-showcase-14.component';
import { Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'chip-showcase',
  templateUrl: './chip-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    ChipShowcase1Component,
    ChipShowcase2Component,
    ChipShowcase3Component,
    ChipShowcase4Component,
    ChipShowcase5Component,
    ChipShowcase6Component,
    ChipShowcase7Component,
    ChipShowcase8Component,
    ChipShowcase9Component,
    ChipShowcase10Component,
    ChipShowcase11Component,
    ChipShowcase12Component,
    ChipShowcase13Component,
    ChipShowcase14Component,
    DdrTranslatePipe
  ]
})
export class ChipShowcaseComponent {

  public documentation: Documentation = {
    examples: [
      {
        source: 'chip-showcase/showcases/chip-showcase-1/chip-showcase-1.component',
      },
      {
        source: 'chip-showcase/showcases/chip-showcase-2/chip-showcase-2.component',
      },
      {
        source: 'chip-showcase/showcases/chip-showcase-3/chip-showcase-3.component',
      },
      {
        source: 'chip-showcase/showcases/chip-showcase-4/chip-showcase-4.component',
      },
      {
        source: 'chip-showcase/showcases/chip-showcase-5/chip-showcase-5.component',
      },
      {
        source: 'chip-showcase/showcases/chip-showcase-6/chip-showcase-6.component',
      },
      {
        source: 'chip-showcase/showcases/chip-showcase-7/chip-showcase-7.component',
      },
      {
        source: 'chip-showcase/showcases/chip-showcase-8/chip-showcase-8.component',
      },
      {
        source: 'chip-showcase/showcases/chip-showcase-9/chip-showcase-9.component',
      },
      {
        source: 'chip-showcase/showcases/chip-showcase-10/chip-showcase-10.component',
      },
      {
        source: 'chip-showcase/showcases/chip-showcase-11/chip-showcase-11.component',
      },
      {
        source: 'chip-showcase/showcases/chip-showcase-12/chip-showcase-12.component',
      },
      {
        source: 'chip-showcase/showcases/chip-showcase-13/chip-showcase-13.component',
      },
      {
        source: 'chip-showcase/showcases/chip-showcase-14/chip-showcase-14.component',
      },
    ],
    api: {},
    styles: [
      {
        item: {
          class: 'ddr-chip',
          description: 'chip.style.chip'
        }
      },
      {
        item: {
          class: 'ddr-chip__label',
          description: 'chip.style.label'
        }
      },
      {
        item: {
          class: 'ddr-chip__container',
          description: 'chip.style.container'
        }
      },
      {
        item: {
          class: 'ddr-chip__container__values',
          description: 'chip.style.container.values'
        }
      },
      {
        item: {
          class: 'ddr-chip__container__input',
          description: 'chip.style.container.input'
        }
      },
      {
        item: {
          class: 'ddr-chip__container__input',
          description: 'chip.style.container.input'
        }
      },
    ]
  }

}
