import {
  Component,
  computed,
  effect,
  inject,
  input,
  InputSignal,
  InputSignalWithTransform,
  model,
  ModelSignal,
  output,
  OutputEmitterRef,
  Signal,
  signal,
  untracked,
  ViewEncapsulation,
  WritableSignal,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { DdrBadgePillComponent } from 'ddr-ng/components/badge-pill';
import { DdrButtonComponent } from 'ddr-ng/components/button';
import { DdrCheckboxComponent } from 'ddr-ng/components/checkbox';
import { DdrSelectItem } from 'ddr-ng/models';
import { DdrNoDataComponent } from 'ddr-ng/components/no-data';
import { DdrConstantsService } from 'ddr-ng/constants';
import { DdrTooltipDirective } from 'ddr-ng/directives/tooltip';
import { DdrTranslatePipe, DdrTranslateService } from 'ddr-ng/translate';
import { DdrSlotStatus, DdrStatusBadge } from 'ddr-ng/types';
import { DdrAvailability, DdrBlockedRange, DdrBusyRange, DdrDayReason, DdrSlot } from './bean/ddr-availability';
import {
  atMinutes,
  isoWeek,
  isoWeekDays,
  isoWeeksInYear,
  isSameDay,
  MINUTES_DAY,
  toDate,
  toEndMinutes,
  toHour,
  toMinutes,
  updateAvailability,
} from './utils/ddr-grid-availability.utils';

@Component({
  selector: 'ddr-grid-availability',
  templateUrl: './ddr-grid-availability.component.html',
  styleUrl: './ddr-grid-availability.component.scss',
  encapsulation: ViewEncapsulation.None,
  imports: [DdrBadgePillComponent, DdrButtonComponent, DdrCheckboxComponent, DdrNoDataComponent, DdrTooltipDirective, NgTemplateOutlet, DdrTranslatePipe],
})
export class DdrGridAvailabilityComponent {

  public readonly constants: DdrConstantsService = inject(DdrConstantsService);
  private readonly translateService: DdrTranslateService = inject(DdrTranslateService);

  readonly availability: ModelSignal<DdrAvailability[]> = model<DdrAvailability[]>([]);
  readonly busy: InputSignal<DdrBusyRange[]> = input<DdrBusyRange[]>([]);
  readonly blocked: InputSignal<DdrBlockedRange[]> = input<DdrBlockedRange[]>([]);
  readonly minuteInterval: InputSignalWithTransform<number, string | number> = input<number, string | number>(30, {
    transform: (value: string | number) => {
      const numericValue: number = Number(value);
      if (Number.isNaN(numericValue)) {
        return 30;
      }
      return Math.min(Math.max(numericValue, 1), 60);
    },
  });
  readonly readonly: InputSignal<boolean> = input<boolean>(false);
  readonly multiple: InputSignal<boolean> = input<boolean>(false);
  readonly selectedSlots: ModelSignal<DdrSlot[]> = model<DdrSlot[]>([]);
  readonly repeatWeekly: ModelSignal<boolean> = model<boolean>(false);
  readonly showRepeatWeekly: InputSignal<boolean> = input<boolean>(true);
  readonly hideNotAvailableHours: InputSignal<boolean> = input<boolean>(false);
  readonly showDays: InputSignal<boolean> = input<boolean>(false);
  readonly navigateWeeks: InputSignal<boolean> = input<boolean>(false);
  readonly slotDuration: InputSignal<number> = input<number>(0);
  readonly locale: InputSignal<string | undefined> = input<string | undefined>();
  readonly note: InputSignal<string | undefined> = input<string | undefined>();
  readonly labelWeek: InputSignal<string> = input<string>('grid.availability.week');
  readonly labelPreviousWeek: InputSignal<string> = input<string>('grid.availability.previous.week');
  readonly labelNextWeek: InputSignal<string> = input<string>('grid.availability.next.week');
  readonly labelNoData: InputSignal<string> = input<string>('grid.availability.no.data');
  readonly labelRepeatWeekly: InputSignal<string> = input<string>('grid.availability.repeat.weekly');
  readonly labelNoSlotsWeek: InputSignal<string> = input<string>('grid.availability.no.slots.week');
  readonly labelViewNextWeek: InputSignal<string> = input<string>('grid.availability.view.next.week');
  readonly iconNoData: InputSignal<string> = input<string>('bi bi-calendar-x');

  readonly selectSlot: OutputEmitterRef<DdrSlot> = output<DdrSlot>();

  private readonly initialWeek: { year: number; week: number } = isoWeek(new Date());
  public currentWeek: WritableSignal<{ year: number; week: number }> = signal<{ year: number; week: number }>(this.initialWeek);

  public canGoPrevious: Signal<boolean> = computed<boolean>(() =>
    this.currentWeek().year > this.initialWeek.year ||
    (this.currentWeek().year === this.initialWeek.year && this.currentWeek().week > this.initialWeek.week));

  public days: Signal<Date[]> = computed<Date[]>(() => isoWeekDays(this.currentWeek().year, this.currentWeek().week));

  public hours: Signal<string[]> = computed<string[]>(() => {
    const hours: string[] = [];
    for (let minutes = 0; minutes < MINUTES_DAY; minutes += this.minuteInterval()) {
      hours.push(toHour(minutes));
    }
    return hours;
  });

  private effectiveLocale: Signal<string | undefined> = computed<string | undefined>(
    () => this.locale() || this.translateService.currentLanguage() || undefined);

  public dayNames: Signal<string[]> = computed<string[]>(() => {
    const format: Intl.DateTimeFormat = this.dateFormat({ weekday: 'long' });
    return this.days().map((day: Date) => this.capitalize(format.format(day)));
  });

  public monthNames: Signal<string[]> = computed<string[]>(() => {
    const format: Intl.DateTimeFormat = this.dateFormat({ month: 'long' });
    return this.days().map((day: Date) => this.capitalize(format.format(day)));
  });

  public slots: Signal<DdrSlot[]> = computed<DdrSlot[]>(() => this.generateSlots());

  public rows: Signal<{ hour: string; slots: DdrSlot[] }[]> = computed<{ hour: string; slots: DdrSlot[] }[]>(() =>
    this.hours()
      .map((hour: string) => ({ hour, slots: this.slots().filter((slot: DdrSlot) => slot.startHour === hour) }))
      .filter((row: { hour: string; slots: DdrSlot[] }) => !this.hideNotAvailableHours() ||
        row.slots.some((slot: DdrSlot) => slot.status !== this.constants.SLOT_STATUS.NO_AVAILABLE)));

  // Solo lectura sin ningún hueco disponible (libre, ocupado o no reservable) en la semana: se muestra ddr-no-data
  public noData: Signal<boolean> = computed<boolean>(() => this.readonly() &&
    this.slots().every((slot: DdrSlot) => slot.status === this.constants.SLOT_STATUS.NO_AVAILABLE));

  // En solo lectura sin ninguna franja ninguna semana tendrá huecos: la navegación por semanas no aporta nada
  public showNavigation: Signal<boolean> = computed<boolean>(() =>
    this.navigateWeeks() && !(this.readonly() && this.availability().length === 0));

  // Sin huecos libres esta semana pero con franjas configuradas: los huecos han pasado o están bloqueados (vacaciones,
  // enfermedad...), así que se mantienen los días con el motivo de cada uno y se ofrece la semana siguiente en lugar de
  // ddr-no-data. Con alguna ocupación se pinta la rejilla, que ya explica por qué no hay huecos
  public emptyWeek: Signal<boolean> = computed<boolean>(() => this.readonly() && this.availability().length > 0 &&
    this.slots().every((slot: DdrSlot) =>
      slot.status === this.constants.SLOT_STATUS.NO_AVAILABLE || slot.status === this.constants.SLOT_STATUS.BLOCKED));

  // Motivo por el que cada día de la semana no tiene huecos: pasado, bloqueado (con sus motivos) o sin franjas ese día
  public dayReasons: Signal<DdrDayReason[]> = computed<DdrDayReason[]>(() => {
    const today: Date = new Date();
    today.setHours(0, 0, 0, 0);
    return this.days().map((day: Date, index: number) => {
      const dayweek: number = (index + 1) % 7;
      if (this.showDays() && day.getTime() < today.getTime()) {
        return { type: 'past' };
      }
      const blocked: DdrSlot[] = this.slots().filter((slot: DdrSlot) =>
        slot.dayweek === dayweek && slot.status === this.constants.SLOT_STATUS.BLOCKED);
      if (blocked.length > 0) {
        // Motivos distintos del día, en orden; sin motivo se muestra el estado bloqueado
        const reasons: string[] = [...new Set(blocked.map((slot: DdrSlot) => slot.reason ?? 'grid.availability.status.blocked'))];
        return { type: 'blocked', reasons };
      }
      const hasSchedule: boolean = this.availability().some((item: DdrAvailability) => item.dayweek === dayweek);
      return { type: hasSchedule ? 'past' : 'no-schedule' };
    });
  });

  // Opción única del ddr-checkbox "repetir cada semana" y su valor
  public repeatWeeklyOptions: Signal<DdrSelectItem<boolean>[]> = computed<DdrSelectItem<boolean>[]>(() =>
    [{ label: this.labelRepeatWeekly(), value: true }]);
  public repeatWeeklyValue: Signal<boolean[]> = computed<boolean[]>(() => this.repeatWeekly() ? [true] : []);

  constructor() {
    // Los huecos seleccionados siempre llevan el valor actual de repeatWeekly
    effect(() => {
      const repeatWeekly: boolean = this.repeatWeekly();
      untracked(() => {
        const selected: DdrSlot[] = this.selectedSlots();
        if (selected.some((slot: DdrSlot) => slot.repeatWeekly !== repeatWeekly)) {
          this.selectedSlots.set(selected.map((slot: DdrSlot) => ({ ...slot, repeatWeekly })));
        }
      });
    });
  }

  private generateSlots(): DdrSlot[] {
    const slots: DdrSlot[] = [];
    const now: Date = new Date();
    const interval: number = this.minuteInterval();
    const duration: number = this.slotDuration() > 0 ? this.slotDuration() * 60 : interval;
    // Se comparan instantes, no días: un rango puede durar varios días (vacaciones) o cruzar la medianoche
    const busy: { start: Date; end: Date }[] = this.busy().map((range: DdrBusyRange) => ({
      start: toDate(range.startDate),
      end: toDate(range.endDate),
    }));
    const blocked: { start: Date; end: Date; reason?: string }[] = this.blocked().map((range: DdrBlockedRange) => ({
      start: toDate(range.startDate),
      end: toDate(range.endDate),
      reason: range.reason,
    }));

    let id = 1;
    for (const hour of this.hours()) {
      const start: number = toMinutes(hour);
      for (let index = 0; index < 7; index++) {
        const day: Date = this.days()[index];
        const dayweek: number = (index + 1) % 7;
        const slotStart: Date = atMinutes(day, start);
        const slotEnd: Date = atMinutes(day, start + interval);
        const past: boolean = this.showDays() && now.getTime() > slotStart.getTime();

        const found: DdrAvailability | undefined = past ? undefined : this.availability().find((item: DdrAvailability) =>
          item.dayweek === dayweek && start >= toMinutes(item.startHour) && start < toEndMinutes(item.endHour));

        let status: DdrSlotStatus = this.constants.SLOT_STATUS.NO_AVAILABLE;
        let reason: string | undefined;
        // Un bloqueo (vacaciones, enfermedad...) que toca el hueco tiene prioridad sobre las ocupaciones
        const block = found ? blocked.find((range) => slotStart < range.end && slotEnd > range.start) : undefined;
        if (block) {
          status = this.constants.SLOT_STATUS.BLOCKED;
          reason = block.reason;
        } else if (found) {
          const bookingEnd: Date = atMinutes(day, start + duration);
          if (busy.some((range) => slotStart >= range.start && slotEnd <= range.end)) {
            status = this.constants.SLOT_STATUS.BUSY;
          } else if (
            (this.slotDuration() > 0 && start + duration > toEndMinutes(found.endHour)) ||
            busy.some((range) => slotStart < range.end && bookingEnd > range.start) ||
            blocked.some((range) => slotStart < range.end && bookingEnd > range.start)
          ) {
            status = this.constants.SLOT_STATUS.NOT_BOOKABLE;
          } else {
            status = this.constants.SLOT_STATUS.FREE;
          }
        }

        slots.push({
          id: id++,
          dayweek,
          date: this.showDays() ? day : undefined,
          startHour: hour,
          endHour: toHour(start + interval),
          status,
          ...(reason ? { reason } : {}),
        });
      }
    }
    return slots;
  }

  badgeType(slot: DdrSlot): DdrStatusBadge {
    switch (slot.status) {
      case this.constants.SLOT_STATUS.FREE:
        return this.constants.BADGE.SUCCESS;
      case this.constants.SLOT_STATUS.BUSY:
        return this.constants.BADGE.DANGER;
      case this.constants.SLOT_STATUS.NOT_BOOKABLE:
        return this.constants.BADGE.WARNING;
      default:
        return this.constants.BADGE.INFO;
    }
  }

  isSelectable(slot: DdrSlot): boolean {
    if (this.readonly()) {
      return slot.status === this.constants.SLOT_STATUS.FREE;
    }
    const past: boolean = !!slot.date && new Date().getTime() > atMinutes(slot.date, toMinutes(slot.startHour)).getTime();
    return !past && (slot.status === this.constants.SLOT_STATUS.FREE || slot.status === this.constants.SLOT_STATUS.NO_AVAILABLE);
  }

  slotText(slot: DdrSlot, dayIndex: number): string {
    let status: string = this.translateService.getTranslate('grid.availability.status.' + slot.status);
    if (slot.reason) {
      status += ': ' + this.translateService.getTranslate(slot.reason);
    }
    return `${this.dayNames()[dayIndex]} ${slot.startHour} - ${slot.endHour} | ${status}`;
  }

  onClickSlot(slot: DdrSlot) {
    if (!this.isSelectable(slot)) {
      return;
    }
    if (this.readonly()) {
      const selected: DdrSlot = { ...slot, repeatWeekly: this.repeatWeekly() };
      if (this.multiple()) {
        this.selectedSlots.update((slots: DdrSlot[]) => this.isSelected(slot)
          ? slots.filter((item: DdrSlot) => !this.isSameSlot(item, slot))
          : [...slots, selected]);
      } else {
        this.selectSlot.emit(selected);
      }
      return;
    }
    const start: number = toMinutes(slot.startHour);
    this.availability.set(updateAvailability(
      this.availability(),
      slot.dayweek,
      start,
      start + this.minuteInterval(),
      slot.status === this.constants.SLOT_STATUS.NO_AVAILABLE,
    ));
  }

  isSelected(slot: DdrSlot): boolean {
    return this.selectedSlots().some((item: DdrSlot) => this.isSameSlot(item, slot));
  }

  onChangeRepeatWeekly(values: boolean[]) {
    this.repeatWeekly.set(values.length > 0);
  }

  // Con fechas se compara el día concreto; sin ellas, el día de la semana
  private isSameSlot(a: DdrSlot, b: DdrSlot): boolean {
    if (a.startHour !== b.startHour) {
      return false;
    }
    if (a.date && b.date) {
      return isSameDay(a.date, b.date);
    }
    return !a.date && !b.date && a.dayweek === b.dayweek;
  }

  nextWeek() {
    this.currentWeek.update(({ year, week }: { year: number; week: number }) =>
      week < isoWeeksInYear(year) ? { year, week: week + 1 } : { year: year + 1, week: 1 });
  }

  previousWeek() {
    if (!this.canGoPrevious()) {
      return;
    }
    this.currentWeek.update(({ year, week }: { year: number; week: number }) =>
      week > 1 ? { year, week: week - 1 } : { year: year - 1, week: isoWeeksInYear(year - 1) });
  }

  private dateFormat(options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
    try {
      return new Intl.DateTimeFormat(this.effectiveLocale(), options);
    } catch {
      return new Intl.DateTimeFormat(undefined, options);
    }
  }

  private capitalize(text: string): string {
    return text.charAt(0).toUpperCase() + text.slice(1);
  }
}
