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
import { DdrButtonComponent } from 'ddr-ng/components/button';
import { DdrInputGroupComponent } from 'ddr-ng/components/input-group';
import { DdrModalComponent, DdrModalService } from 'ddr-ng/modal';
import { DdrTranslatePipe, DdrTranslateService } from 'ddr-ng/translate';
import { DdrDatepickerMonthPosition, DdrDatepickerView, DdrOrientationDropdown, DdrOrientationTooltip, DdrSize } from 'ddr-ng/types';
import { DdrDatepickerDay } from './bean/ddr-datepicker-day';
import { DdrDatepickerMonth } from './bean/ddr-datepicker-month';
import { DdrDatepickerOption } from './bean/ddr-datepicker-option';
import { DdrDatepickerViewMode } from './bean/ddr-datepicker-view-mode';

/** Años que se muestran en cada página de la vista de años (4 filas de 3) */
const YEARS_PER_PAGE = 12;
/** Año mínimo y máximo por defecto, relativos al año actual */
const DEFAULT_YEARS_BEFORE = 100;
const DEFAULT_YEARS_AFTER = 10;
/** Formato por defecto de cada view */
const DEFAULT_FORMATS: Record<DdrDatepickerView, string> = { day: 'dd/MM/yyyy', month: 'MM/yyyy', year: 'yyyy' };
/** Partes del formato: yyyy/yy (año), dd/d (día), MM/M (mes en número) y MMMM/MMM (nombre del mes largo o corto) */
const DATE_TOKENS = /yyyy|yy|MMMM|MMM|MM|M|dd|d/g;
/** Con yy, el año de dos cifras se sitúa en la ventana de 100 años que va de 50 años antes a 49 después del actual */
const TWO_DIGIT_YEAR_WINDOW = 50;
/** Lunes como primer día de la semana por defecto */
const DEFAULT_FIRST_DAY_OF_WEEK = 1;

let nextId = 0;

@Component({
  selector: 'ddr-datepicker',
  templateUrl: './ddr-datepicker.component.html',
  styleUrl: './ddr-datepicker.component.scss',
  encapsulation: ViewEncapsulation.None,
  imports: [DdrButtonComponent, DdrInputGroupComponent, DdrModalComponent, DdrTranslatePipe, NgTemplateOutlet],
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
  /** Posición del mes de la fecha (o del actual) cuando se muestran varios meses: el primero, en el centro o el último */
  readonly currentMonthPosition: InputSignal<DdrDatepickerMonthPosition> = input<DdrDatepickerMonthPosition>(this.constants.DATEPICKER_MONTH_POSITION.FIRST);
  /** Año mínimo que se puede elegir. Por defecto, el año actual menos 100 */
  readonly minYear: InputSignal<number> = input<number>(new Date().getFullYear() - DEFAULT_YEARS_BEFORE);
  /** Año máximo que se puede elegir. Por defecto, el año actual más 10 */
  readonly maxYear: InputSignal<number> = input<number>(new Date().getFullYear() + DEFAULT_YEARS_AFTER);
  /** Permite pulsar el mes de la cabecera para elegirlo en una cuadrícula de meses */
  readonly changeMonth: InputSignal<boolean> = input<boolean>(true);
  /** Permite pulsar el año de la cabecera para elegirlo en una cuadrícula de años */
  readonly changeYear: InputSignal<boolean> = input<boolean>(true);
  readonly inlineCalendar: InputSignal<boolean> = input<boolean>(false);
  readonly touchUI: InputSignal<boolean> = input<boolean>(false);
  /** Hacia dónde se despliega el calendario respecto al input (no aplica con inlineCalendar ni touchUI) */
  readonly orientation: InputSignal<DdrOrientationDropdown> = input<DdrOrientationDropdown>(this.constants.ORIENTATION_DROPDOWN.BOTTOM);
  /** Muestra en el pie del calendario el botón para seleccionar el día de hoy */
  readonly showToday: InputSignal<boolean> = input<boolean>(false);
  /** Muestra en el pie del calendario el botón para borrar la fecha */
  readonly showClear: InputSignal<boolean> = input<boolean>(false);
  /** Rellena la cuadrícula con los días del mes anterior y siguiente, sombreados y no seleccionables */
  readonly showOtherMonths: InputSignal<boolean> = input<boolean>(false);
  /** Permite seleccionar los días del mes anterior y siguiente (requiere showOtherMonths) */
  readonly selectOtherMonths: InputSignal<boolean> = input<boolean>(false);
  /** Qué se selecciona: un día, un mes (día 1 del mes) o un año (1 de enero) */
  readonly view: InputSignal<DdrDatepickerView> = input<DdrDatepickerView>(this.constants.DATEPICKER_VIEW.DAY);
  /** Permite escribir la fecha en el input. Se valida al escribir (error date si no es válida) */
  readonly editable: InputSignal<boolean> = input<boolean>(false);
  /** Locale (BCP 47, p. ej. 'es', 'en-US', 'fr') para los nombres de meses y días. Por defecto, el idioma activo de DdrTranslate */
  readonly locale: InputSignal<string | undefined> = input<string | undefined>(undefined);
  /**
   * Formato de la fecha en el input y al escribirla (editable): yyyy/yy (año con 4 o 2 cifras), dd/d (día), MM/M (mes en número) y
   * MMM/MMMM (nombre corto o largo del mes en el locale) con cualquier separador, p. ej. 'MM/dd/yyyy', 'yyyy-MM-dd'
   * o 'dd MMM yyyy'. Por defecto, 'dd/MM/yyyy', 'MM/yyyy' o 'yyyy' según view
   */
  readonly dateFormat: InputSignal<string | undefined> = input<string | undefined>(undefined);
  /** Primer día de la semana del calendario: 0 domingo, 1 lunes... 6 sábado. Por defecto, lunes */
  readonly firstDayOfWeek: InputSignal<number> = input<number>(DEFAULT_FIRST_DAY_OF_WEEK);
  readonly labelPreviousMonth: InputSignal<string> = input<string>('datepicker.previous.month');
  readonly labelNextMonth: InputSignal<string> = input<string>('datepicker.next.month');
  readonly labelSelectMonth: InputSignal<string> = input<string>('datepicker.select.month');
  readonly labelSelectYear: InputSignal<string> = input<string>('datepicker.select.year');
  readonly labelPreviousYear: InputSignal<string> = input<string>('datepicker.previous.year');
  readonly labelNextYear: InputSignal<string> = input<string>('datepicker.next.year');
  readonly labelPreviousYears: InputSignal<string> = input<string>('datepicker.previous.years');
  readonly labelNextYears: InputSignal<string> = input<string>('datepicker.next.years');
  readonly labelToday: InputSignal<string> = input<string>('datepicker.today');
  readonly labelClear: InputSignal<string> = input<string>('datepicker.clear');

  public value: ModelSignal<Date | null> = model<Date | null>(null);

  readonly selectDate: OutputEmitterRef<Date> = output<Date>();
  readonly clearDate: OutputEmitterRef<void> = output<void>();

  readonly templateValidOutside = contentChild<TemplateRef<any> | null>('templateValid');
  readonly templateErrorsOutside = contentChild<TemplateRef<any> | null>('templateErrors');

  /** Id del ddr-modal que se usa con touchUI */
  public readonly modalId: string = `ddr-datepicker-modal-${nextId++}`;

  public showCalendar: WritableSignal<boolean> = signal<boolean>(false);
  /** Posición del calendario inline ya aplicada, para recolocarlo si cambia currentMonthPosition */
  private inlinePosition: DdrDatepickerMonthPosition | null = null;

  /** Primer día del primer mes que se está mostrando en el calendario */
  public viewDate: WritableSignal<Date> = signal<Date>(this.firstDayOfMonth(new Date()));
  public dirtyInput: WritableSignal<boolean> = signal<boolean>(false);
  /** Vista actual del calendario */
  public viewMode: WritableSignal<DdrDatepickerViewMode> = signal<DdrDatepickerViewMode>('day');
  /** Año que se muestra en la vista de meses */
  public pickerYear: WritableSignal<number> = signal<number>(new Date().getFullYear());
  /** Primer año de la página que se muestra en la vista de años */
  public yearPageStart: WritableSignal<number> = signal<number>(new Date().getFullYear());
  private readonly today: WritableSignal<Date> = signal<Date>(new Date());
  /** Texto escrito en el input (editable) mientras no se reformatea; null si se muestra el valor formateado */
  public typedText: WritableSignal<string | null> = signal<string | null>(null);
  /** El texto escrito no es una fecha válida */
  public invalidText: WritableSignal<boolean> = signal<boolean>(false);
  /** Último valor fijado al escribir, para distinguirlo de un cambio externo */
  private lastTypedValue: Date | null | undefined = undefined;

  /** Locale efectivo: el input locale o, si no se pasa, el idioma activo de DdrTranslate */
  private readonly effectiveLocale: Signal<string | undefined> = computed(() => this.locale() || this.ddrTranslate.currentLanguage() || undefined);

  public formattedValue: Signal<string> = computed<string>(() => this.formatDate(this.value()));

  /** Texto que se muestra en el input: lo escrito o el valor formateado */
  public inputValue: Signal<string> = computed<string>(() => this.typedText() ?? this.formattedValue());

  /** Nombres cortos y largos de los 12 meses en el locale, para MMM y MMMM */
  private readonly monthNames: Signal<{ short: string[]; long: string[] }> = computed(() => ({
    short: Array.from({ length: 12 }, (_, month) => this.intlFormat(new Date(2024, month, 1), { month: 'short' })),
    long: Array.from({ length: 12 }, (_, month) => this.intlFormat(new Date(2024, month, 1), { month: 'long' })),
  }));

  /** Formato efectivo: dateFormat o el de view */
  private readonly format: Signal<string> = computed<string>(() => this.dateFormat() || DEFAULT_FORMATS[this.view()]);

  /** Primer día de la semana efectivo (0-6); si firstDayOfWeek no es válido, lunes */
  private readonly weekStart: Signal<number> = computed<number>(() => {
    const day = this.firstDayOfWeek();
    return Number.isInteger(day) && day >= 0 && day <= 6 ? day : DEFAULT_FIRST_DAY_OF_WEEK;
  });

  /** Vista con la que se abre el calendario */
  private readonly initialViewMode: Signal<DdrDatepickerViewMode> = computed<DdrDatepickerViewMode>(() => this.view());

  public readonly monthsCount: Signal<number> = computed<number>(() => Math.max(1, Math.floor(this.numberOfMonths() || 1)));

  /** Fecha mínima efectiva: la más restrictiva entre minDate y el 1 de enero de minYear */
  private readonly effectiveMinDate: Signal<Date | null> = computed<Date | null>(() => {
    const minDate = this.validDate(this.minDate());
    const minYear = this.validYear(this.minYear());
    const fromYear = minYear !== null ? new Date(minYear, 0, 1) : null;
    if (!minDate) return fromYear;
    if (!fromYear) return minDate;
    return minDate > fromYear ? minDate : fromYear;
  });

  /** Fecha máxima efectiva: la más restrictiva entre maxDate y el 31 de diciembre de maxYear */
  private readonly effectiveMaxDate: Signal<Date | null> = computed<Date | null>(() => {
    const maxDate = this.validDate(this.maxDate());
    const maxYear = this.validYear(this.maxYear());
    const toYear = maxYear !== null ? new Date(maxYear, 11, 31) : null;
    if (!maxDate) return toYear;
    if (!toYear) return maxDate;
    return maxDate < toYear ? maxDate : toYear;
  });

  /** Primer mes que se puede mostrar */
  private readonly minMonth: Signal<Date | null> = computed<Date | null>(() => {
    const min = this.effectiveMinDate();
    return min ? this.firstDayOfMonth(min) : null;
  });

  /** Último mes que se puede mostrar */
  private readonly maxMonth: Signal<Date | null> = computed<Date | null>(() => {
    const max = this.effectiveMaxDate();
    return max ? this.firstDayOfMonth(max) : null;
  });

  private readonly minYearLimit: Signal<number | null> = computed<number | null>(() => this.minMonth()?.getFullYear() ?? null);
  private readonly maxYearLimit: Signal<number | null> = computed<number | null>(() => this.maxMonth()?.getFullYear() ?? null);

  /** Nombres cortos de los días de la semana, empezando en firstDayOfWeek */
  public weekDays: Signal<string[]> = computed<string[]>(() => {
    const start = this.weekStart();
    // 7 de enero de 2024 fue domingo (día 0)
    return Array.from({ length: 7 }, (_, i) => this.intlFormat(new Date(2024, 0, 7 + start + i), { weekday: 'short' }));
  });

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

  /** El día de hoy está dentro del rango permitido */
  public canSelectToday: Signal<boolean> = computed<boolean>(() => this.isPeriodInRange(this.today()));

  /** Vista de meses: los 12 meses de pickerYear */
  public monthCells: Signal<DdrDatepickerOption[]> = computed<DdrDatepickerOption[]>(() => {
    const year = this.pickerYear();
    const value = this.validDate(this.value());
    const today = this.today();
    const min = this.minMonth();
    const max = this.maxMonth();

    return Array.from({ length: 12 }, (_, month) => {
      const date = new Date(year, month, 1);
      return {
        value: month,
        label: this.capitalize(this.intlFormat(date, { month: 'short' })),
        selected: !!value && value.getFullYear() === year && value.getMonth() === month,
        current: today.getFullYear() === year && today.getMonth() === month,
        disabled: (!!min && date < min) || (!!max && date > max),
      };
    });
  });

  /** Vista de años: una página de YEARS_PER_PAGE años desde yearPageStart */
  public yearCells: Signal<DdrDatepickerOption[]> = computed<DdrDatepickerOption[]>(() => {
    const start = this.yearPageStart();
    const value = this.validDate(this.value());
    const currentYear = this.today().getFullYear();
    const min = this.minYearLimit();
    const max = this.maxYearLimit();

    return Array.from({ length: YEARS_PER_PAGE }, (_, i) => {
      const year = start + i;
      return {
        value: year,
        label: String(year),
        selected: value?.getFullYear() === year,
        current: currentYear === year,
        disabled: (min !== null && year < min) || (max !== null && year > max),
      };
    });
  });

  /** Título de la vista de años, p. ej. "2016 - 2027" */
  public yearPageTitle: Signal<string> = computed<string>(() => `${this.yearPageStart()} - ${this.yearPageStart() + YEARS_PER_PAGE - 1}`);

  public canGoPreviousYear: Signal<boolean> = computed<boolean>(() => {
    const min = this.minYearLimit();
    return min === null || this.pickerYear() > min;
  });

  public canGoNextYear: Signal<boolean> = computed<boolean>(() => {
    const max = this.maxYearLimit();
    return max === null || this.pickerYear() < max;
  });

  public canGoPreviousYears: Signal<boolean> = computed<boolean>(() => {
    const min = this.minYearLimit();
    return min === null || this.yearPageStart() > min;
  });

  public canGoNextYears: Signal<boolean> = computed<boolean>(() => {
    const max = this.maxYearLimit();
    return max === null || this.yearPageStart() + YEARS_PER_PAGE - 1 < max;
  });

  /** Errores de validación: los recibidos (Signal Forms) más los del propio datepicker */
  public currentErrors: Signal<readonly WithOptionalFieldTree<ValidationError>[]> = computed(() => {
    const errors = [...this.errors()];
    const hasError = (kind: string) => errors.some((error) => error.kind === kind);
    const value = this.validDate(this.value());
    const min = this.effectiveMinDate();
    const max = this.effectiveMaxDate();

    if (this.invalidText()) {
      if (!hasError('date')) errors.push({ kind: 'date' });
      return errors;
    }
    if (this.required() && !value && !hasError('required')) {
      errors.push(requiredError());
    }
    if (value && min && this.startOfPeriod(value) < this.startOfPeriod(min) && !hasError('minDate')) {
      errors.push(minDateError(min));
    }
    if (value && max && this.startOfPeriod(value) > this.startOfPeriod(max) && !hasError('maxDate')) {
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

    // Si el valor cambia por fuera de lo escrito (calendario, formulario...), se vuelve a mostrar formateado
    effect(() => {
      const value = this.value();
      untracked(() => {
        if (value !== this.lastTypedValue) {
          this.lastTypedValue = undefined;
          this.typedText.set(null);
          this.invalidText.set(false);
        }
      });
    });

    // En modo inline la vista inicial sigue al input view
    effect(() => {
      const mode = this.initialViewMode();
      if (!this.inlineCalendar()) return;
      untracked(() => this.resetPickerView(mode));
    });

    // En modo inline el calendario siempre está visible: se sitúa en el mes del valor y dentro de minDate/maxDate
    effect(() => {
      if (!this.inlineCalendar()) return;

      const value = this.validDate(this.value());
      const position = this.currentMonthPosition();
      this.minMonth();
      this.maxMonth();
      this.monthsCount();

      untracked(() => {
        // La primera vez (o si cambia la posición) se coloca el mes del valor o el actual en su posición
        if (this.inlinePosition !== position) {
          this.inlinePosition = position;
          this.viewDate.set(this.viewFor(value ?? this.today()));
          return;
        }
        const shown = !!value && this.months().some((month: DdrDatepickerMonth) =>
          month.date.getFullYear() === value.getFullYear() && month.date.getMonth() === value.getMonth());
        this.viewDate.set(shown || !value ? this.clampView(this.viewDate()) : this.viewFor(value));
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
    this.viewDate.set(this.viewFor(this.value() ?? this.today()));
    this.resetPickerView(this.initialViewMode());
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
    this.viewMode.set(this.initialViewMode());
  }

  /** Abre el calendario al pulsar el input; si es editable no lo cierra, para poder seguir escribiendo */
  onClickInput() {
    if (this.editable()) {
      if (!this.showCalendar()) this.openCalendar();
    } else {
      this.toggleCalendar();
    }
  }

  /** Texto escrito en el input (editable) */
  onTyped(text: string) {
    if (!this.editable()) return;

    this.typedText.set(text);
    this.dirtyInput.set(true);

    const trimmed = text.trim();
    const date = trimmed ? this.parseDate(trimmed) : null;
    const invalid = !!trimmed && !date;
    this.invalidText.set(invalid);

    const current = this.validDate(this.value());
    const changed = date ? !current || date.getTime() !== current.getTime() : current !== null;
    if (!changed) return;

    this.lastTypedValue = date;
    this.value.set(date);
    if (date) {
      this.selectDate.emit(date);
      this.viewDate.set(this.viewFor(date));
    }
  }

  /** Al salir del input se muestra la fecha con su formato si es válida */
  onFocusLost() {
    if (this.typedText() !== null && !this.invalidText()) {
      this.typedText.set(null);
    }
  }

  previousMonth() {
    if (!this.canGoPrevious()) return;
    this.viewDate.update((date: Date) => new Date(date.getFullYear(), date.getMonth() - 1, 1));
  }

  nextMonth() {
    if (!this.canGoNext()) return;
    this.viewDate.update((date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 1));
  }

  /** Pasa a la vista de meses del año que se está mostrando */
  openMonthView() {
    if (!this.changeMonth()) return;
    this.pickerYear.set(this.viewDate().getFullYear());
    this.viewMode.set('month');
  }

  /** Pasa a la vista de años, en la página que contiene el año que se está mostrando */
  openYearView() {
    if (!this.changeYear()) return;
    const year = this.viewMode() === 'month' ? this.pickerYear() : this.viewDate().getFullYear();
    this.yearPageStart.set(this.yearPageFor(year));
    this.viewMode.set('year');
  }

  previousYear() {
    if (!this.canGoPreviousYear()) return;
    this.pickerYear.update((year: number) => year - 1);
  }

  nextYear() {
    if (!this.canGoNextYear()) return;
    this.pickerYear.update((year: number) => year + 1);
  }

  previousYears() {
    if (!this.canGoPreviousYears()) return;
    this.yearPageStart.update((start: number) => start - YEARS_PER_PAGE);
  }

  nextYears() {
    if (!this.canGoNextYears()) return;
    this.yearPageStart.update((start: number) => start + YEARS_PER_PAGE);
  }

  onSelectMonth(cell: DdrDatepickerOption) {
    if (cell.disabled) return;
    if (this.view() === this.constants.DATEPICKER_VIEW.MONTH) {
      this.selectValue(new Date(this.pickerYear(), cell.value, 1));
      return;
    }
    this.viewDate.set(this.clampView(new Date(this.pickerYear(), cell.value, 1)));
    this.viewMode.set('day');
  }

  onSelectYear(cell: DdrDatepickerOption) {
    if (cell.disabled) return;

    if (this.view() === this.constants.DATEPICKER_VIEW.YEAR) {
      this.selectValue(new Date(cell.value, 0, 1));
      return;
    }

    if (this.view() === this.constants.DATEPICKER_VIEW.MONTH || this.changeMonth()) {
      // Después del año se elige el mes
      this.pickerYear.set(cell.value);
      this.viewMode.set('month');
    } else {
      this.viewDate.update((date: Date) => this.clampView(new Date(cell.value, date.getMonth(), 1)));
      this.viewMode.set('day');
    }
  }

  onSelectDay(day: DdrDatepickerDay) {
    if (day.disabled) return;
    this.selectValue(day.date);
  }

  private selectValue(date: Date) {
    this.typedText.set(null);
    this.invalidText.set(false);
    this.value.set(date);
    this.selectDate.emit(date);
    this.dirtyInput.set(true);

    if (!this.inlineCalendar()) {
      this.closeCalendar();
    }
  }

  /** Selecciona el día de hoy */
  selectToday() {
    const now = new Date();
    this.today.set(now);
    if (!this.canSelectToday()) return;

    const today = new Date(this.startOfPeriod(now));
    this.viewDate.set(this.viewFor(today));
    this.resetPickerView(this.initialViewMode());
    this.selectValue(today);
  }

  /** Borra la fecha seleccionada */
  clear() {
    this.typedText.set(null);
    this.invalidText.set(false);
    this.value.set(null);
    this.clearDate.emit();
    this.dirtyInput.set(true);

    if (!this.inlineCalendar()) {
      this.closeCalendar();
    }
  }

  private buildMonth(monthDate: Date): DdrDatepickerMonth {
    const year = monthDate.getFullYear();
    const month = monthDate.getMonth();
    const offset = (monthDate.getDay() - this.weekStart() + 7) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const value = this.value();
    const today = this.today();
    const showOther = this.showOtherMonths();
    const selectOther = showOther && this.selectOtherMonths();

    const buildDay = (date: Date, otherMonth: boolean): DdrDatepickerDay => ({
      date,
      day: date.getDate(),
      selected: this.isSameDay(date, value),
      today: this.isSameDay(date, today),
      disabled: (otherMonth && !selectOther) || !this.isInRange(date),
      label: this.intlFormat(date, { dateStyle: 'full' }),
      otherMonth,
    });

    // Huecos antes del día 1: días del mes anterior o null
    const days: (DdrDatepickerDay | null)[] = Array.from({ length: offset }, (_, i) =>
      showOther ? buildDay(new Date(year, month, i - offset + 1), true) : null);

    for (let day = 1; day <= daysInMonth; day++) {
      days.push(buildDay(new Date(year, month, day), false));
    }

    // Se completa la última semana con los días del mes siguiente
    if (showOther) {
      const trailing = (7 - (days.length % 7)) % 7;
      for (let i = 1; i <= trailing; i++) {
        days.push(buildDay(new Date(year, month + 1, i), true));
      }
    }

    const monthName = this.intlFormat(monthDate, { month: 'long' });

    return {
      date: monthDate,
      // Mes y año separados por un espacio (Intl añadiría "de" en algunos idiomas, p. ej. "marzo de 2025")
      title: `${monthName} ${year}`,
      monthName,
      days,
    };
  }

  /** Ajusta el primer mes visible para que todos los meses mostrados estén entre minDate y maxDate */
  /** Primer mes visible para que el mes de `date` quede en la posición de currentMonthPosition, dentro de minDate/maxDate */
  private viewFor(date: Date): Date {
    const count = this.monthsCount();
    let before = 0;
    switch (this.currentMonthPosition()) {
      case this.constants.DATEPICKER_MONTH_POSITION.CENTER: before = Math.floor((count - 1) / 2); break;
      case this.constants.DATEPICKER_MONTH_POSITION.LAST: before = count - 1; break;
    }
    return this.clampView(new Date(date.getFullYear(), date.getMonth() - before, 1));
  }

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

  /** Primer año de la página de años que contiene `year`; las páginas se alinean con el año mínimo si lo hay */
  private yearPageFor(year: number): number {
    const base = this.minYearLimit() ?? 0;
    const offset = ((year - base) % YEARS_PER_PAGE + YEARS_PER_PAGE) % YEARS_PER_PAGE;
    return year - offset;
  }

  private isInRange(date: Date): boolean {
    const min = this.effectiveMinDate();
    const max = this.effectiveMaxDate();
    const day = this.startOfDay(date);
    return (!min || day >= this.startOfDay(min)) && (!max || day <= this.startOfDay(max));
  }

  private formatDate(date: Date | null): string {
    if (!this.validDate(date)) return '';

    const day = date!.getDate();
    const month = date!.getMonth() + 1;
    const values: Record<string, string> = {
      yyyy: String(date!.getFullYear()).padStart(4, '0'),
      yy: String(date!.getFullYear() % 100).padStart(2, '0'),
      dd: String(day).padStart(2, '0'),
      d: String(day),
      MM: String(month).padStart(2, '0'),
      M: String(month),
      MMM: this.monthNames().short[month - 1],
      MMMM: this.monthNames().long[month - 1],
    };
    return this.format().replace(DATE_TOKENS, (token: string) => values[token]);
  }

  /**
   * Convierte el texto escrito en fecha según el formato (dateFormat o el de view).
   * Los días y meses admiten una o dos cifras y los separadores "/", "-" y "." son intercambiables.
   * Devuelve null si el texto no sigue el formato o no es una fecha real.
   */
  private parseDate(text: string): Date | null {
    const order: string[] = [];
    const source = this.format().replace(/yyyy|yy|MMMM|MMM|MM|M|dd|d|[\s\S]/g, (part: string) => {
      switch (part) {
        case 'yyyy': order.push('y'); return '(\\d{4})';
        case 'yy': order.push('Y'); return '(\\d{2})';
        case 'dd': case 'd': order.push('d'); return '(\\d{1,2})';
        case 'MM': case 'M': order.push('M'); return '(\\d{1,2})';
        // Nombre del mes: letras con un punto final opcional (p. ej. "sept.")
        case 'MMMM': case 'MMM': order.push('N'); return '(\\p{L}+\\.?)';
        default:
          if (/[\/.-]/.test(part)) return '[\\/.-]';
          if (/\s/.test(part)) return '\\s+';
          return part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      }
    });
    if (!order.includes('y') && !order.includes('Y')) return null;

    const match = new RegExp(`^${source}$`, 'u').exec(text);
    if (!match) return null;

    // Mes por nombre: se acepta el corto o el largo del locale, sin distinguir mayúsculas, tildes ni el punto final
    const nameIndex = order.indexOf('N');
    let monthFromName = -1;
    if (nameIndex !== -1) {
      const name = this.normalizeMonthName(match[nameIndex + 1]);
      const { short, long } = this.monthNames();
      monthFromName = short.findIndex((month: string) => this.normalizeMonthName(month) === name);
      if (monthFromName === -1) monthFromName = long.findIndex((month: string) => this.normalizeMonthName(month) === name);
      if (monthFromName === -1) return null;
    }

    const part = (token: string, fallback: number): number => {
      const index = order.indexOf(token);
      return index === -1 ? fallback : Number(match[index + 1]);
    };
    const year = order.includes('y') ? part('y', 0) : this.expandTwoDigitYear(part('Y', 0));
    const month = monthFromName !== -1 ? monthFromName : part('M', 1) - 1;
    const day = part('d', 1);

    const date = new Date(year, month, day);
    date.setFullYear(year);
    return date.getFullYear() === year && date.getMonth() === month && date.getDate() === day ? date : null;
  }

  /** Convierte un año de dos cifras en el año completo más cercano al actual (de 50 años antes a 49 después) */
  private expandTwoDigitYear(shortYear: number): number {
    const current = new Date().getFullYear();
    let year = current - (current % 100) + shortYear;
    if (year > current + TWO_DIGIT_YEAR_WINDOW - 1) year -= 100;
    if (year < current - TWO_DIGIT_YEAR_WINDOW) year += 100;
    return year;
  }

  private normalizeMonthName(name: string): string {
    return name.normalize('NFD').replace(/\p{M}/gu, '').replace(/\.$/, '').toLocaleLowerCase();
  }

  /** Pone el calendario en la vista indicada, situando el año y la página de años en el mes que se muestra */
  private resetPickerView(mode: DdrDatepickerViewMode) {
    const year = this.viewDate().getFullYear();
    this.pickerYear.set(year);
    this.yearPageStart.set(this.yearPageFor(year));
    this.viewMode.set(mode);
  }

  /** Comprueba si el día, mes o año (según view) de la fecha está dentro del rango permitido */
  private isPeriodInRange(date: Date): boolean {
    const min = this.effectiveMinDate();
    const max = this.effectiveMaxDate();
    const period = this.startOfPeriod(date);
    return (!min || period >= this.startOfPeriod(min)) && (!max || period <= this.startOfPeriod(max));
  }

  /** Inicio del día, del mes o del año (según view) de la fecha */
  private startOfPeriod(date: Date): number {
    switch (this.view()) {
      case this.constants.DATEPICKER_VIEW.YEAR: return new Date(date.getFullYear(), 0, 1).getTime();
      case this.constants.DATEPICKER_VIEW.MONTH: return new Date(date.getFullYear(), date.getMonth(), 1).getTime();
      default: return this.startOfDay(date);
    }
  }

  private intlFormat(date: Date, options: Intl.DateTimeFormatOptions): string {
    try {
      return new Intl.DateTimeFormat(this.effectiveLocale(), options).format(date);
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

  private validYear(year: number | null | undefined): number | null {
    return typeof year === 'number' && Number.isInteger(year) ? year : null;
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
