import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';
import { expect, describe, it, vi, beforeEach } from 'vitest';
import { DdrChipComponent } from './ddr-chip.component';
import { DdrChipValueComponent } from './components/ddr-chip-value/ddr-chip-value.component';

const INPUT_SELECTOR = '.ddr-chip__container__input input';

function typeText(element: HTMLInputElement, text: string): void {
  element.value = text;
  element.dispatchEvent(new Event('input'));
}

function pressKey(element: HTMLInputElement, key: string): void {
  element.dispatchEvent(new KeyboardEvent('keyup', { key }));
}

function getChipTexts<T>(fixture: ComponentFixture<T>): string[] {
  return Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll('.ddr-chip-value__value')).map((e) => e.textContent!.trim());
}

describe('DdrChipComponent', () => {
  let fixture: ComponentFixture<DdrChipComponent>;
  let component: DdrChipComponent;

  const getInput = (): HTMLInputElement => fixture.debugElement.query(By.css(INPUT_SELECTOR)).nativeElement;

  const addValue = (text: string): void => {
    typeText(getInput(), text);
    fixture.detectChanges();
    pressKey(getInput(), 'Enter');
    fixture.detectChanges();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DdrChipComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DdrChipComponent);
    component = fixture.componentInstance;
  });

  describe('render', () => {
    it('should create', () => {
      fixture.detectChanges();
      expect(component).toBeTruthy();
    });

    it('should render an empty chip by default', () => {
      fixture.detectChanges();

      expect(fixture.nativeElement.querySelector('.ddr-chip'), 'Debe pintarse el contenedor').not.toBeNull();
      expect(fixture.nativeElement.querySelector('.ddr-chip__label'), 'No debe pintarse label por defecto').toBeNull();
      expect(fixture.debugElement.queryAll(By.directive(DdrChipValueComponent)).length, 'No debe haber valores').toBe(0);
      expect(getInput().value, 'El input debe estar vacío').toBe('');
    });

    it('should render the initial values', () => {
      fixture.componentRef.setInput('value', ['Java', 'Angular']);
      fixture.detectChanges();

      expect(getChipTexts(fixture), 'Deben pintarse los valores').toEqual(['Java', 'Angular']);
    });
  });

  describe('inputs', () => {
    it('should render the label with name', () => {
      fixture.componentRef.setInput('label', 'Tecnologías');
      fixture.componentRef.setInput('name', 'tecnologias');
      fixture.detectChanges();

      const label: HTMLLabelElement = fixture.nativeElement.querySelector('.ddr-chip__label');
      expect(label.textContent!.trim(), 'El label debe acabar en dos puntos').toBe('Tecnologías:');
      expect(label.getAttribute('for'), 'El label debe apuntar al name').toBe('tecnologias');
      expect(getInput().id, 'El input debe tener id igual al name').toBe('tecnologias');
      expect(getInput().getAttribute('name'), 'El input debe tener name').toBe('tecnologias');
    });

    it('should hide the delete icons when canDelete is false', () => {
      fixture.componentRef.setInput('value', ['Java']);
      fixture.componentRef.setInput('canDelete', false);
      fixture.detectChanges();

      expect(fixture.nativeElement.querySelector('.ddr-chip-value__icon'), 'No debe pintarse el icono de borrar').toBeNull();
    });

    it('should truncate the initial values to maxValues', () => {
      fixture.componentRef.setInput('value', ['a', 'b', 'c', 'd']);
      fixture.componentRef.setInput('maxValues', 2);
      fixture.detectChanges();

      expect(component.value(), 'Deben recortarse los valores al máximo').toEqual(['a', 'b']);
      expect(getChipTexts(fixture)).toEqual(['a', 'b']);
    });

    it('should not insert more values than maxValues', () => {
      fixture.componentRef.setInput('maxValues', 2);
      fixture.detectChanges();
      vi.spyOn(component.insertValue, 'emit');

      addValue('a');
      addValue('b');
      addValue('c');

      expect(component.value(), 'No deben insertarse más valores que maxValues').toEqual(['a', 'b']);
      expect(component.insertValue.emit, 'insertValue solo debe lanzarse dos veces').toHaveBeenCalledTimes(2);
      expect(getInput().value, 'El input debe limpiarse aunque no se inserte').toBe('');
    });

    it('should insert a value when the separator is typed', () => {
      fixture.componentRef.setInput('separator', ',');
      fixture.detectChanges();
      vi.spyOn(component.insertValue, 'emit');

      typeText(getInput(), 'Java,');
      fixture.detectChanges();
      pressKey(getInput(), ',');
      fixture.detectChanges();

      expect(component.value(), 'Debe insertarse el valor antes del separador').toEqual(['Java']);
      expect(component.insertValue.emit, 'El evento insertValue debe lanzarse').toHaveBeenCalledWith('Java');
      expect(getInput().value, 'El input debe limpiarse').toBe('');
    });

    it('should not insert on keyup when there is no separator configured', () => {
      fixture.detectChanges();

      typeText(getInput(), 'Java,');
      pressKey(getInput(), ',');
      fixture.detectChanges();

      expect(component.value(), 'No debe insertarse sin separador ni Enter').toEqual([]);
      expect(component.valueInput(), 'El texto debe mantenerse en el input').toBe('Java,');
    });

    it('should not allow to insert values when readonly', () => {
      fixture.componentRef.setInput('readonly', true);
      fixture.detectChanges();

      addValue('Java');

      expect(component.value(), 'No deben insertarse valores en modo readonly').toEqual([]);
      expect(getInput().readOnly, 'El input nativo debe ser readonly').toBe(true);
    });

    it('should not allow to delete values when readonly', () => {
      fixture.componentRef.setInput('readonly', true);
      fixture.componentRef.setInput('value', ['Java', 'Angular']);
      fixture.detectChanges();
      vi.spyOn(component.removeValue, 'emit');

      expect(fixture.nativeElement.querySelector('.ddr-chip-value__icon'), 'No debe pintarse el icono de borrar').toBeNull();

      pressKey(getInput(), 'Backspace');
      fixture.detectChanges();
      component.onDelete('Java');
      fixture.detectChanges();

      expect(component.value(), 'No deben eliminarse valores en modo readonly').toEqual(['Java', 'Angular']);
      expect(component.removeValue.emit, 'El evento removeValue no debe lanzarse').not.toHaveBeenCalled();
    });

    it('should not mark the native input as readonly by default', () => {
      fixture.detectChanges();
      expect(getInput().readOnly, 'El input nativo no debe ser readonly').toBe(false);
    });
  });

  describe('outputs and keyboard', () => {
    it('should insert a value with Enter and emit insertValue and getValues', () => {
      fixture.detectChanges();
      vi.spyOn(component.insertValue, 'emit');
      vi.spyOn(component.getValues, 'emit');

      addValue('Java');

      expect(component.value(), 'Debe insertarse el valor').toEqual(['Java']);
      expect(getChipTexts(fixture), 'Debe pintarse el chip').toEqual(['Java']);
      expect(component.insertValue.emit, 'El evento insertValue debe lanzarse').toHaveBeenCalledWith('Java');
      expect(component.getValues.emit, 'El evento getValues debe lanzarse').toHaveBeenCalledWith(['Java']);
      expect(getInput().value, 'El input debe limpiarse').toBe('');
    });

    it('should not insert duplicated values', () => {
      fixture.detectChanges();
      addValue('Java');
      vi.spyOn(component.insertValue, 'emit');
      vi.spyOn(component.getValues, 'emit');

      addValue('Java');

      expect(component.value(), 'No debe duplicarse el valor').toEqual(['Java']);
      expect(component.insertValue.emit, 'El evento insertValue no debe lanzarse').not.toHaveBeenCalled();
      expect(component.getValues.emit, 'getValues se lanza igualmente').toHaveBeenCalledWith(['Java']);
    });

    it('should not insert empty values', () => {
      fixture.detectChanges();
      vi.spyOn(component.insertValue, 'emit');

      pressKey(getInput(), 'Enter');
      fixture.detectChanges();

      expect(component.value(), 'No debe insertarse un valor vacío').toEqual([]);
      expect(component.insertValue.emit, 'El evento insertValue no debe lanzarse').not.toHaveBeenCalled();
    });

    it('should remove the last value with Backspace when the input is empty', () => {
      fixture.componentRef.setInput('value', ['Java', 'Angular']);
      fixture.detectChanges();
      vi.spyOn(component.removeValue, 'emit');
      vi.spyOn(component.getValues, 'emit');

      pressKey(getInput(), 'Backspace');
      fixture.detectChanges();

      expect(component.value(), 'Debe eliminarse el último valor').toEqual(['Java']);
      expect(component.removeValue.emit, 'El evento removeValue debe lanzarse').toHaveBeenCalledWith('Angular');
      expect(component.getValues.emit, 'El evento getValues debe lanzarse').toHaveBeenCalledWith(['Java']);
    });

    it('should not remove values with Backspace when the input has text', () => {
      fixture.componentRef.setInput('value', ['Java']);
      fixture.detectChanges();
      vi.spyOn(component.removeValue, 'emit');

      typeText(getInput(), 'An');
      pressKey(getInput(), 'Backspace');
      fixture.detectChanges();

      expect(component.value(), 'No debe eliminarse ningún valor').toEqual(['Java']);
      expect(component.removeValue.emit, 'El evento removeValue no debe lanzarse').not.toHaveBeenCalled();
    });

    it('should do nothing with Backspace when there are no values', () => {
      fixture.detectChanges();
      vi.spyOn(component.removeValue, 'emit');

      pressKey(getInput(), 'Backspace');

      expect(component.removeValue.emit, 'El evento removeValue no debe lanzarse').not.toHaveBeenCalled();
    });

    it('should not remove the last chip when deleting the last typed character', () => {
      fixture.componentRef.setInput('value', ['Java']);
      fixture.detectChanges();

      typeText(getInput(), 'a');
      fixture.detectChanges();
      typeText(getInput(), '');
      fixture.detectChanges();
      pressKey(getInput(), 'Backspace');
      fixture.detectChanges();

      expect(component.value(), 'El chip existente no debe eliminarse').toEqual(['Java']);
    });

    it('should remove the last chip with a second Backspace once the input is empty', () => {
      fixture.componentRef.setInput('value', ['Java']);
      fixture.detectChanges();

      typeText(getInput(), 'a');
      fixture.detectChanges();
      typeText(getInput(), '');
      pressKey(getInput(), 'Backspace');
      fixture.detectChanges();
      // Con el campo vacío el navegador no lanza el evento input, solo el keyup
      pressKey(getInput(), 'Backspace');
      fixture.detectChanges();

      expect(component.value(), 'Debe eliminarse el último chip').toEqual([]);
    });

    it('should remove the last chip with Backspace right after inserting a value', () => {
      fixture.componentRef.setInput('value', ['Java']);
      fixture.detectChanges();

      typeText(getInput(), 'A');
      typeText(getInput(), 'An');
      fixture.detectChanges();
      pressKey(getInput(), 'Enter');
      fixture.detectChanges();
      pressKey(getInput(), 'Backspace');
      fixture.detectChanges();

      expect(component.value(), 'Debe eliminarse el último chip insertado').toEqual(['Java']);
    });

    it('should delete a value when its delete icon is clicked', () => {
      fixture.componentRef.setInput('value', ['Java', 'Angular', 'C']);
      fixture.detectChanges();
      vi.spyOn(component.removeValue, 'emit');
      vi.spyOn(component.getValues, 'emit');

      const chips = fixture.debugElement.queryAll(By.directive(DdrChipValueComponent));
      chips[1].query(By.css('.ddr-chip-value__icon')).triggerEventHandler('click', new MouseEvent('click'));
      fixture.detectChanges();

      expect(component.value(), 'Debe eliminarse el valor pulsado').toEqual(['Java', 'C']);
      expect(getChipTexts(fixture)).toEqual(['Java', 'C']);
      expect(component.removeValue.emit, 'El evento removeValue debe lanzarse').toHaveBeenCalledWith('Angular');
      expect(component.getValues.emit, 'El evento getValues debe lanzarse').toHaveBeenCalledWith(['Java', 'C']);
    });

    it('should emit clickValue when a chip is clicked', () => {
      fixture.componentRef.setInput('value', ['Java', 'Angular']);
      fixture.detectChanges();
      vi.spyOn(component.clickValue, 'emit');

      const chips = fixture.debugElement.queryAll(By.css('.ddr-chip-value'));
      chips[1].triggerEventHandler('click', new MouseEvent('click'));

      expect(component.clickValue.emit, 'El evento clickValue debe lanzarse').toHaveBeenCalledWith('Angular');
    });
  });

  describe('model', () => {
    it('should render the values set from outside', () => {
      fixture.detectChanges();
      component.value.set(['a', 'b']);
      fixture.detectChanges();

      expect(getChipTexts(fixture), 'Deben pintarse los valores del model').toEqual(['a', 'b']);
    });
  });
});

@Component({
  imports: [DdrChipComponent, FormsModule],
  template: `<ddr-chip name="ngmodel" [(ngModel)]="items" />`,
})
class NgModelHostComponent {
  readonly items = signal<string[]>(['item1']);
}

@Component({
  imports: [DdrChipComponent, ReactiveFormsModule],
  template: `
    <form [formGroup]="chipForm">
      <ddr-chip name="reactive" formControlName="items" />
    </form>
  `,
})
class ReactiveHostComponent {
  readonly chipForm = new FormGroup({
    items: new FormControl<string[]>(['item1', 'item2'], { nonNullable: true }),
  });
}

@Component({
  imports: [DdrChipComponent, FormField],
  template: `<ddr-chip [formField]="chipForm.items" />`,
})
class SignalFormsHostComponent {
  readonly model = signal<{ items: string[] }>({ items: ['item1'] });
  readonly chipForm = form(this.model);
}

describe('DdrChipComponent (host)', () => {
  const getInnerInput = <T>(fixture: ComponentFixture<T>): HTMLInputElement =>
    fixture.debugElement.query(By.css(INPUT_SELECTOR)).nativeElement;

  const addValue = <T>(fixture: ComponentFixture<T>, text: string): void => {
    typeText(getInnerInput(fixture), text);
    fixture.detectChanges();
    pressKey(getInnerInput(fixture), 'Enter');
    fixture.detectChanges();
  };

  describe('ngModel', () => {
    let fixture: ComponentFixture<NgModelHostComponent>;

    beforeEach(async () => {
      await TestBed.configureTestingModule({ imports: [NgModelHostComponent] }).compileComponents();
      fixture = TestBed.createComponent(NgModelHostComponent);
      fixture.detectChanges();
      await fixture.whenStable();
      fixture.detectChanges();
    });

    it('should render the ngModel values', () => {
      expect(getChipTexts(fixture), 'Deben pintarse los valores de ngModel').toEqual(['item1']);
    });

    it('should update ngModel when a value is inserted and removed', async () => {
      addValue(fixture, 'item2');
      await fixture.whenStable();
      expect(fixture.componentInstance.items(), 'El ngModel debe incluir el nuevo valor').toEqual(['item1', 'item2']);

      pressKey(getInnerInput(fixture), 'Backspace');
      fixture.detectChanges();
      await fixture.whenStable();
      expect(fixture.componentInstance.items(), 'El ngModel debe reflejar el borrado').toEqual(['item1']);
    });

    it('should update the chips when the model changes', async () => {
      fixture.componentInstance.items.set(['a', 'b', 'c']);
      fixture.detectChanges();
      await fixture.whenStable();
      fixture.detectChanges();

      expect(getChipTexts(fixture), 'Deben pintarse los nuevos valores').toEqual(['a', 'b', 'c']);
    });
  });

  describe('Reactive Forms', () => {
    let fixture: ComponentFixture<ReactiveHostComponent>;

    beforeEach(async () => {
      await TestBed.configureTestingModule({ imports: [ReactiveHostComponent] }).compileComponents();
      fixture = TestBed.createComponent(ReactiveHostComponent);
      fixture.detectChanges();
      await fixture.whenStable();
      fixture.detectChanges();
    });

    it('should render the FormControl values', () => {
      expect(getChipTexts(fixture), 'Deben pintarse los valores del FormControl').toEqual(['item1', 'item2']);
    });

    it('should update the FormControl when a value is inserted', () => {
      addValue(fixture, 'item3');

      expect(fixture.componentInstance.chipForm.value.items, 'El FormControl debe actualizarse').toEqual(['item1', 'item2', 'item3']);
      expect(fixture.componentInstance.chipForm.dirty, 'El formulario debe marcarse como dirty').toBe(true);
    });

    it('should update the chips on setValue', () => {
      fixture.componentInstance.chipForm.controls.items.setValue(['x']);
      fixture.detectChanges();

      expect(getChipTexts(fixture), 'Deben pintarse los valores de setValue').toEqual(['x']);
    });
  });

  describe('Signal Forms', () => {
    let fixture: ComponentFixture<SignalFormsHostComponent>;
    let host: SignalFormsHostComponent;

    beforeEach(async () => {
      await TestBed.configureTestingModule({ imports: [SignalFormsHostComponent] }).compileComponents();
      fixture = TestBed.createComponent(SignalFormsHostComponent);
      host = fixture.componentInstance;
      fixture.detectChanges();
      await fixture.whenStable();
    });

    it('should render the form values', () => {
      expect(getChipTexts(fixture), 'Deben pintarse los valores del formulario').toEqual(['item1']);
    });

    it('should update the form model when values are inserted and deleted', () => {
      addValue(fixture, 'item2');
      expect(host.model().items, 'El modelo debe incluir el nuevo valor').toEqual(['item1', 'item2']);
      expect(host.chipForm.items().dirty(), 'El campo debe marcarse como dirty').toBe(true);

      fixture.debugElement.queryAll(By.css('.ddr-chip-value__icon'))[0].triggerEventHandler('click', new MouseEvent('click'));
      fixture.detectChanges();
      expect(host.model().items, 'El modelo debe reflejar el borrado').toEqual(['item2']);
    });

    it('should update the chips when the model changes', () => {
      host.model.set({ items: ['a', 'b'] });
      fixture.detectChanges();

      expect(getChipTexts(fixture), 'Deben pintarse los nuevos valores').toEqual(['a', 'b']);
    });
  });
});
