import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { form, FormField, required, disabled, readonly as readonlyRule, pattern as patternRule } from '@angular/forms/signals';
import { expect, describe, it, vi, beforeEach, afterEach } from 'vitest';
import { DdrInputComponent } from './ddr-input.component';
import { DdrSetFocusDirective } from './directives/ddr-set-focus.directive';

const INPUT_SELECTOR = '.ddr-input__input-container__input';
const LABEL_SELECTOR = '.ddr-input__input-container__label';

function typeText(element: HTMLInputElement, text: string): void {
  element.value = text;
  element.dispatchEvent(new Event('input'));
}

describe('DdrInputComponent', () => {
  let fixture: ComponentFixture<DdrInputComponent>;
  let component: DdrInputComponent;

  const getInput = (): HTMLInputElement => fixture.debugElement.query(By.css(INPUT_SELECTOR)).nativeElement;
  const getLabel = (): HTMLLabelElement | null => fixture.nativeElement.querySelector(LABEL_SELECTOR);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DdrInputComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DdrInputComponent);
    component = fixture.componentInstance;
  });

  describe('render', () => {
    it('should create', () => {
      fixture.detectChanges();
      expect(component).toBeTruthy();
    });

    it('should render the container and the input with default values', () => {
      fixture.detectChanges();
      const input = getInput();

      expect(fixture.nativeElement.querySelector('.ddr-input'), 'Debe pintarse el contenedor').not.toBeNull();
      expect(getLabel(), 'No debe pintarse label por defecto').toBeNull();
      expect(input.type, 'El input debe ser de tipo text').toBe('text');
      expect(input.value, 'El valor por defecto debe ser vacío').toBe('');
      expect(input.getAttribute('placeholder'), 'El placeholder por defecto debe ser vacío').toBe('');
      expect(input.getAttribute('autocomplete'), 'El autocomplete por defecto debe ser off').toBe('off');
      expect(input.hasAttribute('id'), 'No debe tener id sin name').toBe(false);
      expect(input.hasAttribute('name'), 'No debe tener name por defecto').toBe(false);
      expect(input.hasAttribute('pattern'), 'No debe tener pattern por defecto').toBe(false);
      expect(input.hasAttribute('maxlength'), 'No debe tener maxlength por defecto').toBe(false);
      expect(input.hasAttribute('minlength'), 'No debe tener minlength por defecto').toBe(false);
      expect(input.disabled, 'No debe estar deshabilitado por defecto').toBe(false);
      expect(input.readOnly, 'No debe ser readonly por defecto').toBe(false);
      expect(input.classList, 'Debe tener borde por defecto').toContain('ddr-input__input-container__input--border');
      expect(input.classList, 'Debe tener tamaño medium por defecto').toContain('ddr-input__input-container__input--medium');
      expect(input.classList, 'Debe ocupar todo el ancho por defecto').toContain('w-100');
      expect(input.classList, 'No debe ser válido ni inválido sin validar').not.toContain('is-valid');
      expect(input.classList).not.toContain('is-invalid');
    });

    it('should apply the DdrSetFocusDirective to the input', () => {
      fixture.detectChanges();
      const directive = fixture.debugElement.query(By.directive(DdrSetFocusDirective));
      expect(directive, 'La directiva ddrSetFocus debe estar en el input').not.toBeNull();
    });
  });

  describe('inputs', () => {
    it('should render the label with for attribute', () => {
      fixture.componentRef.setInput('label', 'Nombre');
      fixture.componentRef.setInput('name', 'nombre');
      fixture.detectChanges();

      const label = getLabel();
      expect(label, 'Debe pintarse el label').not.toBeNull();
      expect(label!.textContent!.trim(), 'El label debe mostrar el texto').toBe('Nombre');
      expect(label!.getAttribute('for'), 'El label debe apuntar al name').toBe('nombre');
      expect(getInput().id, 'El input debe tener id igual al name').toBe('nombre');
      expect(getInput().getAttribute('name'), 'El input debe tener name').toBe('nombre');
    });

    it('should add (*) to the label when required', () => {
      fixture.componentRef.setInput('label', 'Nombre');
      fixture.componentRef.setInput('required', true);
      fixture.detectChanges();

      expect(getLabel()!.textContent!.trim(), 'El label debe indicar que es obligatorio').toBe('Nombre(*)');
      expect(getInput().hasAttribute('required'), 'El input debe tener el atributo required').toBe(true);
    });

    it('should not set the required attribute when required is false', () => {
      fixture.detectChanges();
      expect(getInput().hasAttribute('required'), 'El input no debe tener el atributo required').toBe(false);
    });

    it('should apply bold to the label', () => {
      fixture.componentRef.setInput('label', 'Nombre');
      fixture.componentRef.setInput('labelBold', true);
      fixture.detectChanges();

      expect(getLabel()!.classList, 'El label debe estar en negrita').toContain('fw-bold');
    });

    it('should render the tooltip icon only when tooltipText and label exist', () => {
      fixture.componentRef.setInput('tooltipText', 'Ayuda');
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector('.bi-info-circle'), 'Sin label no hay icono de tooltip').toBeNull();

      fixture.componentRef.setInput('label', 'Nombre');
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector('.bi-info-circle'), 'Debe pintarse el icono de tooltip').not.toBeNull();
    });

    it('should set the aria-label only when there is no label', () => {
      fixture.componentRef.setInput('ariaLabel', 'Campo de nombre');
      fixture.detectChanges();
      expect(getInput().getAttribute('aria-label'), 'Debe aplicarse aria-label sin label').toBe('Campo de nombre');

      fixture.componentRef.setInput('label', 'Nombre');
      fixture.detectChanges();
      expect(getInput().hasAttribute('aria-label'), 'No debe aplicarse aria-label con label').toBe(false);
    });

    it('should set placeholder and autocomplete', () => {
      fixture.componentRef.setInput('placeholder', 'Escribe aquí');
      fixture.componentRef.setInput('autocomplete', 'email');
      fixture.detectChanges();

      expect(getInput().getAttribute('placeholder'), 'Debe aplicarse el placeholder').toBe('Escribe aquí');
      expect(getInput().getAttribute('autocomplete'), 'Debe aplicarse el autocomplete').toBe('email');
    });

    it('should set pattern, minlength and maxlength attributes', () => {
      fixture.componentRef.setInput('pattern', [/^[a-z]+$/, /^b/]);
      fixture.componentRef.setInput('minLength', 2);
      fixture.componentRef.setInput('maxLength', 5);
      fixture.detectChanges();

      expect(getInput().getAttribute('pattern'), 'Debe usarse el primer patrón').toBe('^[a-z]+$');
      expect(getInput().getAttribute('minlength'), 'Debe aplicarse minlength').toBe('2');
      expect(getInput().getAttribute('maxlength'), 'Debe aplicarse maxlength').toBe('5');
    });

    it('should apply the size classes', () => {
      fixture.componentRef.setInput('size', 'small');
      fixture.detectChanges();
      expect(getInput().classList, 'Debe tener la clase small').toContain('ddr-input__input-container__input--small');
      expect(getInput().classList).not.toContain('ddr-input__input-container__input--medium');

      fixture.componentRef.setInput('size', 'large');
      fixture.detectChanges();
      expect(getInput().classList, 'Debe tener la clase large').toContain('ddr-input__input-container__input--large');
      expect(getInput().classList).not.toContain('ddr-input__input-container__input--small');
    });

    it('should remove the border', () => {
      fixture.componentRef.setInput('border', false);
      fixture.detectChanges();

      expect(getInput().classList, 'Debe tener la clase sin borde').toContain('ddr-input__input-container__input--without-border');
      expect(getInput().classList).not.toContain('ddr-input__input-container__input--border');
    });

    it('should apply inline classes', () => {
      fixture.componentRef.setInput('label', 'Nombre');
      fixture.componentRef.setInput('inline', true);
      fixture.detectChanges();

      expect(fixture.nativeElement.querySelector('.ddr-input__input-container').classList, 'El contenedor debe ser inline')
        .toContain('ddr-input__input-container--inline');
      expect(getLabel()!.classList, 'El label debe ser inline').toContain('ddr-input__input-container__label--inline');
      expect(getInput().classList, 'El input debe ser inline').toContain('ddr-input__input-container__input--inline');
      expect(getInput().classList, 'El input inline no ocupa todo el ancho').not.toContain('w-100');
    });

    it('should apply transparent classes', () => {
      fixture.componentRef.setInput('label', 'Nombre');
      fixture.componentRef.setInput('transparent', true);
      fixture.detectChanges();

      expect(getLabel()!.classList, 'El label debe ser transparente').toContain('ddr-input__input-container__label--transparent');
      expect(getInput().classList, 'El input debe ser transparente').toContain('ddr-input__input-container__input--transparent');
      expect(getInput().classList).toContain('ddr-input__input-container__input--border-transparent');
    });

    it('should hide the component', () => {
      fixture.componentRef.setInput('hidden', true);
      fixture.detectChanges();

      expect(fixture.nativeElement.querySelector('.ddr-input').classList, 'El componente debe ocultarse').toContain('d-none');
    });

    it('should disable the input and not emit clickInput', () => {
      fixture.componentRef.setInput('disabled', true);
      fixture.detectChanges();
      vi.spyOn(component.clickInput, 'emit');

      expect(getInput().disabled, 'El input debe estar deshabilitado').toBe(true);
      expect(getInput().classList, 'Debe tener la clase disabled').toContain('ddr-input__input-container__input--disabled');

      fixture.debugElement.query(By.css(INPUT_SELECTOR)).triggerEventHandler('click', new MouseEvent('click'));
      expect(component.clickInput.emit, 'El evento clickInput no debe lanzarse').not.toHaveBeenCalled();
    });

    it('should set the input as readonly', () => {
      fixture.componentRef.setInput('readonly', true);
      fixture.detectChanges();

      expect(getInput().readOnly, 'El input debe ser readonly').toBe(true);
    });

    it('should focus the input when focus is true', () => {
      vi.useFakeTimers();
      try {
        fixture.componentRef.setInput('focus', true);
        fixture.detectChanges();
        vi.advanceTimersByTime(100);

        expect(document.activeElement, 'El input debe tener el foco').toBe(getInput());
      } finally {
        vi.useRealTimers();
      }
    });
  });

  describe('outputs', () => {
    it('should update value and emit inputText on input', () => {
      fixture.detectChanges();
      vi.spyOn(component.inputText, 'emit');

      typeText(getInput(), 'hola');
      fixture.detectChanges();

      expect(component.value(), 'El valor debe actualizarse').toBe('hola');
      expect(component.dirtyInput(), 'El input debe marcarse como dirty').toBe(true);
      expect(component.inputText.emit, 'El evento inputText debe lanzarse').toHaveBeenCalledWith('hola');
    });

    it('should emit keyPressed with the current value on keyup', () => {
      fixture.detectChanges();
      vi.spyOn(component.keyPressed, 'emit');

      typeText(getInput(), 'abc');
      fixture.debugElement.query(By.css(INPUT_SELECTOR)).triggerEventHandler('keyup', new KeyboardEvent('keyup', { key: 'c' }));

      expect(component.keyPressed.emit, 'El evento keyPressed debe lanzarse').toHaveBeenCalledWith('abc');
    });

    it('should emit clickInput when clicked', () => {
      fixture.detectChanges();
      vi.spyOn(component.clickInput, 'emit');
      const event = new MouseEvent('click');

      fixture.debugElement.query(By.css(INPUT_SELECTOR)).triggerEventHandler('click', event);

      expect(component.clickInput.emit, 'El evento clickInput debe lanzarse').toHaveBeenCalledWith(event);
    });

    it('should emit focusLost on blur', () => {
      fixture.detectChanges();
      vi.spyOn(component.focusLost, 'emit');

      fixture.debugElement.query(By.css(INPUT_SELECTOR)).triggerEventHandler('blur');

      expect(component.focusLost.emit, 'El evento focusLost debe lanzarse').toHaveBeenCalled();
    });

    it('should emit hasErrors neutral when not validating', () => {
      vi.spyOn(component.hasErrors, 'emit');
      fixture.detectChanges();

      expect(component.hasErrors.emit, 'Debe emitirse el estado neutral').toHaveBeenCalledWith(null);
      expect(component.hasErrors.emit).not.toHaveBeenCalledWith('valid');
      expect(component.hasErrors.emit).not.toHaveBeenCalledWith('error');
    });
  });

  describe('model', () => {
    it('should render the value set from outside', () => {
      fixture.detectChanges();
      component.value.set('externo');
      fixture.detectChanges();

      expect(getInput().value, 'El input debe mostrar el valor del model').toBe('externo');
    });

    it('should render the value set via setInput', () => {
      fixture.componentRef.setInput('value', 'inicial');
      fixture.detectChanges();

      expect(getInput().value, 'El input debe mostrar el valor inicial').toBe('inicial');
    });
  });

  describe('validation (HTML)', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('validate', true);
      fixture.componentRef.setInput('required', true);
    });

    it('should not mark valid/invalid before the input is dirty', () => {
      fixture.detectChanges();

      expect(getInput().classList, 'No debe ser inválido sin interacción').not.toContain('is-invalid');
      expect(getInput().classList, 'No debe ser válido sin interacción').not.toContain('is-valid');
    });

    it('should be valid and emit hasErrors valid with a value', () => {
      fixture.detectChanges();
      vi.spyOn(component.hasErrors, 'emit');

      typeText(getInput(), 'hola');
      fixture.detectChanges();

      expect(component.valid(), 'El input debe ser válido').toBe(true);
      expect(getInput().classList, 'Debe tener la clase is-valid').toContain('is-valid');
      expect(fixture.nativeElement.querySelector('.valid-feedback'), 'Debe pintarse el feedback válido').not.toBeNull();
      expect(component.hasErrors.emit, 'Debe emitirse valid').toHaveBeenCalledWith('valid');
    });

    it('should be invalid with required error when emptied', () => {
      fixture.detectChanges();
      vi.spyOn(component.hasErrors, 'emit');

      typeText(getInput(), 'hola');
      fixture.detectChanges();
      typeText(getInput(), '');
      fixture.detectChanges();

      expect(component.valid(), 'El input debe ser inválido').toBe(false);
      expect(component.currentErrors().map(e => e.kind), 'Debe existir el error required').toEqual(['required']);
      expect(getInput().classList, 'Debe tener la clase is-invalid').toContain('is-invalid');
      expect(fixture.nativeElement.querySelector('.invalid-feedback'), 'Debe pintarse el feedback de error').not.toBeNull();
      expect(component.hasErrors.emit, 'Debe emitirse error').toHaveBeenCalledWith('error');
    });

    it('should detect pattern mismatch', () => {
      fixture.componentRef.setInput('pattern', [/^[a-z]+$/]);
      fixture.detectChanges();

      typeText(getInput(), 'ABC');
      fixture.detectChanges();

      expect(component.currentErrors().map(e => e.kind), 'Debe existir el error pattern').toEqual(['pattern']);
      expect(getInput().classList, 'Debe tener la clase is-invalid').toContain('is-invalid');

      typeText(getInput(), 'abc');
      fixture.detectChanges();
      expect(component.valid(), 'Con un valor que cumple el patrón debe ser válido').toBe(true);
    });

    it('should mark as dirty from the dirty input', () => {
      fixture.componentRef.setInput('dirty', true);
      fixture.detectChanges();

      expect(component.dirtyInput(), 'dirtyInput debe seguir al input dirty').toBe(true);
      expect(getInput().classList, 'Vacío y requerido debe ser inválido').toContain('is-invalid');
    });

    it('should not add a required error when the input is not required', () => {
      fixture.componentRef.setInput('required', false);
      fixture.detectChanges();

      typeText(getInput(), 'hola');
      fixture.detectChanges();
      typeText(getInput(), '');
      fixture.detectChanges();

      expect(component.valid(), 'Un input no obligatorio vacío debe ser válido').toBe(true);
    });

    it('should still validate the pattern when the input is not required', () => {
      fixture.componentRef.setInput('required', false);
      fixture.componentRef.setInput('pattern', [/^[a-z]+$/]);
      fixture.detectChanges();

      typeText(getInput(), 'ABC');
      fixture.detectChanges();

      expect(component.currentErrors().map(e => e.kind), 'Debe existir solo el error pattern').toEqual(['pattern']);
      expect(getInput().classList, 'Debe tener la clase is-invalid').toContain('is-invalid');
    });
  });

  describe('accessibility', () => {
    it('should associate the label with the input through name', () => {
      fixture.componentRef.setInput('label', 'Email');
      fixture.componentRef.setInput('name', 'email');
      fixture.detectChanges();

      expect(getLabel()!.getAttribute('for'), 'El for del label debe coincidir con el id del input').toBe(getInput().id);
    });
  });
});

@Component({
  imports: [DdrInputComponent],
  template: `
    <ddr-input [validate]="true" [required]="true" name="host" [(value)]="value" [pattern]="pattern()">
      <ng-template #templateValid><span class="host-valid">OK</span></ng-template>
      <ng-template #templateErrors let-errors="errors">
        @for (error of errors(); track error.kind) {
          <span class="host-error">{{ error.kind }}</span>
        }
      </ng-template>
    </ddr-input>
  `,
})
class TemplatesHostComponent {
  readonly value = signal<string>('');
  readonly pattern = signal<RegExp[]>([]);
}

@Component({
  imports: [DdrInputComponent, FormsModule],
  template: `<ddr-input name="ngmodel" [(ngModel)]="text" />`,
})
class NgModelHostComponent {
  readonly text = signal<string>('inicial');
}

@Component({
  imports: [DdrInputComponent, ReactiveFormsModule],
  template: `<ddr-input name="reactive" [formControl]="control" />`,
})
class ReactiveHostComponent {
  readonly control = new FormControl<string>('inicial', { nonNullable: true });
}

@Component({
  imports: [DdrInputComponent, FormField],
  template: `
    <ddr-input [validate]="true" [formField]="inputForm.text">
      <ng-template #templateValid><span class="host-valid">OK</span></ng-template>
      <ng-template #templateErrors let-errors="errors">
        @for (error of errors(); track error.kind) {
          <span class="host-error">{{ error.kind }}</span>
        }
      </ng-template>
    </ddr-input>
  `,
})
class SignalFormsHostComponent {
  readonly model = signal({ text: '' });
  readonly isDisabled = signal<boolean>(false);
  readonly isReadonly = signal<boolean>(false);
  readonly inputForm = form(this.model, (path) => {
    required(path.text);
    patternRule(path.text, /^[a-z]*$/);
    disabled(path.text, () => this.isDisabled());
    readonlyRule(path.text, () => this.isReadonly());
  });
}

describe('DdrInputComponent (host)', () => {
  const getInnerInput = <T>(fixture: ComponentFixture<T>): HTMLInputElement =>
    fixture.debugElement.query(By.css(INPUT_SELECTOR)).nativeElement;
  const getDdrInput = <T>(fixture: ComponentFixture<T>): DdrInputComponent =>
    fixture.debugElement.query(By.directive(DdrInputComponent)).componentInstance;

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('templates', () => {
    let fixture: ComponentFixture<TemplatesHostComponent>;

    beforeEach(async () => {
      await TestBed.configureTestingModule({ imports: [TemplatesHostComponent] }).compileComponents();
      fixture = TestBed.createComponent(TemplatesHostComponent);
      fixture.detectChanges();
    });

    it('should render the valid template when the value is valid', () => {
      typeText(getInnerInput(fixture), 'hola');
      fixture.detectChanges();

      expect(fixture.componentInstance.value(), 'El two-way binding debe actualizar el host').toBe('hola');
      expect(fixture.nativeElement.querySelector('.valid-feedback .host-valid'), 'Debe proyectarse templateValid').not.toBeNull();
      expect(fixture.nativeElement.querySelector('.host-error'), 'No debe haber errores').toBeNull();
    });

    it('should render the errors template with the errors context', () => {
      typeText(getInnerInput(fixture), 'hola');
      fixture.detectChanges();
      typeText(getInnerInput(fixture), '');
      fixture.detectChanges();

      const errors = fixture.nativeElement.querySelectorAll('.invalid-feedback .host-error');
      expect(errors.length, 'Debe pintarse un error').toBe(1);
      expect(errors[0].textContent.trim(), 'El error debe ser required').toBe('required');
      expect(fixture.nativeElement.querySelector('.host-valid'), 'No debe pintarse templateValid').toBeNull();
    });

    it('should render the pattern error', () => {
      fixture.componentInstance.pattern.set([/^\d+$/]);
      fixture.detectChanges();

      typeText(getInnerInput(fixture), 'abc');
      fixture.detectChanges();

      const errors = Array.from(fixture.nativeElement.querySelectorAll('.host-error')).map((e) => (e as HTMLElement).textContent!.trim());
      expect(errors, 'Debe pintarse el error pattern').toEqual(['pattern']);
    });
  });

  describe('ngModel', () => {
    let fixture: ComponentFixture<NgModelHostComponent>;

    beforeEach(async () => {
      await TestBed.configureTestingModule({ imports: [NgModelHostComponent] }).compileComponents();
      fixture = TestBed.createComponent(NgModelHostComponent);
      fixture.detectChanges();
      await fixture.whenStable();
      fixture.detectChanges();
    });

    it('should write the ngModel value into the input', () => {
      expect(getDdrInput(fixture).value(), 'El componente debe recibir el valor de ngModel').toBe('inicial');
      expect(getInnerInput(fixture).value, 'El input debe mostrar el valor de ngModel').toBe('inicial');
    });

    it('should update ngModel when the user types', async () => {
      typeText(getInnerInput(fixture), 'cambiado');
      fixture.detectChanges();
      await fixture.whenStable();

      expect(fixture.componentInstance.text(), 'El ngModel debe actualizarse').toBe('cambiado');
    });

    it('should update the input when the model changes', async () => {
      fixture.componentInstance.text.set('desde fuera');
      fixture.detectChanges();
      await fixture.whenStable();
      fixture.detectChanges();

      expect(getInnerInput(fixture).value, 'El input debe reflejar el cambio de ngModel').toBe('desde fuera');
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

    it('should write the FormControl value into the input', () => {
      expect(getInnerInput(fixture).value, 'El input debe mostrar el valor del FormControl').toBe('inicial');
    });

    it('should update the FormControl when the user types', () => {
      typeText(getInnerInput(fixture), 'reactivo');
      fixture.detectChanges();

      expect(fixture.componentInstance.control.value, 'El FormControl debe actualizarse').toBe('reactivo');
      expect(fixture.componentInstance.control.dirty, 'El FormControl debe marcarse como dirty').toBe(true);
    });

    it('should update the input when setValue is called', () => {
      fixture.componentInstance.control.setValue('nuevo');
      fixture.detectChanges();

      expect(getInnerInput(fixture).value, 'El input debe reflejar setValue').toBe('nuevo');
    });

    it('should disable the input when the control is disabled', () => {
      fixture.componentInstance.control.disable();
      fixture.detectChanges();

      expect(getDdrInput(fixture).disabled(), 'El componente debe recibir disabled').toBe(true);
      expect(getInnerInput(fixture).disabled, 'El input debe deshabilitarse').toBe(true);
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

    it('should bind required and errors from the form', () => {
      const ddrInput = getDdrInput(fixture);

      expect(ddrInput.required(), 'required debe venir del formulario').toBe(true);
      expect(ddrInput.errors().map(e => e.kind), 'Los errores deben venir del formulario').toEqual(['required']);
      expect(ddrInput.usingSignalForms(), 'Debe detectarse Signal Forms').toBe(true);
      expect(getInnerInput(fixture).classList, 'Sin interacción no debe marcarse inválido').not.toContain('is-invalid');
    });

    it('should update the form model when the user types', () => {
      typeText(getInnerInput(fixture), 'hola');
      fixture.detectChanges();

      expect(host.model().text, 'El modelo del formulario debe actualizarse').toBe('hola');
      expect(host.inputForm.text().dirty(), 'El campo debe marcarse como dirty').toBe(true);
      expect(host.inputForm.text().valid(), 'El campo debe ser válido').toBe(true);
      expect(getInnerInput(fixture).classList, 'Debe tener la clase is-valid').toContain('is-valid');
      expect(fixture.nativeElement.querySelector('.host-valid'), 'Debe pintarse templateValid').not.toBeNull();
    });

    it('should show the form errors after interaction', () => {
      typeText(getInnerInput(fixture), 'ABC');
      fixture.detectChanges();

      const errors = Array.from(fixture.nativeElement.querySelectorAll('.host-error')).map((e) => (e as HTMLElement).textContent!.trim());
      expect(errors, 'Debe pintarse el error pattern del formulario').toEqual(['pattern']);
      expect(getInnerInput(fixture).classList, 'Debe tener la clase is-invalid').toContain('is-invalid');

      typeText(getInnerInput(fixture), '');
      fixture.detectChanges();
      const errorsEmpty = Array.from(fixture.nativeElement.querySelectorAll('.host-error')).map((e) => (e as HTMLElement).textContent!.trim());
      expect(errorsEmpty, 'Debe pintarse el error required del formulario').toEqual(['required']);
    });

    it('should render the model value set from outside', () => {
      host.model.set({ text: 'externo' });
      fixture.detectChanges();

      expect(getInnerInput(fixture).value, 'El input debe mostrar el valor del formulario').toBe('externo');
    });

    it('should bind disabled and readonly from the form', () => {
      host.isDisabled.set(true);
      fixture.detectChanges();
      expect(getInnerInput(fixture).disabled, 'El input debe deshabilitarse desde el formulario').toBe(true);

      host.isDisabled.set(false);
      host.isReadonly.set(true);
      fixture.detectChanges();
      expect(getInnerInput(fixture).disabled, 'El input debe habilitarse de nuevo').toBe(false);
      expect(getInnerInput(fixture).readOnly, 'El input debe ser readonly desde el formulario').toBe(true);
    });
  });
});
