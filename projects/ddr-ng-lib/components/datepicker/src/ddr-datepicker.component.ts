import {
  Component,
  ElementRef,
  HostListener,
  inject,
  ViewEncapsulation,
  TemplateRef,
  input,
  output,
  signal,
  computed,
  effect,
  model,
  untracked,
  contentChild,
  InputSignal,
  OutputEmitterRef,
  ModelSignal,
  Signal,
  WritableSignal,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import {
  FormValueControl,
  ValidationError,
  WithOptionalFieldTree,
  maxDateError,
  minDateError,
  requiredError,
} from '@angular/forms/signals';
import { DdrConstantsService } from 'ddr-ng/constants';
import { DdrInputGroupComponent } from 'ddr-ng/components/input-group';
import { DdrDropdownComponent } from 'ddr-ng/components/dropdown';
import { DdrModalComponent, DdrModalService } from 'ddr-ng/modal';
import { DdrSelectItem } from 'ddr-ng/models';
import { DdrTranslatePipe, DdrTranslateService } from 'ddr-ng/translate';
import { DdrOrientationTooltip, DdrSize } from 'ddr-ng/types';
import { DdrDatepickerDay } from './bean/ddr-datepicker-day';
import { DdrDatepickerMonth } from './bean/ddr-datepicker-month';

/** Años que se muestran en el selector de años si no hay minDate/maxDate */
const YEARS_BEFORE = 100;
const YEARS_AFTER = 10;

let nextId = 0;

@Component({
  selector: 'ddr-datepicker',
  templateUrl: './ddr-datepicker.component.html',
  styleUrl: './ddr-datepicker.component.scss',
  encapsulation: ViewEncapsulation.None,
  imports: [DdrInputGroupComponent, DdrDropdownComponent, DdrModalComponent, DdrTranslatePipe, NgTemplateOutlet],
})
export class DdrDatepickerComponent implements FormValueControl<Date | null> {

  public readonly constants: DdrConstantsService = inject(DdrConstantsService);
  private readonly ddrTranslate: DdrTranslateService = inject(DdrTranslateService);
  private readonly ddrModalService: DdrModalService = inject(DdrModalService);
  private readonly elementRef: ElementRef<HTMLElement> = inject(ElementRef);

  readonly label: InputSignal<string | undefined> = input<string | undefined>();
  readonly name: InputSignal<string> = input<string>('');
  readonly placeholder: InputSignal<string> = input<string>('');
  readonly icon: InputSignal<string> = input<string>('bi bi-calendar');
  readonly required: InputSignal<boolean> = input<boolean>(false);
  readonly disabled: InputSignal<boolean> = input<boolean>(false);
  readonly inline: InputSignal<boolean> = input<boolean>(false);
  readonly labelBold: InputSignal<boolean> = input<boolean>(false);
  readonly transparent: InputSignal<boolean> = input<boolean>(false);
  readonly size: InputSignal<DdrSize> = input<DdrSize>(this.constants.SIZE.MEDIUM);
  readonly tooltipText: InputSignal<string | undefined> = input<string | undefined>();
  readonly tooltipOrientation: InputSignal<DdrOrientationTooltip> = input<DdrOrientationTooltip>(this.constants.ORIENTATION.BOTTOM);
  readonly ariaLabel: InputSignal<string | undefined> = input<string | undefined>(undefined);
  readonly validate: InputSignal<boolean> = input<boolean>(false);
  readonly errors: InputSignal<readonly WithOptionalFieldTree<ValidationError>[]> = input<readonly WithOptionalFieldTree<ValidationError>[]>([]);
  readonly minDate: InputSignal<Date | null | undefined> = input<Date | null | undefined>(undefined);
  readonly maxDate: InputSignal<Date | null | undefined> = input<Date | null | undefined>(undefined);
  readonly numberOfMonths: InputSignal<number> = input<number>(1);
  readonly showMonthSelector: InputSignal<boolean> = input<boolean>(true);
  readonly showYearSelector: InputSignal<boolean> = input<boolean>(true);
  readonly inlineCalendar: InputSignal<boolean> = input<boolean>(false);
  readonly touchUI: InputSignal<boolean> = input<boolean>(false);
  readonly labelPreviousMonth: InputSignal<string> = input<string>('datepicker.previous.month');
  readonly labelNextMonth: InputSignal<string> = input<string>('datepicker.next.month');
  readonly labelSelectMonth: InputSignal<string> = input<string>('datepicker.select.month');
  readonly labelSelectYear: InputSignal<string> = input<string>('datepicker.select.year');

  public value: ModelSignal<Date | null> = model<Date | null>(null);

  readonly selectDate: OutputEmitterRef<Date> = output<Date>();

  readonly templateValidOutside = contentChild<TemplateRef<any> | null>('templateValid');
  readonly templateErrorsOutside = contentChild<TemplateRef<any> | null>('templateErrors');

  /** Id del ddr-modal que se usa con touchUI */
  public readonly modalId: string = `ddr-datepicker-modal-${nextId++}`;

  public showCalendar: WritableSignal<boolean> = signal<boolean>(false);
  /** Primer día del primer mes que se está mostrando en el calendario */
  public viewDate: WritableSignal<Date> = signal<Date>(this.firstDayOfMonth(new Date()));
  public dirtyInput: WritableSignal<boolean> = signal<boolean>(false);
  private readonly today: WritableSignal<Date> = signal<Date>(new Date());

  private readonly locale: Signal<string | undefined> = computed(() => this.ddrTranslate.currentLanguage() ?? undefined);

  public formattedValue: Signal<string> = computed<string>(() => this.formatDate(this.value()));

  public readonly monthsCount: Signal<number> = computed<number>(() => Math.max(1, Math.floor(this.numberOfMonths() || 1)));

  /** Primer mes que se puede mostrar según minDate */
  private readonly minMonth: Signal<Date | null> = computed<Date | null>(() => {
    const min = this.validDate(this.minDate());
    return min ? this.firstDayOfMonth(min) : null;
  });

  /** Último mes que se puede mostrar según maxDate */
  private readonly maxMonth: Signal<Date | null> = computed<Date | null>(() => {
    const max = this.validDate(this.maxDate());
    return max ? this.firstDayOfMonth(max) : null;
  });

  /** Nombres cortos de los días de la semana, empezando en lunes */
  public weekDays: Signal<string[]> = computed<string[]>(() =>
    // 1 de enero de 2024 fue lunes
    Array.from({ length: 7 }, (_, i) => this.intlFormat(new Date(2024, 0, 1 + i), { weekday: 'short' })),
  );

  public months: Signal<DdrDatepickerMonth[]> = computed<DdrDatepickerMonth[]>(() => {
    const view = this.viewDate();
    return Array.from({ length: this.monthsCount() }, (_, i) =>
      this.buildMonth(new Date(view.getFullYear(), view.getMonth() + i, 1)),
    );
  });

  public canGoPrevious: Signal<boolean> = computed<boolean>(() => {
    const min = this.minMonth();
    return !min || this.viewDate() > min;
  });

  public canGoNext: Signal<boolean> = computed<boolean>(() => {
    const max = this.maxMonth();
    const months = this.months();
    return !max || months[months.length - 1].date < max;
  });

  public monthOptions: Signal<DdrSelectItem<number>[]> = computed<DdrSelectItem<number>[]>(() => {
    const year = this.viewDate().getFullYear();
    const min = this.minMonth();
    const max = this.maxMonth();

    return Array.from({ length: 12 }, (_, month) => new Date(year, month, 1))
      .filter((date: Date) => (!min || date >= min) && (!max || date <= max))
      .map((date: Date) => ({
        label: this.capitalize(this.intlFormat(date, { month: 'long' })),
        value: date.getMonth(),
      }));
  });

  public yearOptions: Signal<DdrSelectItem<number>[]> = computed<DdrSelectItem<number>[]>(() => {
    const currentYear = this.today().getFullYear();
    const viewYear = this.viewDate().getFullYear();
    const min = this.minMonth();
    const max = this.maxMonth();
    const start = min ? min.getFullYear() : Math.min(currentYear - YEARS_BEFORE, viewYear);
    const end = max ? max.getFullYear() : Math.max(currentYear + YEARS_AFTER, viewYear);

    return Array.from({ length: Math.max(0, end - start + 1) }, (_, i) => ({
      label: String(start + i),
      value: start + i,
    }));
  });

  /** Errores de validación: los recibidos (Signal Forms) más los del propio datepicker */
  public currentErrors: Signal<readonly WithOptionalFieldTree<ValidationError>[]> = computed(() => {
    const errors = [...this.errors()];
    const hasError = (kind: string) => errors.some((error) => error.kind === kind);
    const value = this.validDate(this.value());
    const min = this.validDate(this.minDate());
    const max = this.validDate(this.maxDate());

    if (this.required() && !value && !hasError('required')) {
      errors.push(requiredError());
    }
    if (value && min && this.startOfDay(value) < this.startOfDay(min) && !hasError('minDate')) {
      errors.push(minDateError(min));
    }
    if (value && max && this.startOfDay(value) > this.startOfDay(max) && !hasError('maxDate')) {
      errors.push(maxDateError(max));
    }

    return errors;
  });

  constructor() {
    effect(() => {
      if (this.value() !== null) {
        this.dirtyInput.set(true);
      }
    });

    // En modo inline el calendario siempre está visible: se sitúa en el mes del valor y dentro de minDate/maxDate
    effect(() => {
      if (!this.inlineCalendar()) return;

      const value = this.validDate(this.value());
      this.minMonth();
      this.maxMonth();
      this.monthsCount();

      untracked(() => {
        const shown = !!value && this.months().some((month: DdrDatepickerMonth) =>
          month.date.getFullYear() === value.getFullYear() && month.date.getMonth() === value.getMonth());
        this.viewDate.set(this.clampView(shown || !value ? this.viewDate() : value));
      });
    });
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (!this.showCalendar() || this.touchUI() || this.inlineCalendar()) return;

    const path = event.composedPath?.() ?? [];
    const host = this.elementRef.nativeElement;
    const inside = path.length
      ? path.includes(host)
      : host.contains(event.target as Node | null);

    if (!inside) {
      this.closeCalendar();
    }
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.showCalendar()) {
      this.closeCalendar();
    }
  }

  toggleCalendar() {
    if (this.disabled()) return;

    if (this.showCalendar()) {
      this.closeCalendar();
    } else {
      this.openCalendar();
    }
  }

  openCalendar() {
    if (this.disabled() || this.inlineCalendar()) return;

    this.today.set(new Date());
    this.viewDate.set(this.clampView(this.value() ?? this.today()));
    this.showCalendar.set(true);

    if (this.touchUI()) {
      // Se abre en el siguiente ciclo para que el clic que lo abre no lo cierre como "clic fuera"
      setTimeout(() => this.ddrModalService.open(this.modalId));
    }
  }

  closeCalendar() {
    if (this.touchUI() && this.showCalendar()) {
      // Al cerrarse, el modal emite close y se llama a onCloseModal
      this.ddrModalService.close(this.modalId);
    }
    this.onCloseModal();
  }

  onCloseModal() {
    if (this.showCalendar()) {
      this.dirtyInput.set(true);
    }
    this.showCalendar.set(false);
  }

  previousMonth() {
    if (!this.canGoPrevious()) return;
    this.viewDate.update((date: Date) => new Date(date.getFullYear(), date.getMonth() - 1, 1));
  }

  nextMonth() {
    if (!this.canGoNext()) return;
    this.viewDate.update((date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 1));
  }

  onSelectMonth(item: DdrSelectItem<number>) {
    this.viewDate.update((date: Date) => this.clampView(new Date(date.getFullYear(), item.value, 1)));
  }

  onSelectYear(item: DdrSelectItem<number>) {
    this.viewDate.update((date: Date) => this.clampView(new Date(item.value, date.getMonth(), 1)));
  }

  onSelectDay(day: DdrDatepickerDay) {
    if (day.disabled) return;

    this.value.set(day.date);
    this.selectDate.emit(day.date);
    this.dirtyInput.set(true);

    if (!this.inlineCalendar()) {
      this.closeCalendar();
    }
  }

  private buildMonth(monthDate: Date): DdrDatepickerMonth {
    const year = monthDate.getFullYear();
    const month = monthDate.getMonth();
    const offset = (monthDate.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const value = this.value();
    const today = this.today();

    const days: (DdrDatepickerDay | null)[] = Array.from({ length: offset }, () => null);

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      days.push({
        date,
        day,
        selected: this.isSameDay(date, value),
        today: this.isSameDay(date, today),
        disabled: !this.isInRange(date),
        label: this.intlFormat(date, { dateStyle: 'full' }),
      });
    }

    return {
      date: monthDate,
      title: this.intlFormat(monthDate, { month: 'long', year: 'numeric' }),
      monthName: this.intlFormat(monthDate, { month: 'long' }),
      days,
    };
  }

  /** Ajusta el primer mes visible para que todos los meses mostrados estén entre minDate y maxDate */
  private clampView(date: Date): Date {
    let view = this.firstDayOfMonth(date);
    const min = this.minMonth();
    const max = this.maxMonth();

    if (max) {
      const lastStart = new Date(max.getFullYear(), max.getMonth() - (this.monthsCount() - 1), 1);
      if (view > lastStart) view = lastStart;
    }
    if (min && view < min) view = min;

    return view;
  }

  private isInRange(date: Date): boolean {
    const min = this.validDate(this.minDate());
    const max = this.validDate(this.maxDate());
    const day = this.startOfDay(date);
    return (!min || day >= this.startOfDay(min)) && (!max || day <= this.startOfDay(max));
  }

  private formatDate(date: Date | null): string {
    if (!this.validDate(date)) return '';

    const day = String(date!.getDate()).padStart(2, '0');
    const month = String(date!.getMonth() + 1).padStart(2, '0');
    return `${day}/${month}/${date!.getFullYear()}`;
  }

  private intlFormat(date: Date, options: Intl.DateTimeFormatOptions): string {
    try {
      return new Intl.DateTimeFormat(this.locale(), options).format(date);
    } catch {
      return new Intl.DateTimeFormat(undefined, options).format(date);
    }
  }

  private capitalize(text: string): string {
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  private validDate(date: Date | null | undefined): Date | null {
    return date instanceof Date && !isNaN(date.getTime()) ? date : null;
  }

  private firstDayOfMonth(date: Date): Date {
    return new Date(date.getFullYear(), date.getMonth(), 1);
  }

  private startOfDay(date: Date): number {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
  }

  private isSameDay(a: Date, b: Date | null): boolean {
    return !!b
      && a.getFullYear() === b.getFullYear()
      && a.getMonth() === b.getMonth()
      && a.getDate() === b.getDate();
  }
}
