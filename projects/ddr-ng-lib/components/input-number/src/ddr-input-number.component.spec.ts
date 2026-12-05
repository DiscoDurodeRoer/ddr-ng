import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { beforeEach, describe, expect, it } from 'vitest';
import { DdrInputNumberComponent } from './ddr-input-number.component';

@Component({
  imports: [DdrInputNumberComponent],
  template: `
    <ddr-input-number
      [(value)]="value"
      [label]="label()"
      [min]="min()"
      [max]="max()"
      [step]="step()"
      [allowNegative]="allowNegative()"
      [allowDecimals]="allowDecimals()"
      [disabled]="disabled()"
      [hidden]="hidden()"
      (keyPressed)="keys.push($event)"
      (clickInput)="clicks = clicks + 1"
      (focusLost)="blurs = blurs + 1" />
  `
})
class InputNumberHostComponent {
  value = signal<number>(5);
  readonly label = signal<string | undefined>('Cantidad');
  readonly min = signal<number | undefined>(undefined);
  readonly max = signal<number | undefined>(undefined);
  readonly step = signal<number>(1);
  readonly allowNegative = signal<boolean>(true);
  readonly allowDecimals = signal<boolean>(true);
  readonly disabled = signal<boolean>(false);
  readonly hidden = signal<boolean>(false);
  keys: number[] = [];
  clicks = 0;
  blurs = 0;
}

describe('DdrInputNumberComponent', () => {
  let fixture: ComponentFixture<InputNumberHostComponent>;
  let host: InputNumberHostComponent;

  const input = () => fixture.nativeElement.querySelector('input') as HTMLInputElement;
  const component = () => fixture.debugElement.query(By.directive(DdrInputNumberComponent)).componentInstance as DdrInputNumberComponent;
  const type = (text: string) => {
    input().value = text;
    input().dispatchEvent(new Event('input'));
    fixture.detectChanges();
  };
  const keydown = (key: string) => {
    const event = new KeyboardEvent('keydown', { key, cancelable: true });
    input().dispatchEvent(event);
    return event.defaultPrevented;
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputNumberHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InputNumberHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should render a number input with the label and the value', () => {
    expect(input().type, 'El input debe ser de tipo number').toBe('number');
    expect(input().value, 'Debe mostrarse el valor inicial').toBe('5');
    expect(fixture.nativeElement.querySelector('label')?.textContent, 'Debe mostrarse el label').toContain('Cantidad');
  });

  it('should update the model when typing a number', () => {
    type('42');

    expect(host.value(), 'El model debe recibir el número').toBe(42);
    expect(typeof host.value(), 'El valor debe ser numérico').toBe('number');
  });

  it('should set the minimum value (0 by default) when the input is cleared', () => {
    type('');
    expect(host.value(), 'Vacío equivale a 0 por defecto').toBe(0);
  });

  it('should use min as empty value when it is negative', () => {
    host.min.set(-10);
    fixture.detectChanges();

    type('');

    expect(host.value(), 'Vacío equivale al menor de min, max y 0').toBe(-10);
  });

  it('should apply min, max and step to the native input', () => {
    host.min.set(1);
    host.max.set(10);
    host.step.set(0.5);
    fixture.detectChanges();

    expect(input().min, 'Debe aplicarse min').toBe('1');
    expect(input().max, 'Debe aplicarse max').toBe('10');
    expect(input().step, 'Debe aplicarse step').toBe('0.5');
  });

  it('should apply min and max equal to 0 to the native input', () => {
    host.min.set(0);
    host.max.set(0);
    fixture.detectChanges();

    expect(input().min, 'min = 0 debe aplicarse').toBe('0');
    expect(input().max, 'max = 0 debe aplicarse').toBe('0');

    host.min.set(undefined);
    host.max.set(undefined);
    fixture.detectChanges();
    expect(input().min, 'Sin min no debe haber atributo').toBe('');
  });

  it('should use min as empty value when it is positive', () => {
    host.min.set(5);
    fixture.detectChanges();

    type('');

    expect(host.value(), 'Vacío no puede quedar por debajo del mínimo').toBe(5);
  });

  it('should block exponent and plus characters', () => {
    expect(keydown('e'), 'Debe bloquearse la e').toBe(true);
    expect(keydown('E'), 'Debe bloquearse la E').toBe(true);
    expect(keydown('+'), 'Debe bloquearse el +').toBe(true);
    expect(keydown('5'), 'No debe bloquearse un dígito').toBe(false);
    expect(keydown('-'), 'Por defecto se permiten negativos').toBe(false);
    expect(keydown('.'), 'Por defecto se permiten decimales').toBe(false);
  });

  it('should block the minus sign when allowNegative is false', () => {
    host.allowNegative.set(false);
    fixture.detectChanges();

    expect(keydown('-'), 'Debe bloquearse el signo menos').toBe(true);
  });

  it('should block decimal separators when allowDecimals is false', () => {
    host.allowDecimals.set(false);
    fixture.detectChanges();

    expect(keydown('.'), 'Debe bloquearse el punto').toBe(true);
    expect(keydown(','), 'Debe bloquearse la coma').toBe(true);
  });

  it('should emit keyPressed with the numeric value', () => {
    host.value.set(7);
    fixture.detectChanges();

    component().onKeyPressed();

    expect(host.keys, 'keyPressed debe emitir el valor numérico').toEqual([7]);
  });

  it('should emit clickInput only when not disabled', () => {
    component().onClickInput(new MouseEvent('click'));
    expect(host.clicks, 'Debe emitirse el click').toBe(1);

    host.disabled.set(true);
    fixture.detectChanges();
    component().onClickInput(new MouseEvent('click'));
    expect(host.clicks, 'No debe emitirse el click si está deshabilitado').toBe(1);
    expect(input().disabled, 'El input debe estar deshabilitado').toBe(true);
  });

  it('should emit focusLost', () => {
    component().onFocusLost();
    expect(host.blurs, 'Debe emitirse focusLost').toBe(1);
  });

  it('should hide the component when hidden is true', () => {
    host.hidden.set(true);
    fixture.detectChanges();

    const wrapper = fixture.nativeElement.querySelector('.ddr-input-number') as HTMLElement;
    expect(wrapper.classList.contains('d-none'), 'Debe ocultarse con d-none').toBe(true);
  });
});
