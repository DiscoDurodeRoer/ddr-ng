import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { form, FormField, required } from '@angular/forms/signals';
import { By } from '@angular/platform-browser';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { expect, describe, it, vi, beforeEach, afterEach } from 'vitest';
import { DdrDropdownComponent } from 'ddr-ng/components/dropdown';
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

    it('should limit the options of the selectors', () => {
      component.value.set(new Date(2025, 2, 15));
      fixture.detectChanges();
      openCalendar();

      expect(component.yearOptions().map((item) => item.value), 'Sólo debe haber años entre minDate y maxDate').toEqual([2025]);
      expect(component.monthOptions().map((item) => item.value), 'Sólo debe haber meses entre minDate y maxDate').toEqual([2, 3]);
    });
  });

  describe('selectores de mes y año', () => {
    const getDropdowns = () => fixture.debugElement.queryAll(By.directive(DdrDropdownComponent));

    it('should show the month and year selectors', () => {
      component.value.set(new Date(2025, 2, 5));
      fixture.detectChanges();
      openCalendar();

      const [month, year] = getDropdowns().map((dropdown) => dropdown.componentInstance as DdrDropdownComponent<number>);
      expect(getDropdowns().length, 'Debe haber dos selectores').toBe(2);
      expect(month.value(), 'El selector de mes debe mostrar marzo').toBe(2);
      expect(month.options().length, 'Debe haber 12 meses').toBe(12);
      expect(year.value(), 'El selector de año debe mostrar 2025').toBe(2025);
    });

    it('should change the month and the year', () => {
      component.value.set(new Date(2025, 2, 5));
      fixture.detectChanges();
      openCalendar();

      const [month, year] = getDropdowns();
      month.triggerEventHandler('selectItem', { label: 'Julio', value: 6 });
      fixture.detectChanges();
      expect(component.viewDate(), 'Debe ir a julio').toEqual(new Date(2025, 6, 1));

      year.triggerEventHandler('selectItem', { label: '2030', value: 2030 });
      fixture.detectChanges();
      expect(component.viewDate(), 'Debe ir a julio de 2030').toEqual(new Date(2030, 6, 1));
      expect(getCalendar(), 'El calendario debe seguir abierto').not.toBeNull();
    });

    it('should hide the selectors', () => {
      fixture.componentRef.setInput('showMonthSelector', false);
      fixture.componentRef.setInput('showYearSelector', false);
      component.value.set(new Date(2025, 2, 5));
      fixture.detectChanges();
      openCalendar();

      expect(getDropdowns().length, 'No debe haber selectores').toBe(0);
      expect(fixture.nativeElement.querySelector('.ddr-datepicker__title').textContent, 'Debe mostrarse el año en el título').toContain('2025');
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
      expect(modal.querySelector('.ddr-modal__content--title')!.textContent, 'El título del modal debe ser el label').toContain('Fecha');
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
});
