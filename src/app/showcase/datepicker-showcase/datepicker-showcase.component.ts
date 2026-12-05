import { Component } from '@angular/core';
import { BaseShowcaseComponent } from '../base-showcase/base-showcase.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { DatepickerShowcase1Component } from './showcases/datepicker-showcase-1/datepicker-showcase-1.component';
import { DatepickerShowcase2Component } from './showcases/datepicker-showcase-2/datepicker-showcase-2.component';
import { DatepickerShowcase3Component } from './showcases/datepicker-showcase-3/datepicker-showcase-3.component';
import { DatepickerShowcase4Component } from './showcases/datepicker-showcase-4/datepicker-showcase-4.component';
import { DatepickerShowcase5Component } from './showcases/datepicker-showcase-5/datepicker-showcase-5.component';
import { DatepickerShowcase6Component } from './showcases/datepicker-showcase-6/datepicker-showcase-6.component';
import { DatepickerShowcase7Component } from './showcases/datepicker-showcase-7/datepicker-showcase-7.component';
import { DatepickerShowcase8Component } from './showcases/datepicker-showcase-8/datepicker-showcase-8.component';
import { DatepickerShowcase9Component } from './showcases/datepicker-showcase-9/datepicker-showcase-9.component';
import { DatepickerShowcase10Component } from './showcases/datepicker-showcase-10/datepicker-showcase-10.component';
import { DatepickerShowcase11Component } from './showcases/datepicker-showcase-11/datepicker-showcase-11.component';
import { DatepickerShowcase12Component } from './showcases/datepicker-showcase-12/datepicker-showcase-12.component';
import { DatepickerShowcase13Component } from './showcases/datepicker-showcase-13/datepicker-showcase-13.component';
import { DatepickerShowcase14Component } from './showcases/datepicker-showcase-14/datepicker-showcase-14.component';
import { DatepickerShowcase15Component } from './showcases/datepicker-showcase-15/datepicker-showcase-15.component';
import { DatepickerShowcase16Component } from './showcases/datepicker-showcase-16/datepicker-showcase-16.component';
import { DatepickerShowcase17Component } from './showcases/datepicker-showcase-17/datepicker-showcase-17.component';
import { DatepickerShowcase18Component } from './showcases/datepicker-showcase-18/datepicker-showcase-18.component';
import { DatepickerShowcase19Component } from './showcases/datepicker-showcase-19/datepicker-showcase-19.component';
import { DatepickerShowcase20Component } from './showcases/datepicker-showcase-20/datepicker-showcase-20.component';
import { DatepickerShowcase21Component } from './showcases/datepicker-showcase-21/datepicker-showcase-21.component';
import { DatepickerShowcase22Component } from './showcases/datepicker-showcase-22/datepicker-showcase-22.component';
import { DatepickerShowcase23Component } from './showcases/datepicker-showcase-23/datepicker-showcase-23.component';
import { DatepickerShowcase24Component } from './showcases/datepicker-showcase-24/datepicker-showcase-24.component';
import { DatepickerShowcase25Component } from './showcases/datepicker-showcase-25/datepicker-showcase-25.component';
import { DatepickerShowcase26Component } from './showcases/datepicker-showcase-26/datepicker-showcase-26.component';
import { DatepickerShowcase27Component } from './showcases/datepicker-showcase-27/datepicker-showcase-27.component';
import { DatepickerShowcase28Component } from './showcases/datepicker-showcase-28/datepicker-showcase-28.component';
import { Documentation } from '../base-showcase/bean/documentation';

@Component({
  selector: 'datepicker-showcase',
  templateUrl: './datepicker-showcase.component.html',
  imports: [
    BaseShowcaseComponent,
    DatepickerShowcase1Component,
    DatepickerShowcase2Component,
    DatepickerShowcase3Component,
    DatepickerShowcase4Component,
    DatepickerShowcase5Component,
    DatepickerShowcase6Component,
    DatepickerShowcase7Component,
    DatepickerShowcase8Component,
    DatepickerShowcase9Component,
    DatepickerShowcase10Component,
    DatepickerShowcase11Component,
    DatepickerShowcase12Component,
    DatepickerShowcase13Component,
    DatepickerShowcase14Component,
    DatepickerShowcase15Component,
    DatepickerShowcase16Component,
    DatepickerShowcase17Component,
    DatepickerShowcase18Component,
    DatepickerShowcase19Component,
    DatepickerShowcase20Component,
    DatepickerShowcase21Component,
    DatepickerShowcase22Component,
    DatepickerShowcase23Component,
    DatepickerShowcase24Component,
    DatepickerShowcase25Component,
    DatepickerShowcase26Component,
    DatepickerShowcase27Component,
    DatepickerShowcase28Component,
    DdrTranslatePipe
  ]
})
export class DatepickerShowcaseComponent {

  public documentation: Documentation = {
    accessibility: [
      {
        item: {
          feature: "ariaLabel",
          description: 'datepicker.accessibility.1'
        }
      },
      {
        item: {
          feature: "Escape",
          description: 'datepicker.accessibility.2'
        }
      },
      {
        item: {
          feature: "labelPreviousMonth / labelNextMonth / labelPreviousYear / labelNextYear / labelPreviousYears / labelNextYears",
          description: 'datepicker.accessibility.3'
        }
      },
      {
        item: {
          feature: "labelSelectMonth / labelSelectYear",
          description: 'datepicker.accessibility.4'
        }
      },
      {
        item: {
          feature: "aria-live=\"polite\"",
          description: 'datepicker.accessibility.5'
        }
      },
      {
        item: {
          feature: "aria-label (d\u00eda)",
          description: 'datepicker.accessibility.6'
        }
      },
      {
        item: {
          feature: "aria-pressed",
          description: 'datepicker.accessibility.7'
        }
      },
      {
        item: {
          feature: "aria-current=\"date\"",
          description: 'datepicker.accessibility.8'
        }
      },
      {
        item: {
          feature: "aria-hidden=\"true\"",
          description: 'datepicker.accessibility.9'
        }
      },
    ],
    examples: [
      {
        source: 'datepicker-showcase/showcases/datepicker-showcase-1/datepicker-showcase-1.component',
      },
      {
        source: 'datepicker-showcase/showcases/datepicker-showcase-2/datepicker-showcase-2.component',
      },
      {
        source: 'datepicker-showcase/showcases/datepicker-showcase-3/datepicker-showcase-3.component',
      },
      {
        source: 'datepicker-showcase/showcases/datepicker-showcase-4/datepicker-showcase-4.component',
      },
      {
        source: 'datepicker-showcase/showcases/datepicker-showcase-5/datepicker-showcase-5.component',
      },
      {
        source: 'datepicker-showcase/showcases/datepicker-showcase-6/datepicker-showcase-6.component',
      },
      {
        source: 'datepicker-showcase/showcases/datepicker-showcase-7/datepicker-showcase-7.component',
      },
      {
        source: 'datepicker-showcase/showcases/datepicker-showcase-8/datepicker-showcase-8.component',
      },
      {
        source: 'datepicker-showcase/showcases/datepicker-showcase-9/datepicker-showcase-9.component',
      },
      {
        source: 'datepicker-showcase/showcases/datepicker-showcase-10/datepicker-showcase-10.component',
      },
      {
        source: 'datepicker-showcase/showcases/datepicker-showcase-11/datepicker-showcase-11.component',
      },
      {
        source: 'datepicker-showcase/showcases/datepicker-showcase-12/datepicker-showcase-12.component',
      },
      {
        source: 'datepicker-showcase/showcases/datepicker-showcase-13/datepicker-showcase-13.component',
      },
      {
        source: 'datepicker-showcase/showcases/datepicker-showcase-14/datepicker-showcase-14.component',
      },
      {
        source: 'datepicker-showcase/showcases/datepicker-showcase-15/datepicker-showcase-15.component',
      },
      {
        source: 'datepicker-showcase/showcases/datepicker-showcase-16/datepicker-showcase-16.component',
      },
      {
        source: 'datepicker-showcase/showcases/datepicker-showcase-17/datepicker-showcase-17.component',
      },
      {
        source: 'datepicker-showcase/showcases/datepicker-showcase-18/datepicker-showcase-18.component',
      },
      {
        source: 'datepicker-showcase/showcases/datepicker-showcase-19/datepicker-showcase-19.component',
      },
      {
        source: 'datepicker-showcase/showcases/datepicker-showcase-20/datepicker-showcase-20.component',
      },
      {
        source: 'datepicker-showcase/showcases/datepicker-showcase-21/datepicker-showcase-21.component',
      },
      {
        source: 'datepicker-showcase/showcases/datepicker-showcase-22/datepicker-showcase-22.component',
      },
      {
        source: 'datepicker-showcase/showcases/datepicker-showcase-23/datepicker-showcase-23.component',
      },
      {
        source: 'datepicker-showcase/showcases/datepicker-showcase-24/datepicker-showcase-24.component',
      },
      {
        source: 'datepicker-showcase/showcases/datepicker-showcase-25/datepicker-showcase-25.component',
      },
      {
        source: 'datepicker-showcase/showcases/datepicker-showcase-26/datepicker-showcase-26.component',
      },
      {
        source: 'datepicker-showcase/showcases/datepicker-showcase-27/datepicker-showcase-27.component',
      },
      {
        source: 'datepicker-showcase/showcases/datepicker-showcase-28/datepicker-showcase-28.component',
      }
    ],
    api: {
      inputs: [
        {
          name: 'minYear',
          default: 'new Date().getFullYear() - 100'
        },
        {
          name: 'maxYear',
          default: 'new Date().getFullYear() + 10'
        }
      ]
    },
    translations: [
      {
        item: {
          name: 'datepicker.previous.month',
          description: 'datepicker.translation.previous.month'
        }
      },
      {
        item: {
          name: 'datepicker.next.month',
          description: 'datepicker.translation.next.month'
        }
      },
      {
        item: {
          name: 'datepicker.select.month',
          description: 'datepicker.translation.select.month'
        }
      },
      {
        item: {
          name: 'datepicker.select.year',
          description: 'datepicker.translation.select.year'
        }
      },
      {
        item: {
          name: 'datepicker.previous.year',
          description: 'datepicker.translation.previous.year'
        }
      },
      {
        item: {
          name: 'datepicker.next.year',
          description: 'datepicker.translation.next.year'
        }
      },
      {
        item: {
          name: 'datepicker.previous.years',
          description: 'datepicker.translation.previous.years'
        }
      },
      {
        item: {
          name: 'datepicker.next.years',
          description: 'datepicker.translation.next.years'
        }
      },
      {
        item: {
          name: 'datepicker.today',
          description: 'datepicker.translation.today'
        }
      },
      {
        item: {
          name: 'datepicker.clear',
          description: 'datepicker.translation.clear'
        }
      }
    ],
    templates: [
      {
        item: {
          name: 'templateValid',
          description: 'datepicker.template.templatevalid'
        }
      },
      {
        item: {
          name: 'templateErrors',
          description: 'datepicker.template.templateerrors'
        }
      }
    ],
    styles: [
      {
        item: {
          class: 'ddr-datepicker',
          description: 'datepicker.style'
        }
      },
      {
        item: {
          class: 'ddr-datepicker--selectionable',
          description: 'datepicker.style.selectionable'
        }
      },
      {
        item: {
          class: 'ddr-datepicker--editable',
          description: 'datepicker.style.editable'
        }
      },
      {
        item: {
          class: 'ddr-datepicker--inline-calendar',
          description: 'datepicker.style.inline.calendar'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__input',
          description: 'datepicker.style.input'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__calendar',
          description: 'datepicker.style.calendar'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__calendar--inline',
          description: 'datepicker.style.calendar.inline'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__calendar--touch',
          description: 'datepicker.style.calendar.touch'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__calendar--top',
          description: 'datepicker.style.calendar.top'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__modal',
          description: 'datepicker.style.modal'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__month',
          description: 'datepicker.style.month'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__header',
          description: 'datepicker.style.header'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__nav',
          description: 'datepicker.style.nav'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__nav-space',
          description: 'datepicker.style.nav.space'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__title',
          description: 'datepicker.style.title'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__title-button',
          description: 'datepicker.style.title.button'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__title-month',
          description: 'datepicker.style.title.month'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__title-year',
          description: 'datepicker.style.title.year'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__grid',
          description: 'datepicker.style.grid'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__weekday',
          description: 'datepicker.style.weekday'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__day',
          description: 'datepicker.style.day'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__day--selected',
          description: 'datepicker.style.day.selected'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__day--today',
          description: 'datepicker.style.day.today'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__day--disabled',
          description: 'datepicker.style.day.disabled'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__day--empty',
          description: 'datepicker.style.day.empty'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__day--other-month',
          description: 'datepicker.style.day.other.month'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__picker',
          description: 'datepicker.style.picker'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__picker--months',
          description: 'datepicker.style.picker.months'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__picker--years',
          description: 'datepicker.style.picker.years'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__picker-grid',
          description: 'datepicker.style.picker.grid'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__cell',
          description: 'datepicker.style.cell'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__cell--selected',
          description: 'datepicker.style.cell.selected'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__cell--current',
          description: 'datepicker.style.cell.current'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__cell--disabled',
          description: 'datepicker.style.cell.disabled'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__footer',
          description: 'datepicker.style.footer'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__footer-button',
          description: 'datepicker.style.footer.button'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__today',
          description: 'datepicker.style.today'
        }
      },
      {
        item: {
          class: 'ddr-datepicker__clear',
          description: 'datepicker.style.clear'
        }
      }
    ]
  }

}
