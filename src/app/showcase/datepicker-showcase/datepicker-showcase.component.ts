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
    DdrTranslatePipe
  ]
})
export class DatepickerShowcaseComponent {

  public documentation: Documentation = {
    examples: [
      {
        htmlCode: `<ddr-datepicker
    [label]="'datepicker.label' | ddrTranslate"
    [placeholder]="'datepicker.placeholder' | ddrTranslate"
    name="datepicker-1"
    [(value)]="value" />

<div class="mt-2">
    <span>{{'datepicker.value' | ddrTranslate}}: {{value() | date: 'dd/MM/yyyy'}}</span>
</div>`,
        tsCode: `import { DatePipe } from '@angular/common';
import {
  Component,
  signal,
  WritableSignal
} from '@angular/core';
import { DdrDatepickerComponent } from 'ddr-ng/components/datepicker';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'datepicker-showcase-1',
  templateUrl: './datepicker-showcase-1.component.html',
  imports: [
    DdrDatepickerComponent,
    DdrTranslatePipe,
    DatePipe
  ]
})
export class DatepickerShowcase1Component {

  public value: WritableSignal<Date | null> = signal<Date | null>(null);

}
`
      },
      {
        htmlCode: `<ddr-datepicker
    [label]="'datepicker.label' | ddrTranslate"
    [placeholder]="'datepicker.placeholder' | ddrTranslate"
    name="datepicker-2"
    [(value)]="value"
    (selectDate)="onSelectDate($event)" />

<div class="mt-2">
    <span>{{'datepicker.value' | ddrTranslate}}: {{value() | date: 'dd/MM/yyyy'}}</span>
</div>`,
        tsCode: `import { DatePipe } from '@angular/common';
import {
  Component,
  inject,
  signal,
  WritableSignal
} from '@angular/core';
import { DdrDatepickerComponent } from 'ddr-ng/components/datepicker';
import { DdrToastService } from 'ddr-ng/toast';
import {
  DdrTranslatePipe,
  DdrTranslateService
} from 'ddr-ng/translate';

@Component({
  selector: 'datepicker-showcase-2',
  templateUrl: './datepicker-showcase-2.component.html',
  imports: [
    DdrDatepickerComponent,
    DdrTranslatePipe,
    DatePipe
  ],
  providers: [
    DdrToastService
  ]
})
export class DatepickerShowcase2Component {

  private readonly ddrToastService: DdrToastService = inject(DdrToastService);
  private readonly ddrTranslateService: DdrTranslateService = inject(DdrTranslateService);
  private readonly datePipe: DatePipe = new DatePipe('en-US');

  public value: WritableSignal<Date | null> = signal<Date | null>(new Date());

  onSelectDate(date: Date) {
    this.ddrToastService.addSuccessMessage(
      this.ddrTranslateService.getTranslate('success'),
      this.ddrTranslateService.getTranslate('datepicker.selected') + ': ' + this.datePipe.transform(date, 'dd/MM/yyyy'),
    );
  }

}
`
      },
      {
        htmlCode: `<ddr-datepicker
    [label]="'datepicker.label' | ddrTranslate"
    [placeholder]="'datepicker.placeholder' | ddrTranslate"
    name="datepicker-3"
    [disabled]="true"
    [(value)]="value" />`,
        tsCode: `import {
  Component,
  signal,
  WritableSignal
} from '@angular/core';
import { DdrDatepickerComponent } from 'ddr-ng/components/datepicker';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'datepicker-showcase-3',
  templateUrl: './datepicker-showcase-3.component.html',
  imports: [
    DdrDatepickerComponent,
    DdrTranslatePipe
  ]
})
export class DatepickerShowcase3Component {

  public value: WritableSignal<Date | null> = signal<Date | null>(new Date());

}
`
      },
      {
        htmlCode: `<ddr-datepicker
    [label]="'datepicker.label' | ddrTranslate"
    [placeholder]="'datepicker.placeholder' | ddrTranslate"
    name="datepicker-4"
    [inline]="true" />`,
        tsCode: `import { Component } from '@angular/core';
import { DdrDatepickerComponent } from 'ddr-ng/components/datepicker';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'datepicker-showcase-4',
  templateUrl: './datepicker-showcase-4.component.html',
  imports: [
    DdrDatepickerComponent,
    DdrTranslatePipe
  ]
})
export class DatepickerShowcase4Component {}
`
      },
      {
        htmlCode: `<ddr-datepicker
    [label]="'small' | ddrTranslate"
    [placeholder]="'datepicker.placeholder' | ddrTranslate"
    size="small"
    name="datepicker-small-5" />

<ddr-datepicker
    [label]="'medium' | ddrTranslate"
    [placeholder]="'datepicker.placeholder' | ddrTranslate"
    size="medium"
    name="datepicker-medium-5" />

<ddr-datepicker
    [label]="'large' | ddrTranslate"
    [placeholder]="'datepicker.placeholder' | ddrTranslate"
    size="large"
    name="datepicker-large-5" />`,
        tsCode: `import { Component } from '@angular/core';
import { DdrDatepickerComponent } from 'ddr-ng/components/datepicker';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'datepicker-showcase-5',
  templateUrl: './datepicker-showcase-5.component.html',
  imports: [
    DdrDatepickerComponent,
    DdrTranslatePipe
  ]
})
export class DatepickerShowcase5Component {}
`
      },
      {
        htmlCode: `<ddr-datepicker
    [label]="'datepicker.label' | ddrTranslate"
    [placeholder]="'datepicker.placeholder' | ddrTranslate"
    name="datepicker-6"
    [(ngModel)]="value" />

<div class="mt-2">
    <span>{{'datepicker.value' | ddrTranslate}}: {{value() | date: 'dd/MM/yyyy'}}</span>
</div>`,
        tsCode: `import { DatePipe } from '@angular/common';
import {
  Component,
  signal,
  WritableSignal
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DdrDatepickerComponent } from 'ddr-ng/components/datepicker';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'datepicker-showcase-6',
  templateUrl: './datepicker-showcase-6.component.html',
  imports: [
    DdrDatepickerComponent,
    DdrTranslatePipe,
    DatePipe,
    FormsModule
  ]
})
export class DatepickerShowcase6Component {

  public value: WritableSignal<Date | null> = signal<Date | null>(null);

}
`
      },
      {
        htmlCode: `<form [formGroup]="datepickerForm">
    <ddr-datepicker
        [label]="'datepicker.label' | ddrTranslate"
        [placeholder]="'datepicker.placeholder' | ddrTranslate"
        name="datepicker-7"
        formControlName="date" />

    <div class="mt-2">
        <span>{{'datepicker.value' | ddrTranslate}}: {{datepickerForm.value.date | date: 'dd/MM/yyyy'}}</span>
    </div>
</form>`,
        tsCode: `import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule
} from '@angular/forms';
import { DdrDatepickerComponent } from 'ddr-ng/components/datepicker';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'datepicker-showcase-7',
  templateUrl: './datepicker-showcase-7.component.html',
  imports: [
    DdrDatepickerComponent,
    DdrTranslatePipe,
    DatePipe,
    ReactiveFormsModule
  ]
})
export class DatepickerShowcase7Component {

  public datepickerForm = new FormGroup({
    date: new FormControl<Date | null>(null)
  })

}
`
      },
      {
        htmlCode: `<ddr-datepicker
    [label]="'datepicker.label' | ddrTranslate"
    [placeholder]="'datepicker.placeholder' | ddrTranslate"
    [formField]="datepickerForm.date" />

<div class="mt-2">
    <span>{{'datepicker.value' | ddrTranslate}}: {{datepickerForm.date().value() | date: 'dd/MM/yyyy'}}</span>
</div>`,
        tsCode: `import { DatePipe } from '@angular/common';
import {
  Component,
  signal
} from '@angular/core';
import {
  form,
  FormField
} from '@angular/forms/signals';
import { DdrDatepickerComponent } from 'ddr-ng/components/datepicker';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'datepicker-showcase-8',
  templateUrl: './datepicker-showcase-8.component.html',
  imports: [
    DdrDatepickerComponent,
    DdrTranslatePipe,
    DatePipe,
    FormField
  ]
})
export class DatepickerShowcase8Component {

  private datepickerModel = signal<{ date: Date | null }>({
    date: null,
  });
  public datepickerForm = form(this.datepickerModel);

}
`
      }
    ],
    inputs: [
      {
        item: {
          name: 'label',
          description: 'datepicker.input.label',
          type: 'string | undefined',
          required: false,
          default: 'undefined'
        }
      },
      {
        item: {
          name: 'name',
          description: 'datepicker.input.name',
          type: 'string',
          required: false,
          default: "''"
        }
      },
      {
        item: {
          name: 'placeholder',
          description: 'datepicker.input.placeholder',
          type: 'string',
          required: false,
          default: "''"
        }
      },
      {
        item: {
          name: 'icon',
          description: 'datepicker.input.icon',
          type: 'string',
          required: false,
          default: "'bi bi-calendar'"
        }
      },
      {
        item: {
          name: 'required',
          description: 'datepicker.input.required',
          type: 'boolean',
          required: false,
          default: 'false'
        }
      },
      {
        item: {
          name: 'disabled',
          description: 'datepicker.input.disabled',
          type: 'boolean',
          required: false,
          default: 'false'
        }
      },
      {
        item: {
          name: 'inline',
          description: 'datepicker.input.inline',
          type: 'boolean',
          required: false,
          default: 'false'
        }
      },
      {
        item: {
          name: 'labelBold',
          description: 'datepicker.input.labelbold',
          type: 'boolean',
          required: false,
          default: 'false'
        }
      },
      {
        item: {
          name: 'transparent',
          description: 'datepicker.input.transparent',
          type: 'boolean',
          required: false,
          default: 'false'
        }
      },
      {
        item: {
          name: 'size',
          description: 'datepicker.input.size',
          type: 'DdrSize',
          required: false,
          default: "'medium'",
          values: "'small' | 'medium' | 'large'"
        }
      },
      {
        item: {
          name: 'tooltipText',
          description: 'datepicker.input.tooltiptext',
          type: 'string | undefined',
          required: false,
          default: 'undefined'
        }
      },
      {
        item: {
          name: 'tooltipOrientation',
          description: 'datepicker.input.tooltiporientation',
          type: 'DdrOrientationTooltip',
          required: false,
          default: "'bottom'",
          values: "'top' | 'bottom' | 'left' | 'right'"
        }
      },
      {
        item: {
          name: 'ariaLabel',
          description: 'datepicker.input.aria.label',
          type: 'string | undefined',
          required: false,
          default: 'undefined'
        }
      },
      {
        item: {
          name: 'labelPreviousMonth',
          description: 'datepicker.input.labelpreviousmonth',
          type: 'string',
          required: false,
          default: "'datepicker.previous.month'"
        }
      },
      {
        item: {
          name: 'labelNextMonth',
          description: 'datepicker.input.labelnextmonth',
          type: 'string',
          required: false,
          default: "'datepicker.next.month'"
        }
      }
    ],
    inputsOutputs: [
      {
        item: {
          name: 'value',
          description: 'datepicker.input.value',
          type: 'Date | null',
          required: false,
          default: 'null'
        }
      }
    ],
    outputs: [
      {
        item: {
          name: 'selectDate',
          description: 'datepicker.output.selectdate',
          type: 'Date'
        }
      }
    ],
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
          class: 'ddr-datepicker__title',
          description: 'datepicker.style.title'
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
          class: 'ddr-datepicker__day--empty',
          description: 'datepicker.style.day.empty'
        }
      }
    ]
  }

}
