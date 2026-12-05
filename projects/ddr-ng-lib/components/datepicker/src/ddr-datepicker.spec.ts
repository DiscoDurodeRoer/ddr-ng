import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { form, FormField, required } from '@angular/forms/signals';
import { By } from '@angular/platform-browser';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { expect, describe, it, vi, beforeEach, afterEach } from 'vitest';
import { DdrDatepickerComponent } from './ddr-datepicker.component';

const INPUT_SELECTOR = '.ddr-input__input-container__input';
const BUTTON_SELECTOR = '.ddr-input-group__button button';
const CALENDAR_SELECTOR = '.ddr-datepicker__calendar';
const DAY_SELECTOR = 'button.ddr-datepicker__day';

describe('DdrDatepickerComponent', () => {
  let fixture: ComponentFixture<DdrDatepickerComponent>;
  let component: DdrDatepickerComponent;

  const getInput = (): HTMLInputElement => fixture.debugElement.query(By.css(INPUT_SELECTOR)).nativeElement;
  const getButton = (): HTMLButtonElement => fixture.debugElement.query(By.css(BUTTON_SELECTOR)).nativeElement;
  const getCalendar = (): HTMLElement | null => fixture.nativeElement.querySelector(CALENDAR_SELECTOR);
  const getDays = (): HTMLButtonElement[] => Array.from(fixture.nativeElement.querySelectorAll(DAY_SELECTOR));
  const getCells = (): HTMLButtonElement[] => Array.from(fixture.nativeElement.querySelectorAll('.ddr-datepicker__cell button'));
  const getNavs = (): HTMLButtonElement[] => Array.from(fixture.nativeElement.querySelectorAll('.ddr-datepicker__nav'));
  const getTitleMonth = (): HTMLButtonElement => fixture.nativeElement.querySelector('.ddr-datepicker__title-month button')
    ?? fixture.nativeElement.querySelector('.ddr-datepicker__title-button button');
  const getTitleYear = (): HTMLButtonElement => fixture.nativeElement.querySelector('.ddr-datepicker__title-year button')
    ?? fixture.nativeElement.querySelector('.ddr-datepicker__title-button button');

  const openCalendar = () => {
    getButton().click();
    fixture.detectChanges();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DdrDatepickerComponent],
      providers: [provideHttpClient(withXhr())],
    }).compileComponents();

    fixture = TestBed.createComponent(DdrDatepickerComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.detectChanges();

    expect(component, 'El componente debe crearse').toBeTruthy();
    expect(fixture.nativeElement.querySelector('.ddr-datepicker'), 'Debe pintarse el contenedor').not.toBeNull();
    expect(getInput().readOnly, 'El input debe ser de solo lectura').toBe(true);
    expect(getCalendar(), 'El calendario debe estar cerrado por defecto').toBeNull();
  });

  it('should show the value formatted as dd/MM/yyyy', () => {
    component.value.set(new Date(2025, 2, 5));
    fixture.detectChanges();

    expect(getInput().value, 'El input debe mostrar la fecha formateada').toBe('05/03/2025');
  });

  it('should open and close the calendar with the button', () => {
    fixture.detectChanges();

    openCalendar();
    expect(getCalendar(), 'El calendario debe abrirse').not.toBeNull();
    expect(fixture.nativeElement.querySelectorAll('.ddr-datepicker__weekday').length, 'Debe haber 7 días de la semana').toBe(7);

    openCalendar();
    expect(getCalendar(), 'El calendario debe cerrarse al pulsar de nuevo').toBeNull();
  });

  it('should render the days of the month starting on monday', () => {
    // Marzo de 2025 empieza en sábado: 5 huecos antes del día 1
    component.value.set(new Date(2025, 2, 5));
    fixture.detectChanges();
    openCalendar();

    expect(getDays().length, 'Marzo debe tener 31 días').toBe(31);
    expect(fixture.nativeElement.querySelectorAll('.ddr-datepicker__day--empty').length, 'Debe haber 5 huecos').toBe(5);
    const selected = fixture.nativeElement.querySelector('.ddr-datepicker__day--selected');
    expect(selected.textContent.trim(), 'Debe resaltarse el día seleccionado').toBe('5');
  });

  it('should highlight today', () => {
    fixture.detectChanges();
    openCalendar();

    const today = fixture.nativeElement.querySelector('.ddr-datepicker__day--today');
    expect(today, 'Debe resaltarse el día de hoy').not.toBeNull();
    expect(today.textContent.trim(), 'El día resaltado debe ser hoy').toBe(String(new Date().getDate()));
  });

  it('should select a day, emit it and close the calendar', () => {
    component.value.set(new Date(2025, 2, 5));
    fixture.detectChanges();
    vi.spyOn(component.selectDate, 'emit');
    openCalendar();

    getDays()[14].click();
    fixture.detectChanges();

    const expected = new Date(2025, 2, 15);
    expect(component.value(), 'El valor debe actualizarse').toEqual(expected);
    expect(component.selectDate.emit, 'El evento selectDate debe lanzarse').toHaveBeenCalledWith(expected);
    expect(getCalendar(), 'El calendario debe cerrarse').toBeNull();
    expect(getInput().value, 'El input debe mostrar la nueva fecha').toBe('15/03/2025');
  });

  it('should navigate to the previous and next month', () => {
    component.value.set(new Date(2025, 0, 10));
    fixture.detectChanges();
    openCalendar();

    const [previous, next] = fixture.nativeElement.querySelectorAll('.ddr-datepicker__nav');
    previous.click();
    fixture.detectChanges();
    expect(component.viewDate(), 'Debe ir a diciembre del año anterior').toEqual(new Date(2024, 11, 1));
    expect(getDays().length, 'Diciembre debe tener 31 días').toBe(31);

    next.click();
    next.click();
    fixture.detectChanges();
    expect(component.viewDate(), 'Debe ir a febrero').toEqual(new Date(2025, 1, 1));
    expect(getDays().length, 'Febrero de 2025 debe tener 28 días').toBe(28);
  });

  it('should close the calendar when clicking outside', () => {
    fixture.detectChanges();
    openCalendar();

    document.body.click();
    fixture.detectChanges();

    expect(getCalendar(), 'El calendario debe cerrarse al hacer clic fuera').toBeNull();
  });

  it('should not open the calendar when disabled', () => {
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();

    component.toggleCalendar();
    fixture.detectChanges();

    expect(getButton().disabled, 'El botón debe deshabilitarse').toBe(true);
    expect(getCalendar(), 'El calendario no debe abrirse').toBeNull();
  });

  describe('minDate y maxDate', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('minDate', new Date(2025, 2, 10));
      fixture.componentRef.setInput('maxDate', new Date(2025, 3, 20));
    });

    it('should disable the days out of range', () => {
      component.value.set(new Date(2025, 2, 15));
      fixture.detectChanges();
      openCalendar();

      const disabled = getDays().filter((day) => day.disabled).map((day) => day.textContent!.trim());
      expect(disabled, 'Deben deshabilitarse los días anteriores a minDate').toEqual(['1', '2', '3', '4', '5', '6', '7', '8', '9']);
      expect(getDays()[9].disabled, 'minDate debe poder seleccionarse').toBe(false);

      getDays()[4].click();
      fixture.detectChanges();
      expect(component.value(), 'No debe seleccionarse un día deshabilitado').toEqual(new Date(2025, 2, 15));
      expect(getCalendar(), 'El calendario debe seguir abierto').not.toBeNull();
    });

    it('should limit the navigation between months', () => {
      component.value.set(new Date(2025, 2, 15));
      fixture.detectChanges();
      openCalendar();

      const [previous, next] = fixture.nativeElement.querySelectorAll('.ddr-datepicker__nav');
      expect(previous.disabled, 'No se puede ir antes del mes de minDate').toBe(true);
      expect(next.disabled, 'Se puede ir al mes siguiente').toBe(false);

      next.click();
      fixture.detectChanges();
      expect(component.viewDate(), 'Debe ir a abril').toEqual(new Date(2025, 3, 1));
      expect(next.disabled, 'No se puede ir después del mes de maxDate').toBe(true);
      expect(getDays().filter((day) => day.disabled).length, 'Deben deshabilitarse los días posteriores a maxDate').toBe(10);
    });

    it('should open the calendar inside the range', () => {
      component.value.set(new Date(2020, 0, 1));
      fixture.detectChanges();
      openCalendar();

      expect(component.viewDate(), 'Debe abrirse en el mes de minDate').toEqual(new Date(2025, 2, 1));
    });

    it('should disable the months out of range in the months view', () => {
      component.value.set(new Date(2025, 2, 15));
      fixture.detectChanges();
      openCalendar();
      getTitleMonth().click();
      fixture.detectChanges();

      const enabled = getCells().filter((cell) => !cell.disabled).length;
      expect(enabled, 'Sólo marzo y abril deben poder elegirse').toBe(2);
      expect(getCells()[1].disabled, 'Febrero debe estar deshabilitado').toBe(true);
      expect(getCells()[2].disabled, 'Marzo debe poder elegirse').toBe(false);

      const [previous, next] = getNavs();
      expect(previous.disabled, 'No se puede ir a un año anterior a minDate').toBe(true);
      expect(next.disabled, 'No se puede ir a un año posterior a maxDate').toBe(true);
    });
  });

  describe('vistas de meses y años', () => {
    beforeEach(() => {
      component.value.set(new Date(2025, 2, 5));
      fixture.detectChanges();
      openCalendar();
    });

    it('should show the month and the year as buttons in the header', () => {
      expect(getTitleMonth().textContent!.trim().toLowerCase(), 'El botón del mes debe mostrar marzo').toMatch(/^mar/);
      expect(getTitleYear().textContent!.trim(), 'El botón del año debe mostrar 2025').toBe('2025');
      expect(fixture.nativeElement.querySelector('ddr-dropdown'), 'Ya no debe haber selectores').toBeNull();
    });

    it('should show the months in 3 columns and select one', () => {
      getTitleMonth().click();
      fixture.detectChanges();

      expect(component.viewMode(), 'Debe pasar a la vista de meses').toBe('month');
      expect(getDays().length, 'No deben mostrarse los días').toBe(0);
      expect(getCells().length, 'Debe haber 12 meses').toBe(12);
      expect(getComputedStyle(fixture.nativeElement.querySelector('.ddr-datepicker__picker-grid')).gridTemplateColumns, 'Deben ser 3 columnas').toBe('repeat(3, 1fr)');
      expect(fixture.nativeElement.querySelector('.ddr-datepicker__cell--selected').textContent.trim().toLowerCase(), 'Debe resaltarse marzo').toMatch(/^mar/);

      getCells()[6].click();
      fixture.detectChanges();
      expect(component.viewMode(), 'Debe volver a la vista de días').toBe('day');
      expect(component.viewDate(), 'Debe ir a julio').toEqual(new Date(2025, 6, 1));
      expect(getCalendar(), 'El calendario debe seguir abierto').not.toBeNull();
    });

    it('should navigate between years in the months view', () => {
      getTitleMonth().click();
      fixture.detectChanges();

      const [previous, next] = getNavs();
      next.click();
      next.click();
      fixture.detectChanges();
      expect(getTitleYear().textContent!.trim(), 'Debe mostrarse 2027').toBe('2027');

      previous.click();
      fixture.detectChanges();
      getCells()[0].click();
      fixture.detectChanges();
      expect(component.viewDate(), 'Debe ir a enero de 2026').toEqual(new Date(2026, 0, 1));
    });

    it('should show the years in 3 columns, navigate and select one', () => {
      getTitleYear().click();
      fixture.detectChanges();

      expect(component.viewMode(), 'Debe pasar a la vista de años').toBe('year');
      expect(getDays().length, 'No deben mostrarse los días').toBe(0);
      const years = getCells().map((cell) => Number(cell.textContent!.trim()));
      expect(years.length, 'Debe haber 12 años').toBe(12);
      expect(years, 'La página debe contener 2025').toContain(2025);
      expect(fixture.nativeElement.querySelector('.ddr-datepicker__cell--selected').textContent.trim(), 'Debe resaltarse 2025').toBe('2025');

      const [, next] = getNavs();
      next.click();
      fixture.detectChanges();
      expect(Number(getCells()[0].textContent!.trim()), 'La siguiente página empieza 12 años después').toBe(years[0] + 12);

      const cell2030 = getCells().find((cell) => cell.textContent!.trim() === '2030')
        ?? (getNavs()[0].click(), fixture.detectChanges(), getCells().find((cell) => cell.textContent!.trim() === '2030'))!;
      cell2030.click();
      fixture.detectChanges();
      expect(component.viewMode(), 'Tras elegir el año se elige el mes').toBe('month');
      expect(getTitleYear().textContent!.trim(), 'La vista de meses debe ser de 2030').toBe('2030');

      getCells()[1].click();
      fixture.detectChanges();
      expect(component.viewDate(), 'Debe ir a febrero de 2030').toEqual(new Date(2030, 1, 1));
    });

    it('should go back to the days view when changing only the year', () => {
      fixture.componentRef.setInput('changeMonth', false);
      fixture.detectChanges();

      expect(fixture.nativeElement.querySelector('ddr-button.ddr-datepicker__title-month'), 'El mes no debe ser un botón').toBeNull();
      getTitleYear().click();
      fixture.detectChanges();
      getCells().find((cell) => cell.textContent!.trim() === '2026')!.click();
      fixture.detectChanges();

      expect(component.viewMode(), 'Debe volver a la vista de días').toBe('day');
      expect(component.viewDate(), 'Debe ir a marzo de 2026').toEqual(new Date(2026, 2, 1));
    });

    it('should not allow changing the month nor the year when disabled', () => {
      fixture.componentRef.setInput('changeMonth', false);
      fixture.componentRef.setInput('changeYear', false);
      fixture.detectChanges();

      expect(fixture.nativeElement.querySelector('.ddr-datepicker__title-button'), 'No debe haber botones en la cabecera').toBeNull();
      expect(fixture.nativeElement.querySelector('.ddr-datepicker__title').textContent, 'Debe mostrarse el año en el título').toContain('2025');
      component.openMonthView();
      component.openYearView();
      expect(component.viewMode(), 'Debe seguir en la vista de días').toBe('day');
    });

    it('should open again in the days view', () => {
      getTitleYear().click();
      fixture.detectChanges();
      openCalendar();
      openCalendar();

      expect(component.viewMode(), 'Al reabrir debe mostrarse la vista de días').toBe('day');
      expect(getDays().length, 'Deben mostrarse los días').toBe(31);
    });
  });

  it('should limit the years by default to 100 years before and 10 after the current year', () => {
    const currentYear = new Date().getFullYear();
    fixture.detectChanges();

    expect(component.minYear(), 'minYear por defecto').toBe(currentYear - 100);
    expect(component.maxYear(), 'maxYear por defecto').toBe(currentYear + 10);

    openCalendar();
    getTitleYear().click();
    fixture.detectChanges();
    const [previous, next] = getNavs();
    while (!next.disabled) {
      next.click();
      fixture.detectChanges();
    }
    const lastEnabled = getCells().filter((cell) => !cell.disabled).map((cell) => Number(cell.textContent!.trim())).pop();
    expect(lastEnabled, 'El último año que se puede elegir es maxYear').toBe(currentYear + 10);

    while (!previous.disabled) {
      previous.click();
      fixture.detectChanges();
    }
    expect(Number(getCells()[0].textContent!.trim()), 'La primera página empieza en minYear').toBe(currentYear - 100);
    expect(getCells()[0].disabled, 'minYear se puede elegir').toBe(false);
  });

  describe('minYear y maxYear', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('minYear', 2020);
      fixture.componentRef.setInput('maxYear', 2026);
    });

    it('should limit the years view', () => {
      component.value.set(new Date(2025, 2, 5));
      fixture.detectChanges();
      openCalendar();
      getTitleYear().click();
      fixture.detectChanges();

      const enabled = getCells().filter((cell) => !cell.disabled).map((cell) => Number(cell.textContent!.trim()));
      expect(enabled, 'Sólo deben poder elegirse los años entre minYear y maxYear').toEqual([2020, 2021, 2022, 2023, 2024, 2025, 2026]);
      expect(Number(getCells()[0].textContent!.trim()), 'La página debe empezar en minYear').toBe(2020);

      const [previous, next] = getNavs();
      expect(previous.disabled, 'No hay páginas antes de minYear').toBe(true);
      expect(next.disabled, 'No hay páginas después de maxYear').toBe(true);
    });

    it('should limit the navigation between months and the days', () => {
      component.value.set(new Date(2026, 11, 5));
      fixture.detectChanges();
      openCalendar();

      const [, next] = getNavs();
      expect(next.disabled, 'No se puede ir después de diciembre de maxYear').toBe(true);

      component.value.set(new Date(2030, 0, 1));
      openCalendar();
      openCalendar();
      expect(component.viewDate(), 'Debe abrirse en el último mes permitido').toEqual(new Date(2026, 11, 1));
    });

    it('should combine with minDate using the most restrictive limit', () => {
      fixture.componentRef.setInput('minDate', new Date(2022, 5, 10));
      component.value.set(new Date(2022, 5, 15));
      fixture.detectChanges();
      openCalendar();
      getTitleYear().click();
      fixture.detectChanges();

      const enabled = getCells().filter((cell) => !cell.disabled).map((cell) => Number(cell.textContent!.trim()));
      expect(enabled, 'minDate (2022) es más restrictivo que minYear (2020)').toEqual([2022, 2023, 2024, 2025, 2026]);
      expect(Number(getCells()[0].textContent!.trim()), 'La página debe empezar en el año mínimo efectivo').toBe(2022);
    });

    it('should mark as invalid a value out of the years', () => {
      component.value.set(new Date(2019, 5, 1));
      fixture.detectChanges();

      expect(component.currentErrors().map((error) => error.kind), 'Debe haber error minDate').toEqual(['minDate']);
    });
  });

  it('should show several months', () => {
    fixture.componentRef.setInput('numberOfMonths', 3);
    component.value.set(new Date(2025, 2, 5));
    fixture.detectChanges();
    openCalendar();

    expect(fixture.nativeElement.querySelectorAll('.ddr-datepicker__month').length, 'Debe haber 3 meses').toBe(3);
    expect(component.months().map((month) => month.date), 'Deben mostrarse marzo, abril y mayo')
      .toEqual([new Date(2025, 2, 1), new Date(2025, 3, 1), new Date(2025, 4, 1)]);
    expect(fixture.nativeElement.querySelectorAll('.ddr-datepicker__nav').length, 'Sólo debe haber un botón anterior y uno siguiente').toBe(2);
    expect(getDays().length, 'Debe haber 31 + 30 + 31 días').toBe(92);

    // 30 de abril: 31 días de marzo + 30
    getDays()[60].click();
    fixture.detectChanges();
    expect(component.value(), 'Debe seleccionarse un día del segundo mes').toEqual(new Date(2025, 3, 30));
  });

  it('should keep every month inside maxDate when showing several months', () => {
    fixture.componentRef.setInput('numberOfMonths', 2);
    fixture.componentRef.setInput('maxDate', new Date(2025, 5, 15));
    component.value.set(new Date(2025, 5, 1));
    fixture.detectChanges();
    openCalendar();

    expect(component.viewDate(), 'El primer mes debe ser mayo para que junio sea el último').toEqual(new Date(2025, 4, 1));
  });

  describe('inlineCalendar', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('inlineCalendar', true);
    });

    it('should always show the calendar without the input', () => {
      component.value.set(new Date(2025, 2, 5));
      fixture.detectChanges();

      expect(fixture.nativeElement.querySelector('.ddr-datepicker__input'), 'No debe pintarse el input').toBeNull();
      expect(getCalendar(), 'El calendario debe estar visible').not.toBeNull();
      expect(component.viewDate(), 'Debe mostrarse el mes del valor').toEqual(new Date(2025, 2, 1));
    });

    it('should not close when selecting a day or clicking outside', () => {
      component.value.set(new Date(2025, 2, 5));
      fixture.detectChanges();

      getDays()[9].click();
      document.body.click();
      fixture.detectChanges();

      expect(component.value(), 'El valor debe actualizarse').toEqual(new Date(2025, 2, 10));
      expect(getCalendar(), 'El calendario debe seguir visible').not.toBeNull();
    });
  });

  describe('título, orientación y pie', () => {
    it('should show month and year without "de" in the title', () => {
      fixture.componentRef.setInput('changeMonth', false);
      fixture.componentRef.setInput('changeYear', false);
      fixture.componentRef.setInput('numberOfMonths', 2);
      component.value.set(new Date(2025, 2, 5));
      fixture.detectChanges();
      openCalendar();

      const titles: string[] = Array.from(fixture.nativeElement.querySelectorAll('.ddr-datepicker__title'))
        .map((title: any) => title.textContent.trim());
      expect(titles.length, 'Debe haber un título por mes').toBe(2);
      titles.forEach((title: string) => {
        expect(title, 'El título no debe contener "de"').not.toMatch(/\sde\s/);
        expect(title, 'El título debe acabar en el año').toMatch(/ 2025$/);
      });
    });

    it('should open the calendar below by default and above with orientation top', () => {
      fixture.detectChanges();
      openCalendar();
      expect(getCalendar()!.classList.contains('ddr-datepicker__calendar--top'), 'Por defecto se abre hacia abajo').toBe(false);

      openCalendar();
      fixture.componentRef.setInput('orientation', 'top');
      fixture.detectChanges();
      openCalendar();
      expect(getCalendar()!.classList.contains('ddr-datepicker__calendar--top'), 'Con top se abre hacia arriba').toBe(true);
    });

    it('should not show the footer by default', () => {
      fixture.detectChanges();
      openCalendar();

      expect(fixture.nativeElement.querySelector('.ddr-datepicker__footer'), 'No debe haber pie').toBeNull();
    });

    it('should select today with the today button', () => {
      const emitted: Date[] = [];
      component.selectDate.subscribe((date: Date) => emitted.push(date));
      fixture.componentRef.setInput('showToday', true);
      fixture.detectChanges();
      openCalendar();

      fixture.nativeElement.querySelector('.ddr-datepicker__today button').click();
      fixture.detectChanges();

      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      expect(component.value(), 'El valor debe ser hoy').toEqual(today);
      expect(emitted, 'Debe emitirse selectDate con hoy').toEqual([today]);
      expect(getCalendar(), 'El calendario debe cerrarse').toBeNull();
    });

    it('should disable the today button when today is out of range', () => {
      fixture.componentRef.setInput('showToday', true);
      fixture.componentRef.setInput('maxDate', new Date(2000, 0, 1));
      fixture.detectChanges();
      openCalendar();

      expect(fixture.nativeElement.querySelector('.ddr-datepicker__today button').disabled, 'Hoy debe estar deshabilitado').toBe(true);
    });

    it('should clear the value with the clear button', () => {
      let cleared = 0;
      component.clearDate.subscribe(() => cleared++);
      fixture.componentRef.setInput('showClear', true);
      component.value.set(new Date(2025, 2, 5));
      fixture.detectChanges();
      openCalendar();

      fixture.nativeElement.querySelector('.ddr-datepicker__clear button').click();
      fixture.detectChanges();

      expect(component.value(), 'El valor debe borrarse').toBeNull();
      expect(cleared, 'Debe emitirse clearDate').toBe(1);
      expect(getInput().value, 'El input debe quedar vacío').toBe('');
      expect(getCalendar(), 'El calendario debe cerrarse').toBeNull();
    });

    it('should disable the clear button without value', () => {
      fixture.componentRef.setInput('showClear', true);
      fixture.detectChanges();
      openCalendar();

      expect(fixture.nativeElement.querySelector('.ddr-datepicker__clear button').disabled, 'Limpiar debe estar deshabilitado').toBe(true);
    });
  });

  describe('showOtherMonths y selectOtherMonths', () => {
    const getOtherMonthDays = (): HTMLElement[] =>
      Array.from(fixture.nativeElement.querySelectorAll('.ddr-datepicker__day--other-month'));

    beforeEach(() => {
      // Marzo de 2025: empieza en sábado (5 días de febrero) y acaba en lunes (6 días de abril)
      component.value.set(new Date(2025, 2, 5));
    });

    it('should not show days of other months by default', () => {
      fixture.detectChanges();
      openCalendar();

      expect(getOtherMonthDays().length, 'No debe haber días de otros meses').toBe(0);
      expect(fixture.nativeElement.querySelectorAll('.ddr-datepicker__day--empty').length, 'Debe haber 5 huecos').toBe(5);
    });

    it('should show days of other months not selectable', () => {
      fixture.componentRef.setInput('showOtherMonths', true);
      fixture.detectChanges();
      openCalendar();

      const others = getOtherMonthDays();
      expect(others.length, 'Debe haber 5 días de febrero y 6 de abril').toBe(11);
      expect(others.map((day: HTMLElement) => day.textContent!.trim()), 'Deben ser los días correctos')
        .toEqual(['24', '25', '26', '27', '28', '1', '2', '3', '4', '5', '6']);
      expect(others.every((day: HTMLElement) => day.tagName === 'SPAN'), 'No deben ser botones').toBe(true);
      expect(fixture.nativeElement.querySelectorAll('.ddr-datepicker__day--empty').length, 'No debe haber huecos').toBe(0);
      expect(getDays().length, 'Sólo los días de marzo deben ser botones').toBe(31);
    });

    it('should select days of other months with selectOtherMonths', () => {
      fixture.componentRef.setInput('showOtherMonths', true);
      fixture.componentRef.setInput('selectOtherMonths', true);
      fixture.detectChanges();
      openCalendar();

      const others = getOtherMonthDays() as HTMLButtonElement[];
      expect(others.every((day: HTMLElement) => day.tagName === 'BUTTON'), 'Deben ser botones').toBe(true);

      others[0].click();
      fixture.detectChanges();

      expect(component.value(), 'Debe seleccionarse el 24 de febrero').toEqual(new Date(2025, 1, 24));
    });

    it('should keep days of other months disabled when out of range', () => {
      fixture.componentRef.setInput('showOtherMonths', true);
      fixture.componentRef.setInput('selectOtherMonths', true);
      fixture.componentRef.setInput('minDate', new Date(2025, 2, 1));
      fixture.detectChanges();
      openCalendar();

      const others = getOtherMonthDays() as HTMLButtonElement[];
      expect(others.slice(0, 5).every((day: HTMLButtonElement) => day.disabled), 'Los días de febrero deben estar deshabilitados').toBe(true);
      expect(others.slice(5).every((day: HTMLButtonElement) => !day.disabled), 'Los días de abril deben poder seleccionarse').toBe(true);
    });
  });

  describe('view (selección de mes o de año)', () => {
    it('should select a month with view month', () => {
      const emitted: Date[] = [];
      component.selectDate.subscribe((date: Date) => emitted.push(date));
      fixture.componentRef.setInput('view', 'month');
      component.value.set(new Date(2025, 2, 1));
      fixture.detectChanges();
      openCalendar();

      expect(getInput().value, 'El input debe mostrar MM/yyyy').toBe('03/2025');
      expect(fixture.nativeElement.querySelector('.ddr-datepicker__picker--months'), 'Debe abrirse la vista de meses').not.toBeNull();
      expect(getDays().length, 'No debe haber días').toBe(0);

      getCells()[6].click();
      fixture.detectChanges();

      expect(component.value(), 'Debe seleccionarse el 1 de julio').toEqual(new Date(2025, 6, 1));
      expect(emitted, 'Debe emitirse selectDate').toEqual([new Date(2025, 6, 1)]);
      expect(getInput().value, 'El input debe mostrar el mes').toBe('07/2025');
      expect(getCalendar(), 'El calendario debe cerrarse').toBeNull();
    });

    it('should go from the years view to the months view with view month', () => {
      fixture.componentRef.setInput('view', 'month');
      component.value.set(new Date(2025, 2, 1));
      fixture.detectChanges();
      openCalendar();

      fixture.nativeElement.querySelector('.ddr-datepicker__title-button button').click();
      fixture.detectChanges();
      const year2030 = getCells().find((cell: HTMLButtonElement) => cell.textContent!.trim() === '2030')!;
      year2030.click();
      fixture.detectChanges();

      expect(fixture.nativeElement.querySelector('.ddr-datepicker__picker--months'), 'Debe volver a la vista de meses').not.toBeNull();
      getCells()[0].click();
      fixture.detectChanges();

      expect(component.value(), 'Debe seleccionarse enero de 2030').toEqual(new Date(2030, 0, 1));
    });

    it('should select a year with view year', () => {
      fixture.componentRef.setInput('view', 'year');
      component.value.set(new Date(2025, 0, 1));
      fixture.detectChanges();
      openCalendar();

      expect(getInput().value, 'El input debe mostrar yyyy').toBe('2025');
      expect(fixture.nativeElement.querySelector('.ddr-datepicker__picker--years'), 'Debe abrirse la vista de años').not.toBeNull();

      getCells().find((cell: HTMLButtonElement) => cell.textContent!.trim() === '2027')!.click();
      fixture.detectChanges();

      expect(component.value(), 'Debe seleccionarse el 1 de enero de 2027').toEqual(new Date(2027, 0, 1));
      expect(getCalendar(), 'El calendario debe cerrarse').toBeNull();
    });

    it('should validate minDate by month with view month', () => {
      fixture.componentRef.setInput('view', 'month');
      fixture.componentRef.setInput('minDate', new Date(2025, 2, 15));
      component.value.set(new Date(2025, 2, 1));
      fixture.detectChanges();

      expect(component.currentErrors().length, 'Marzo debe ser válido aunque minDate sea el día 15').toBe(0);

      component.value.set(new Date(2025, 1, 1));
      fixture.detectChanges();
      expect(component.currentErrors().map((error) => error.kind), 'Febrero debe dar error minDate').toEqual(['minDate']);
    });

    it('should select the current month with the today button and view month', () => {
      fixture.componentRef.setInput('view', 'month');
      fixture.componentRef.setInput('showToday', true);
      fixture.detectChanges();
      openCalendar();

      fixture.nativeElement.querySelector('.ddr-datepicker__today button').click();
      fixture.detectChanges();

      const now = new Date();
      expect(component.value(), 'Debe seleccionarse el mes actual').toEqual(new Date(now.getFullYear(), now.getMonth(), 1));
    });
  });

  describe('editable', () => {
    const type = (text: string) => {
      const input = getInput();
      input.value = text;
      input.dispatchEvent(new Event('input'));
      fixture.detectChanges();
    };

    it('should be readonly by default', () => {
      fixture.detectChanges();
      expect(getInput().readOnly, 'El input debe ser de solo lectura').toBe(true);
    });

    it('should set the value when typing a valid date', () => {
      const emitted: Date[] = [];
      component.selectDate.subscribe((date: Date) => emitted.push(date));
      fixture.componentRef.setInput('editable', true);
      fixture.detectChanges();

      expect(getInput().readOnly, 'El input debe poder escribirse').toBe(false);

      type('5-3-2025');
      expect(component.value(), 'Debe fijarse la fecha escrita').toEqual(new Date(2025, 2, 5));
      expect(emitted, 'Debe emitirse selectDate').toEqual([new Date(2025, 2, 5)]);
      expect(getInput().value, 'Mientras se escribe se mantiene el texto').toBe('5-3-2025');

      component.onFocusLost();
      fixture.detectChanges();
      expect(getInput().value, 'Al salir debe mostrarse con formato').toBe('05/03/2025');
    });

    it('should mark an invalid date with the date error', () => {
      fixture.componentRef.setInput('editable', true);
      fixture.componentRef.setInput('validate', true);
      fixture.componentRef.setInput('required', true);
      component.value.set(new Date(2025, 2, 5));
      fixture.detectChanges();

      type('31/02/2025');
      expect(component.value(), 'Una fecha inexistente deja el valor a null').toBeNull();
      expect(component.currentErrors().map((error) => error.kind), 'Debe haber sólo el error date').toEqual(['date']);
      expect(getInput().value, 'Debe conservarse el texto').toBe('31/02/2025');
      expect(getInput().classList.contains('is-invalid'), 'El input debe marcarse como inválido').toBe(true);

      component.onFocusLost();
      fixture.detectChanges();
      expect(getInput().value, 'Al salir se conserva el texto incorrecto').toBe('31/02/2025');

      type('');
      expect(component.currentErrors().map((error) => error.kind), 'Vacío debe dar required').toEqual(['required']);
    });

    it('should parse the format of the view', () => {
      fixture.componentRef.setInput('editable', true);
      fixture.componentRef.setInput('view', 'month');
      fixture.detectChanges();

      type('7/2026');
      expect(component.value(), 'Debe aceptar MM/yyyy').toEqual(new Date(2026, 6, 1));

      type('13/2026');
      expect(component.invalidText(), 'Mes 13 no es válido').toBe(true);
    });

    it('should replace the typed text when selecting a day in the calendar', () => {
      fixture.componentRef.setInput('editable', true);
      fixture.detectChanges();

      type('abc');
      openCalendar();
      getDays()[0].click();
      fixture.detectChanges();

      expect(component.invalidText(), 'Debe quitarse el error').toBe(false);
      expect(getInput().value, 'Debe mostrarse la fecha elegida').toMatch(/^01\/\d{2}\/\d{4}$/);
    });

    it('should not close the calendar when clicking the input', () => {
      fixture.componentRef.setInput('editable', true);
      fixture.detectChanges();

      getInput().click();
      fixture.detectChanges();
      expect(getCalendar(), 'Debe abrirse').not.toBeNull();

      getInput().click();
      fixture.detectChanges();
      expect(getCalendar(), 'Debe seguir abierto').not.toBeNull();
    });
  });

  describe('accesibilidad de los ddr-button', () => {
    it('should add aria-label to the header buttons and aria-pressed to the cells', () => {
      component.value.set(new Date(2025, 2, 5));
      fixture.detectChanges();
      openCalendar();

      expect(getTitleMonth().getAttribute('aria-label'), 'El mes debe tener aria-label').toMatch(/^datepicker\.select\.month: /);
      expect(getTitleYear().getAttribute('aria-label'), 'El año debe tener aria-label').toBe('datepicker.select.year: 2025');
      expect(fixture.nativeElement.querySelector('[ddrtooltip][class*="title"]'), 'No debe haber tooltips').toBeNull();

      getTitleMonth().click();
      fixture.detectChanges();

      const pressed = getCells().map((cell: HTMLButtonElement) => cell.getAttribute('aria-pressed'));
      expect(pressed.filter((value) => value === 'true').length, 'Sólo marzo debe estar pulsado').toBe(1);
      expect(pressed[2], 'Marzo debe tener aria-pressed true').toBe('true');
      expect(pressed[0], 'Enero debe tener aria-pressed false').toBe('false');

      const now = new Date();
      const current = getCells().filter((cell: HTMLButtonElement) => cell.getAttribute('aria-current') === 'date');
      const expected = now.getFullYear() === 2025 ? 1 : 0;
      expect(current.length, 'Sólo el mes actual (si es de 2025) debe tener aria-current').toBe(expected);

      getTitleYear().click();
      fixture.detectChanges();
      const currentYear = getCells().filter((cell: HTMLButtonElement) => cell.getAttribute('aria-current') === 'date');
      const visible = getCells().some((cell: HTMLButtonElement) => cell.textContent!.trim() === String(now.getFullYear()));
      expect(currentYear.length, 'El año actual debe tener aria-current si está en la página').toBe(visible ? 1 : 0);
      if (visible) {
        expect(currentYear[0].textContent!.trim(), 'Debe ser el año actual').toBe(String(now.getFullYear()));
      }
    });
  });

  it('should close the calendar with Escape', () => {
    fixture.detectChanges();
    openCalendar();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();

    expect(getCalendar(), 'El calendario debe cerrarse con Escape').toBeNull();
  });

  describe('más casos del pie, la orientación y view', () => {
    it('should keep the calendar visible when using the footer with inlineCalendar', () => {
      fixture.componentRef.setInput('inlineCalendar', true);
      fixture.componentRef.setInput('showToday', true);
      fixture.componentRef.setInput('showClear', true);
      fixture.detectChanges();

      fixture.nativeElement.querySelector('.ddr-datepicker__today button').click();
      fixture.detectChanges();
      expect(component.value(), 'Debe seleccionarse hoy').not.toBeNull();
      expect(getCalendar(), 'El calendario debe seguir visible').not.toBeNull();

      fixture.nativeElement.querySelector('.ddr-datepicker__clear button').click();
      fixture.detectChanges();
      expect(component.value(), 'Debe borrarse el valor').toBeNull();
      expect(getCalendar(), 'El calendario debe seguir visible').not.toBeNull();
    });

    it('should show the footer also in the months and years views', () => {
      fixture.componentRef.setInput('showToday', true);
      fixture.detectChanges();
      openCalendar();

      getTitleMonth().click();
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector('.ddr-datepicker__footer'), 'Debe haber pie en la vista de meses').not.toBeNull();

      fixture.nativeElement.querySelector('.ddr-datepicker__title-button button').click();
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector('.ddr-datepicker__footer'), 'Debe haber pie en la vista de años').not.toBeNull();
    });

    it('should go back to the days view when selecting today from another view', () => {
      fixture.componentRef.setInput('inlineCalendar', true);
      fixture.componentRef.setInput('showToday', true);
      fixture.detectChanges();

      getTitleMonth().click();
      fixture.detectChanges();
      fixture.nativeElement.querySelector('.ddr-datepicker__today button').click();
      fixture.detectChanges();

      expect(component.viewMode(), 'Debe volver a la vista de días').toBe('day');
      const now = new Date();
      expect(component.viewDate(), 'Debe mostrarse el mes actual').toEqual(new Date(now.getFullYear(), now.getMonth(), 1));
    });

    it('should ignore orientation with inlineCalendar', () => {
      fixture.componentRef.setInput('inlineCalendar', true);
      fixture.componentRef.setInput('orientation', 'top');
      fixture.detectChanges();

      expect(getCalendar()!.classList.contains('ddr-datepicker__calendar--top'), 'No debe abrirse hacia arriba').toBe(false);
    });

    it('should start in the months view with view month and inlineCalendar', () => {
      fixture.componentRef.setInput('inlineCalendar', true);
      fixture.componentRef.setInput('view', 'month');
      fixture.detectChanges();

      expect(fixture.nativeElement.querySelector('.ddr-datepicker__picker--months'), 'Debe mostrarse la vista de meses').not.toBeNull();

      getCells()[4].click();
      fixture.detectChanges();
      expect(component.value()!.getMonth(), 'Debe seleccionarse mayo').toBe(4);
      expect(fixture.nativeElement.querySelector('.ddr-datepicker__picker--months'), 'Debe seguir en la vista de meses').not.toBeNull();
    });

    it('should disable the years out of maxYear with view year', () => {
      fixture.componentRef.setInput('view', 'year');
      fixture.componentRef.setInput('minYear', 2020);
      fixture.componentRef.setInput('maxYear', 2025);
      component.value.set(new Date(2022, 0, 1));
      fixture.detectChanges();
      openCalendar();

      const enabled = getCells().filter((cell: HTMLButtonElement) => !cell.disabled).map((cell: HTMLButtonElement) => cell.textContent!.trim());
      expect(enabled, 'Sólo deben poder elegirse 2020-2025').toEqual(['2020', '2021', '2022', '2023', '2024', '2025']);
    });

    it('should validate maxDate by year with view year', () => {
      fixture.componentRef.setInput('view', 'year');
      fixture.componentRef.setInput('maxDate', new Date(2025, 5, 1));
      component.value.set(new Date(2025, 0, 1));
      fixture.detectChanges();
      expect(component.currentErrors().length, '2025 debe ser válido').toBe(0);

      component.value.set(new Date(2026, 0, 1));
      fixture.detectChanges();
      expect(component.currentErrors().map((error) => error.kind), '2026 debe dar error maxDate').toEqual(['maxDate']);
    });
  });

  describe('más casos de showOtherMonths', () => {
    it('should fill the grid of every month when showing several months', () => {
      fixture.componentRef.setInput('showOtherMonths', true);
      fixture.componentRef.setInput('numberOfMonths', 2);
      component.value.set(new Date(2025, 2, 5));
      fixture.detectChanges();
      openCalendar();

      const grids: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('.ddr-datepicker__grid'));
      expect(grids.length, 'Debe haber 2 meses').toBe(2);
      grids.forEach((grid: HTMLElement) => {
        const cells = grid.querySelectorAll('.ddr-datepicker__day').length;
        expect(cells % 7, 'Cada mes debe completar sus semanas').toBe(0);
        expect(grid.querySelectorAll('.ddr-datepicker__day--empty').length, 'No debe haber huecos').toBe(0);
      });
    });

    it('should move the inline calendar to the month of a selected day of another month', () => {
      fixture.componentRef.setInput('inlineCalendar', true);
      fixture.componentRef.setInput('showOtherMonths', true);
      fixture.componentRef.setInput('selectOtherMonths', true);
      component.value.set(new Date(2025, 2, 5));
      fixture.detectChanges();

      const others: HTMLButtonElement[] = Array.from(fixture.nativeElement.querySelectorAll('button.ddr-datepicker__day--other-month'));
      others[others.length - 1].click();
      fixture.detectChanges();

      expect(component.value(), 'Debe seleccionarse el 6 de abril').toEqual(new Date(2025, 3, 6));
      expect(component.viewDate(), 'Debe mostrarse abril').toEqual(new Date(2025, 3, 1));
    });

    it('should hide from screen readers the days of other months that are not selectable', () => {
      fixture.componentRef.setInput('showOtherMonths', true);
      component.value.set(new Date(2025, 2, 5));
      fixture.detectChanges();
      openCalendar();

      const other: HTMLElement = fixture.nativeElement.querySelector('.ddr-datepicker__day--other-month');
      expect(other.getAttribute('aria-hidden'), 'Debe ocultarse al lector de pantalla').toBe('true');
      expect(other.tagName, 'No debe ser un botón').toBe('SPAN');
    });
  });

  describe('más casos de editable', () => {
    const type = (text: string) => {
      const input = getInput();
      input.value = text;
      input.dispatchEvent(new Event('input'));
      fixture.detectChanges();
    };

    beforeEach(() => {
      fixture.componentRef.setInput('editable', true);
    });

    it('should add the editable class', () => {
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector('.ddr-datepicker--editable'), 'Debe añadirse la clase editable').not.toBeNull();
    });

    it('should accept dots and spaces around the text', () => {
      fixture.detectChanges();
      type('  1.2.2026  ');
      expect(component.value(), 'Debe aceptar puntos y espacios').toEqual(new Date(2026, 1, 1));
    });

    it('should reject other formats', () => {
      fixture.detectChanges();
      ['2025/03/05', '05/03/25', '05/03', '5/3/2025/1', 'a/b/cccc'].forEach((text: string) => {
        type(text);
        expect(component.invalidText(), `"${text}" no debe ser válido`).toBe(true);
        expect(component.value(), `"${text}" debe dejar el valor a null`).toBeNull();
      });
    });

    it('should accept leap days only in leap years', () => {
      fixture.detectChanges();
      type('29/02/2024');
      expect(component.value(), '2024 es bisiesto').toEqual(new Date(2024, 1, 29));

      type('29/02/2025');
      expect(component.invalidText(), '2025 no es bisiesto').toBe(true);
    });

    it('should parse yyyy with view year', () => {
      fixture.componentRef.setInput('view', 'year');
      fixture.detectChanges();

      type('2030');
      expect(component.value(), 'Debe aceptar yyyy').toEqual(new Date(2030, 0, 1));

      type('03/2030');
      expect(component.invalidText(), 'MM/yyyy no vale con view year').toBe(true);
    });

    it('should add minDate error to a typed date out of range', () => {
      fixture.componentRef.setInput('minDate', new Date(2025, 2, 10));
      fixture.detectChanges();

      type('05/03/2025');
      expect(component.value(), 'La fecha se fija aunque esté fuera de rango').toEqual(new Date(2025, 2, 5));
      expect(component.currentErrors().map((error) => error.kind), 'Debe dar error minDate').toEqual(['minDate']);
    });

    it('should not emit again when typing the same date', () => {
      const emitted: Date[] = [];
      component.selectDate.subscribe((date: Date) => emitted.push(date));
      component.value.set(new Date(2025, 2, 5));
      fixture.detectChanges();

      type('5/3/2025');
      expect(emitted.length, 'La misma fecha no debe emitirse').toBe(0);
    });

    it('should show the formatted value when it changes from outside', () => {
      fixture.detectChanges();
      type('abc');
      expect(getInput().value, 'Debe mantenerse lo escrito').toBe('abc');

      component.value.set(new Date(2025, 2, 5));
      fixture.detectChanges();

      expect(component.invalidText(), 'Debe quitarse el error').toBe(false);
      expect(getInput().value, 'Debe mostrarse el nuevo valor').toBe('05/03/2025');
    });

    it('should clear the typed text with the clear button', () => {
      fixture.componentRef.setInput('showClear', true);
      component.value.set(new Date(2025, 2, 5));
      fixture.detectChanges();

      openCalendar();
      fixture.nativeElement.querySelector('.ddr-datepicker__clear button').click();
      fixture.detectChanges();

      expect(getInput().value, 'El input debe quedar vacío').toBe('');
      expect(component.typedText(), 'No debe quedar texto escrito').toBeNull();
    });

    it('should not allow typing when disabled', () => {
      fixture.componentRef.setInput('disabled', true);
      fixture.detectChanges();

      expect(getInput().disabled, 'El input debe estar deshabilitado').toBe(true);
      expect(fixture.nativeElement.querySelector('.ddr-datepicker--editable'), 'No debe añadirse la clase editable').toBeNull();
    });
  });

  describe('locale', () => {
    const getWeekdays = (): string[] => Array.from(fixture.nativeElement.querySelectorAll('.ddr-datepicker__weekday'))
      .map((day: any) => day.textContent.trim().toLowerCase());

    beforeEach(() => {
      fixture.componentRef.setInput('changeMonth', false);
      fixture.componentRef.setInput('changeYear', false);
      component.value.set(new Date(2025, 2, 5));
    });

    it('should use the locale for the month and day names', () => {
      fixture.componentRef.setInput('locale', 'en-US');
      fixture.detectChanges();
      openCalendar();

      expect(fixture.nativeElement.querySelector('.ddr-datepicker__title').textContent.trim(), 'El mes debe estar en inglés').toBe('March 2025');
      expect(getWeekdays()[0], 'El lunes debe estar en inglés').toBe('mon');
      expect(fixture.nativeElement.querySelector('.ddr-datepicker__day--selected').getAttribute('aria-label'), 'El aria-label del día debe estar en inglés')
        .toBe('Wednesday, March 5, 2025');
    });

    it('should change the names when the locale changes', () => {
      fixture.componentRef.setInput('locale', 'en-US');
      fixture.detectChanges();
      openCalendar();

      fixture.componentRef.setInput('locale', 'es');
      fixture.detectChanges();

      expect(fixture.nativeElement.querySelector('.ddr-datepicker__title').textContent.trim(), 'El mes debe estar en español').toBe('marzo 2025');
      expect(getWeekdays()[0], 'El lunes debe estar en español').toMatch(/^lun/);
    });

    it('should use the locale in the months view', () => {
      fixture.componentRef.setInput('locale', 'en-US');
      fixture.componentRef.setInput('view', 'month');
      fixture.detectChanges();
      openCalendar();

      expect(getCells()[0].textContent!.trim(), 'Enero debe estar en inglés').toBe('Jan');
    });

    it('should not change the input format', () => {
      fixture.componentRef.setInput('locale', 'en-US');
      fixture.detectChanges();

      expect(getInput().value, 'El input mantiene dd/MM/yyyy').toBe('05/03/2025');
    });

    it('should fall back to the default locale with an invalid locale', () => {
      fixture.componentRef.setInput('locale', 'not a locale!');
      fixture.detectChanges();
      openCalendar();

      expect(getWeekdays().length, 'Debe pintarse el calendario igualmente').toBe(7);
    });
  });

  describe('dateFormat', () => {
    const type = (text: string) => {
      const input = getInput();
      input.value = text;
      input.dispatchEvent(new Event('input'));
      fixture.detectChanges();
    };

    it('should show the value with the format', () => {
      component.value.set(new Date(2025, 2, 5));
      fixture.componentRef.setInput('dateFormat', 'MM/dd/yyyy');
      fixture.detectChanges();
      expect(getInput().value, 'Debe mostrarse MM/dd/yyyy').toBe('03/05/2025');

      fixture.componentRef.setInput('dateFormat', 'yyyy-MM-dd');
      fixture.detectChanges();
      expect(getInput().value, 'Debe mostrarse yyyy-MM-dd').toBe('2025-03-05');

      fixture.componentRef.setInput('dateFormat', 'd.M.yyyy');
      fixture.detectChanges();
      expect(getInput().value, 'Debe mostrarse d.M.yyyy sin ceros').toBe('5.3.2025');
    });

    it('should use the default format of each view', () => {
      component.value.set(new Date(2025, 2, 5));
      fixture.componentRef.setInput('view', 'month');
      fixture.detectChanges();
      expect(getInput().value, 'Por defecto MM/yyyy con view month').toBe('03/2025');

      fixture.componentRef.setInput('dateFormat', 'yyyy/MM');
      fixture.detectChanges();
      expect(getInput().value, 'dateFormat sustituye al de view').toBe('2025/03');
    });

    it('should parse the typed date with the format', () => {
      fixture.componentRef.setInput('editable', true);
      fixture.componentRef.setInput('dateFormat', 'MM/dd/yyyy');
      fixture.detectChanges();

      type('03/05/2025');
      expect(component.value(), 'Debe leerse como 5 de marzo').toEqual(new Date(2025, 2, 5));

      type('3-5-2025');
      expect(component.value(), 'Admite una cifra y otro separador').toEqual(new Date(2025, 2, 5));

      type('13/05/2025');
      expect(component.invalidText(), 'El mes 13 no es válido').toBe(true);

      type('2025-03-05');
      expect(component.invalidText(), 'Otro orden no es válido').toBe(true);
    });

    it('should parse a format starting with the year', () => {
      fixture.componentRef.setInput('editable', true);
      fixture.componentRef.setInput('dateFormat', 'yyyy-MM-dd');
      fixture.detectChanges();

      type('2026-12-31');
      expect(component.value(), 'Debe leerse yyyy-MM-dd').toEqual(new Date(2026, 11, 31));

      component.onFocusLost();
      fixture.detectChanges();
      expect(getInput().value, 'Al salir se muestra con el formato').toBe('2026-12-31');
    });

    it('should show the month name with MMM and MMMM in the locale', () => {
      component.value.set(new Date(2025, 2, 5));
      fixture.componentRef.setInput('locale', 'en-US');
      fixture.componentRef.setInput('dateFormat', 'dd MMM yyyy');
      fixture.detectChanges();
      expect(getInput().value, 'Debe mostrarse el nombre corto').toBe('05 Mar 2025');

      fixture.componentRef.setInput('dateFormat', 'MMMM d, yyyy');
      fixture.detectChanges();
      expect(getInput().value, 'Debe mostrarse el nombre largo').toBe('March 5, 2025');

      fixture.componentRef.setInput('locale', 'es');
      fixture.componentRef.setInput('dateFormat', 'd MMM yyyy');
      fixture.detectChanges();
      expect(getInput().value, 'Debe mostrarse en español').toBe('5 mar 2025');
    });

    it('should parse the month name with MMM', () => {
      fixture.componentRef.setInput('editable', true);
      fixture.componentRef.setInput('locale', 'en-US');
      fixture.componentRef.setInput('dateFormat', 'dd MMM yyyy');
      fixture.detectChanges();

      type('05 Mar 2025');
      expect(component.value(), 'Debe leer el nombre corto').toEqual(new Date(2025, 2, 5));

      type('5 march 2025');
      expect(component.value(), 'Debe leer el nombre largo sin distinguir mayúsculas').toEqual(new Date(2025, 2, 5));

      type('5 FEB 2025');
      expect(component.value(), 'Debe leer en mayúsculas').toEqual(new Date(2025, 1, 5));

      type('5 xyz 2025');
      expect(component.invalidText(), 'Un mes inexistente no es válido').toBe(true);

      type('31 Feb 2025');
      expect(component.invalidText(), 'Una fecha inexistente no es válida').toBe(true);
    });

    it('should parse month names with accents and dots', () => {
      fixture.componentRef.setInput('editable', true);
      fixture.componentRef.setInput('locale', 'fr');
      fixture.componentRef.setInput('dateFormat', 'd MMMM yyyy');
      fixture.detectChanges();

      type('1 février 2025');
      expect(component.value(), 'Debe leer con tilde').toEqual(new Date(2025, 1, 1));

      type('1 fevrier 2025');
      expect(component.value(), 'Debe leer sin tilde').toEqual(new Date(2025, 1, 1));

      type('1 déc. 2025');
      expect(component.value(), 'Debe leer el nombre corto con punto').toEqual(new Date(2025, 11, 1));
    });

    it('should use MMM with view month', () => {
      component.value.set(new Date(2025, 9, 1));
      fixture.componentRef.setInput('locale', 'en-US');
      fixture.componentRef.setInput('view', 'month');
      fixture.componentRef.setInput('dateFormat', 'MMM yyyy');
      fixture.componentRef.setInput('editable', true);
      fixture.detectChanges();
      expect(getInput().value, 'Debe mostrarse el mes corto').toBe('Oct 2025');

      type('Dec 2026');
      expect(component.value(), 'Debe leerse el mes').toEqual(new Date(2026, 11, 1));
    });

    it('should show the year with two digits with yy', () => {
      component.value.set(new Date(2025, 2, 5));
      fixture.componentRef.setInput('dateFormat', 'dd/MM/yy');
      fixture.detectChanges();
      expect(getInput().value, 'Debe mostrarse el año con dos cifras').toBe('05/03/25');

      component.value.set(new Date(2007, 0, 9));
      fixture.detectChanges();
      expect(getInput().value, 'Debe rellenarse con cero').toBe('09/01/07');
    });

    it('should parse yy in the window of 50 years before and 49 after the current year', () => {
      vi.useFakeTimers();
      vi.setSystemTime(new Date(2026, 5, 15));
      try {
        fixture.componentRef.setInput('editable', true);
        fixture.componentRef.setInput('dateFormat', 'dd/MM/yy');
        fixture.detectChanges();

        type('05/03/25');
        expect(component.value(), '25 debe ser 2025').toEqual(new Date(2025, 2, 5));

        type('05/03/75');
        expect(component.value(), '75 debe ser 2075 (49 años después)').toEqual(new Date(2075, 2, 5));

        type('05/03/76');
        expect(component.value(), '76 debe ser 1976 (50 años antes)').toEqual(new Date(1976, 2, 5));

        type('05/03/2025');
        expect(component.invalidText(), 'Con yy no valen 4 cifras').toBe(true);

        type('29/02/24');
        expect(component.value(), '2024 es bisiesto').toEqual(new Date(2024, 1, 29));
      } finally {
        vi.useRealTimers();
      }
    });

    it('should combine yy with MMM', () => {
      fixture.componentRef.setInput('editable', true);
      fixture.componentRef.setInput('locale', 'en-US');
      fixture.componentRef.setInput('dateFormat', 'd-MMM-yy');
      component.value.set(new Date(2025, 2, 5));
      fixture.detectChanges();
      expect(getInput().value, 'Debe mostrarse d-MMM-yy').toBe('5-Mar-25');

      type('20-Apr-25');
      expect(component.value(), 'Debe leerse d-MMM-yy').toEqual(new Date(2025, 3, 20));
    });

    it('should not accept any text with a format without year', () => {
      fixture.componentRef.setInput('editable', true);
      fixture.componentRef.setInput('dateFormat', 'dd/MM');
      fixture.detectChanges();

      type('05/03');
      expect(component.invalidText(), 'Sin año no se puede leer la fecha').toBe(true);
    });
  });

  describe('firstDayOfWeek', () => {
    const getWeekdays = (): string[] => Array.from(fixture.nativeElement.querySelectorAll('.ddr-datepicker__weekday'))
      .map((day: any) => day.textContent.trim().toLowerCase());

    beforeEach(() => {
      fixture.componentRef.setInput('locale', 'en-US');
      // Marzo de 2025 empieza en sábado
      component.value.set(new Date(2025, 2, 5));
    });

    it('should start on monday by default', () => {
      fixture.detectChanges();
      openCalendar();

      expect(getWeekdays()[0], 'Debe empezar en lunes').toBe('mon');
      expect(fixture.nativeElement.querySelectorAll('.ddr-datepicker__day--empty').length, 'Debe haber 5 huecos').toBe(5);
    });

    it('should start on sunday', () => {
      fixture.componentRef.setInput('firstDayOfWeek', 0);
      fixture.detectChanges();
      openCalendar();

      expect(getWeekdays(), 'Debe empezar en domingo').toEqual(['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']);
      expect(fixture.nativeElement.querySelectorAll('.ddr-datepicker__day--empty').length, 'Debe haber 6 huecos').toBe(6);
    });

    it('should start on saturday', () => {
      fixture.componentRef.setInput('firstDayOfWeek', 6);
      fixture.detectChanges();
      openCalendar();

      expect(getWeekdays()[0], 'Debe empezar en sábado').toBe('sat');
      expect(fixture.nativeElement.querySelectorAll('.ddr-datepicker__day--empty').length, 'No debe haber huecos').toBe(0);
    });

    it('should fill the other months days starting on the first day of the week', () => {
      fixture.componentRef.setInput('firstDayOfWeek', 0);
      fixture.componentRef.setInput('showOtherMonths', true);
      fixture.detectChanges();
      openCalendar();

      const others: string[] = Array.from(fixture.nativeElement.querySelectorAll('.ddr-datepicker__day--other-month'))
        .map((day: any) => day.textContent.trim());
      expect(others, 'Debe empezar el domingo 23 de febrero y acabar el sábado 5 de abril')
        .toEqual(['23', '24', '25', '26', '27', '28', '1', '2', '3', '4', '5']);
    });

    it('should use monday with an invalid value', () => {
      fixture.componentRef.setInput('firstDayOfWeek', 9);
      fixture.detectChanges();
      openCalendar();

      expect(getWeekdays()[0], 'Debe empezar en lunes').toBe('mon');
    });
  });

  describe('currentMonthPosition', () => {
    const getShownMonths = (): number[] => component.months().map((month) => month.date.getMonth());

    beforeEach(() => {
      fixture.componentRef.setInput('numberOfMonths', 3);
      component.value.set(new Date(2025, 2, 5));
    });

    it('should show the month of the value first by default', () => {
      fixture.detectChanges();
      openCalendar();
      expect(getShownMonths(), 'Debe mostrar marzo, abril y mayo').toEqual([2, 3, 4]);
    });

    it('should show the previous, current and next month with center', () => {
      fixture.componentRef.setInput('currentMonthPosition', 'center');
      fixture.detectChanges();
      openCalendar();
      expect(getShownMonths(), 'Debe mostrar febrero, marzo y abril').toEqual([1, 2, 3]);
    });

    it('should show the month of the value last with last', () => {
      fixture.componentRef.setInput('currentMonthPosition', 'last');
      fixture.detectChanges();
      openCalendar();
      expect(getShownMonths(), 'Debe mostrar enero, febrero y marzo').toEqual([0, 1, 2]);
    });

    it('should center the current month without value', () => {
      component.value.set(null);
      fixture.componentRef.setInput('currentMonthPosition', 'center');
      fixture.detectChanges();
      openCalendar();

      const now = new Date();
      expect(component.months()[1].date, 'El mes actual debe ir en el centro').toEqual(new Date(now.getFullYear(), now.getMonth(), 1));
    });

    it('should put the month of the value first with 2 months and center', () => {
      fixture.componentRef.setInput('numberOfMonths', 2);
      fixture.componentRef.setInput('currentMonthPosition', 'center');
      fixture.detectChanges();
      openCalendar();
      expect(getShownMonths(), 'Debe mostrar marzo y abril').toEqual([2, 3]);
    });

    it('should keep the months inside minDate', () => {
      fixture.componentRef.setInput('currentMonthPosition', 'center');
      fixture.componentRef.setInput('minDate', new Date(2025, 2, 1));
      fixture.detectChanges();
      openCalendar();
      expect(getShownMonths(), 'No debe mostrar febrero: marzo, abril y mayo').toEqual([2, 3, 4]);
    });

    it('should keep the months inside maxDate', () => {
      fixture.componentRef.setInput('currentMonthPosition', 'first');
      fixture.componentRef.setInput('maxDate', new Date(2025, 3, 30));
      fixture.detectChanges();
      openCalendar();
      expect(getShownMonths(), 'No debe pasar de abril: febrero, marzo y abril').toEqual([1, 2, 3]);
    });

    it('should center the month of the value with inlineCalendar and follow its changes', () => {
      fixture.componentRef.setInput('inlineCalendar', true);
      fixture.componentRef.setInput('currentMonthPosition', 'center');
      fixture.detectChanges();
      expect(getShownMonths(), 'Debe centrar marzo').toEqual([1, 2, 3]);

      component.value.set(new Date(2025, 3, 10));
      fixture.detectChanges();
      expect(getShownMonths(), 'Abril ya se ve: no debe moverse').toEqual([1, 2, 3]);

      component.value.set(new Date(2025, 8, 10));
      fixture.detectChanges();
      expect(getShownMonths(), 'Debe centrar septiembre').toEqual([7, 8, 9]);

      fixture.componentRef.setInput('currentMonthPosition', 'first');
      fixture.detectChanges();
      expect(getShownMonths(), 'Al cambiar la posición debe recolocarse').toEqual([8, 9, 10]);
    });

    it('should center the typed date with editable', () => {
      fixture.componentRef.setInput('editable', true);
      fixture.componentRef.setInput('currentMonthPosition', 'center');
      fixture.detectChanges();

      const input = getInput();
      input.value = '10/07/2025';
      input.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(getShownMonths(), 'Debe centrar julio').toEqual([5, 6, 7]);
    });
  });

  describe('touchUI', () => {
    beforeEach(() => {
      vi.useFakeTimers();
      fixture.componentRef.setInput('touchUI', true);
      fixture.componentRef.setInput('label', 'Fecha');
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    const openModal = () => {
      openCalendar();
      vi.runAllTimers();
      fixture.detectChanges();
    };

    it('should open the calendar inside a modal', () => {
      component.value.set(new Date(2025, 2, 5));
      fixture.detectChanges();
      openModal();

      const modal: HTMLElement = fixture.nativeElement.querySelector('.ddr-modal');
      expect(modal, 'Debe abrirse el modal').not.toBeNull();
      expect(modal.querySelector(CALENDAR_SELECTOR), 'El calendario debe estar dentro del modal').not.toBeNull();
      expect(modal.querySelector('.ddr-modal__content--title')!.textContent!.trim(), 'El modal no debe tener título').toBe('');
    });

    it('should close the modal when selecting a day', () => {
      component.value.set(new Date(2025, 2, 5));
      fixture.detectChanges();
      openModal();

      getDays()[9].click();
      fixture.detectChanges();

      expect(component.value(), 'El valor debe actualizarse').toEqual(new Date(2025, 2, 10));
      expect(fixture.nativeElement.querySelector('.ddr-modal'), 'El modal debe cerrarse').toBeNull();
      expect(component.showCalendar(), 'El calendario debe cerrarse').toBe(false);
    });

    it('should close the modal with its close icon', () => {
      fixture.detectChanges();
      openModal();

      fixture.nativeElement.querySelector('.ddr-modal__content--close i').click();
      fixture.detectChanges();

      expect(fixture.nativeElement.querySelector('.ddr-modal'), 'El modal debe cerrarse').toBeNull();
      expect(component.showCalendar(), 'El calendario debe cerrarse').toBe(false);
    });
  });

  describe('validación', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('validate', true);
    });

    it('should not show errors before interacting', () => {
      fixture.componentRef.setInput('required', true);
      fixture.detectChanges();

      expect(getInput().classList, 'No debe marcarse como inválido al inicio').not.toContain('is-invalid');
    });

    it('should mark as invalid when required and closed without a date', () => {
      fixture.componentRef.setInput('required', true);
      fixture.detectChanges();

      openCalendar();
      openCalendar();

      expect(component.currentErrors().map((error) => error.kind), 'Debe haber un error required').toEqual(['required']);
      expect(getInput().classList, 'El input debe marcarse como inválido').toContain('is-invalid');
    });

    it('should mark as valid after selecting a date', () => {
      fixture.componentRef.setInput('required', true);
      fixture.detectChanges();

      openCalendar();
      getDays()[0].click();
      fixture.detectChanges();

      expect(component.currentErrors().length, 'No debe haber errores').toBe(0);
      expect(getInput().classList, 'El input debe marcarse como válido').toContain('is-valid');
    });

    it('should mark as invalid a value out of range', () => {
      fixture.componentRef.setInput('minDate', new Date(2025, 2, 10));
      fixture.componentRef.setInput('maxDate', new Date(2025, 2, 20));
      component.value.set(new Date(2025, 2, 5));
      fixture.detectChanges();

      expect(component.currentErrors().map((error) => error.kind), 'Debe haber un error minDate').toEqual(['minDate']);
      expect(getInput().classList, 'El input debe marcarse como inválido').toContain('is-invalid');

      component.value.set(new Date(2025, 2, 25));
      fixture.detectChanges();
      expect(component.currentErrors().map((error) => error.kind), 'Debe haber un error maxDate').toEqual(['maxDate']);
    });
  });
});

@Component({
  imports: [DdrDatepickerComponent],
  template: `
    <ddr-datepicker [validate]="true" [required]="true" [(value)]="date">
      <ng-template #templateValid><span class="host-valid">Fecha correcta</span></ng-template>
      <ng-template #templateErrors let-errors="errors">
        @for (error of errors(); track $index) {
          <span class="host-error">{{ error.kind }}</span>
        }
      </ng-template>
    </ddr-datepicker>
  `,
})
class TemplatesHostComponent {
  readonly date = signal<Date | null>(null);
}

@Component({
  imports: [DdrDatepickerComponent, FormField],
  template: `<ddr-datepicker [validate]="true" [formField]="dateForm.date" />`,
})
class SignalFormsHostComponent {
  readonly model = signal<{ date: Date | null }>({ date: null });
  readonly dateForm = form(this.model, (path) => required(path.date));
}

@Component({
  imports: [DdrDatepickerComponent, FormsModule],
  template: `<ddr-datepicker name="ngmodel" [(ngModel)]="date" />`,
})
class NgModelHostComponent {
  readonly date = signal<Date | null>(new Date(2025, 2, 5));
}

@Component({
  imports: [DdrDatepickerComponent, FormsModule],
  template: `<ddr-datepicker name="editable" [editable]="true" [(ngModel)]="date" />`,
})
class EditableNgModelHostComponent {
  readonly date = signal<Date | null>(new Date(2025, 2, 5));
}

@Component({
  imports: [DdrDatepickerComponent, ReactiveFormsModule],
  template: `<ddr-datepicker name="reactive" [formControl]="control" />`,
})
class ReactiveHostComponent {
  readonly control = new FormControl<Date | null>(new Date(2025, 2, 5));
}

describe('DdrDatepickerComponent (forms)', () => {
  const getInput = <T>(fixture: ComponentFixture<T>): HTMLInputElement =>
    fixture.debugElement.query(By.css(INPUT_SELECTOR)).nativeElement;
  const selectDay = <T>(fixture: ComponentFixture<T>, day: number) => {
    fixture.debugElement.query(By.css(BUTTON_SELECTOR)).nativeElement.click();
    fixture.detectChanges();
    fixture.nativeElement.querySelectorAll(DAY_SELECTOR)[day - 1].click();
    fixture.detectChanges();
  };

  it('should render the valid and error templates', async () => {
    await TestBed.configureTestingModule({
      imports: [TemplatesHostComponent],
      providers: [provideHttpClient(withXhr())],
    }).compileComponents();
    const fixture = TestBed.createComponent(TemplatesHostComponent);
    fixture.detectChanges();

    const button = fixture.debugElement.query(By.css(BUTTON_SELECTOR)).nativeElement;
    button.click();
    fixture.detectChanges();
    button.click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.host-error')?.textContent, 'Debe pintarse el error required').toBe('required');

    selectDay(fixture, 3);
    expect(fixture.nativeElement.querySelector('.host-error'), 'No debe pintarse ningún error').toBeNull();
    expect(fixture.nativeElement.querySelector('.host-valid'), 'Debe pintarse la plantilla de válido').not.toBeNull();
  });

  it('should work with Signal Forms and its validators', async () => {
    await TestBed.configureTestingModule({
      imports: [SignalFormsHostComponent],
      providers: [provideHttpClient(withXhr())],
    }).compileComponents();
    const fixture = TestBed.createComponent(SignalFormsHostComponent);
    fixture.detectChanges();
    const datepicker = fixture.debugElement.query(By.directive(DdrDatepickerComponent)).componentInstance as DdrDatepickerComponent;

    expect(datepicker.required(), 'Signal Forms debe pasar required').toBe(true);
    expect(datepicker.currentErrors().map((error) => error.kind), 'No debe duplicarse el error required').toEqual(['required']);

    selectDay(fixture, 8);
    const today = new Date();
    expect(fixture.componentInstance.model().date, 'El modelo debe actualizarse')
      .toEqual(new Date(today.getFullYear(), today.getMonth(), 8));
    expect(datepicker.currentErrors().length, 'No debe haber errores').toBe(0);
  });

  it('should work with ngModel', async () => {
    await TestBed.configureTestingModule({
      imports: [NgModelHostComponent],
      providers: [provideHttpClient(withXhr())],
    }).compileComponents();
    const fixture = TestBed.createComponent(NgModelHostComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(getInput(fixture).value, 'El input debe mostrar el valor de ngModel').toBe('05/03/2025');

    selectDay(fixture, 20);
    await fixture.whenStable();

    expect(fixture.componentInstance.date(), 'El ngModel debe actualizarse').toEqual(new Date(2025, 2, 20));
  });

  it('should work with Reactive Forms', async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveHostComponent],
      providers: [provideHttpClient(withXhr())],
    }).compileComponents();
    const fixture = TestBed.createComponent(ReactiveHostComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(getInput(fixture).value, 'El input debe mostrar el valor del FormControl').toBe('05/03/2025');

    selectDay(fixture, 1);
    expect(fixture.componentInstance.control.value, 'El FormControl debe actualizarse').toEqual(new Date(2025, 2, 1));

    fixture.componentInstance.control.disable();
    fixture.detectChanges();
    expect(fixture.debugElement.query(By.css(BUTTON_SELECTOR)).nativeElement.disabled, 'El botón debe deshabilitarse').toBe(true);
  });

  it('should update ngModel when typing with editable', async () => {
    await TestBed.configureTestingModule({
      imports: [EditableNgModelHostComponent],
      providers: [provideHttpClient(withXhr())],
    }).compileComponents();
    const fixture = TestBed.createComponent(EditableNgModelHostComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const input = getInput(fixture);
    input.value = '20/04/2025';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    await fixture.whenStable();
    expect(fixture.componentInstance.date(), 'El ngModel debe tener la fecha escrita').toEqual(new Date(2025, 3, 20));

    input.value = '99/99/2025';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    await fixture.whenStable();
    expect(fixture.componentInstance.date(), 'Una fecha no válida debe dejar el ngModel a null').toBeNull();
  });
});
