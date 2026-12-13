import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { expect, describe, it, vi, beforeEach } from 'vitest';
import { DdrCheckboxComponent } from './ddr-checkbox.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';

describe('DdrCheckboxComponent', () => {
  let fixture: ComponentFixture<DdrCheckboxComponent<string>>;
  let component: DdrCheckboxComponent<string>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DdrTranslatePipe, DdrCheckboxComponent],
      providers: [provideHttpClient(withXhr())],
    }).compileComponents();

    fixture = TestBed.createComponent(DdrCheckboxComponent<string>);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('options', [
      { label: 'Java', value: 'java', selected: false },
      { label: 'Angular', value: 'angular', selected: false },
      { label: 'NestJS', value: 'nestjs', selected: false },
      { label: 'Javascript', value: 'javascript', selected: false },
      { label: 'C', value: 'c', selected: false },
      { label: 'C++', value: 'cpp', selected: false },
    ]);
  });
  it('should click checks', () => {
    fixture.detectChanges();

    vi.spyOn(component.clickCheck, 'emit');

    let firstCheckbox = fixture.debugElement.query(
      By.css(
        '.ddr-checkbox__container:first-child .ddr-checkbox__container--input',
      ),
    );
    firstCheckbox.triggerEventHandler('click');

    fixture.detectChanges();
    expect(
      component.clickCheck.emit,
      'El evento clickCheck debe lanzarse',
    ).toHaveBeenCalledWith(['java']);

    let secondCheckbox = fixture.debugElement.query(
      By.css(
        '.ddr-checkbox__container:nth-child(2) .ddr-checkbox__container--input',
      ),
    );
    secondCheckbox.triggerEventHandler('click');

    fixture.detectChanges();
    expect(
      component.clickCheck.emit,
      'El evento clickCheck debe lanzarse',
    ).toHaveBeenCalledWith(['java', 'angular']);

    firstCheckbox.triggerEventHandler('click');

    fixture.detectChanges();
    expect(
      component.clickCheck.emit,
      'El evento clickCheck debe lanzarse',
    ).toHaveBeenCalledWith(['angular']);
  });

  it('should not click checkbox', () => {
    fixture.componentRef.setInput('disabled', true);

    fixture.detectChanges();

    vi.spyOn(component.clickCheck, 'emit');

    const checkboxes = fixture.debugElement.queryAll(
      By.css('.ddr-checkbox__container--input'),
    );
    for (const checkbox of checkboxes) {
      checkbox.triggerEventHandler('click');

      fixture.detectChanges();
      expect(
        component.clickCheck.emit,
        'El evento clickCheck no debe lanzarse',
      ).not.toHaveBeenCalledWith();
    }
  });

  it('should apply the inline layout and show the label', () => {
    fixture.componentRef.setInput('label', 'Lenguajes');
    fixture.detectChanges();

    const root = fixture.nativeElement.querySelector('.ddr-checkbox') as HTMLElement;
    expect(root.classList.contains('flex-column'), 'En columna por defecto').toBe(true);
    expect(fixture.nativeElement.querySelector('.ddr-checkbox__label')?.textContent, 'Debe mostrarse el label').toContain('Lenguajes');

    fixture.componentRef.setInput('inline', true);
    fixture.detectChanges();

    expect(root.classList.contains('flex-wrap'), 'En línea con inline').toBe(true);
    expect(root.classList.contains('flex-column'), 'Sin columna con inline').toBe(false);
    expect(fixture.nativeElement.querySelector('.ddr-checkbox__label--inline'), 'Label en línea').not.toBeNull();
  });
  it('should disable only the options marked as disabled', () => {
    fixture.componentRef.setInput('options', [
      { label: 'Java', value: 'java', disabled: true },
      { label: 'Angular', value: 'angular' },
    ]);
    fixture.detectChanges();
    vi.spyOn(component.clickCheck, 'emit');

    const inputs = fixture.debugElement.queryAll(By.css('.ddr-checkbox__container--input'));
    expect(inputs[0].nativeElement.classList, 'La primera opción debe estar deshabilitada').toContain('ddr-checkbox__container--input--disabled');
    expect(inputs[0].nativeElement.getAttribute('aria-disabled'), 'Debe indicarse aria-disabled').toBe('true');
    expect(inputs[1].nativeElement.classList, 'La segunda opción no debe estar deshabilitada').not.toContain('ddr-checkbox__container--input--disabled');
    expect(inputs[1].nativeElement.getAttribute('aria-disabled'), 'Sin aria-disabled en la habilitada').toBeNull();

    inputs[0].triggerEventHandler('click', new MouseEvent('click'));
    fixture.detectChanges();
    expect(component.clickCheck.emit, 'No debe emitirse al pulsar la deshabilitada').not.toHaveBeenCalled();
    expect(component.value(), 'El valor no debe cambiar').toEqual([]);

    inputs[1].triggerEventHandler('click', new MouseEvent('click'));
    fixture.detectChanges();
    expect(component.clickCheck.emit, 'Debe poder marcarse la habilitada').toHaveBeenCalledWith(['angular']);
  });

  it('should apply the size classes', () => {
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector('.ddr-checkbox') as HTMLElement;
    expect(component.size(), 'El tamaño por defecto es medium').toBe('medium');
    expect(root.classList.contains('ddr-checkbox--small') || root.classList.contains('ddr-checkbox--large'), 'Medium no añade modificador').toBe(false);

    fixture.componentRef.setInput('size', 'small');
    fixture.detectChanges();
    expect(root.classList, 'Debe aplicarse small').toContain('ddr-checkbox--small');

    fixture.componentRef.setInput('size', 'large');
    fixture.detectChanges();
    expect(root.classList, 'Debe aplicarse large').toContain('ddr-checkbox--large');
    expect(root.classList, 'Ya no debe ser small').not.toContain('ddr-checkbox--small');
  });
});

describe('DdrCheckboxComponent con objetos (compareFn)', () => {
  interface Lang { id: number; name: string }
  let fixture: ComponentFixture<DdrCheckboxComponent<Lang>>;
  let component: DdrCheckboxComponent<Lang>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DdrCheckboxComponent],
      providers: [provideHttpClient(withXhr())],
    }).compileComponents();

    fixture = TestBed.createComponent(DdrCheckboxComponent<Lang>);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('options', [
      { label: 'Java', value: { id: 1, name: 'Java' } },
      { label: 'Angular', value: { id: 2, name: 'Angular' } },
    ]);
    fixture.componentRef.setInput('compareFn', (a: Lang, b: Lang) => a?.id === b?.id);
  });

  it('should mark the options whose value matches with compareFn', () => {
    // Objetos distintos (otra referencia) con el mismo id
    component.value.set([{ id: 2, name: 'Angular' }]);
    fixture.detectChanges();

    const active = fixture.nativeElement.querySelectorAll('.ddr-checkbox__container--input--active');
    expect(active.length, 'Debe marcarse la opción con el mismo id').toBe(1);
  });

  it('should remove a value using compareFn when it is unchecked', () => {
    component.value.set([{ id: 1, name: 'Java' }]);
    fixture.detectChanges();

    const first = fixture.debugElement.query(By.css('.ddr-checkbox__container:nth-child(1) .ddr-checkbox__container--input'));
    first.triggerEventHandler('click', new MouseEvent('click'));
    fixture.detectChanges();

    expect(component.value(), 'Debe quitarse el valor aunque sea otra referencia').toEqual([]);
  });
});
