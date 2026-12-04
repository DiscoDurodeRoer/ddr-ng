import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { form, FormField, required, maxLength as maxLengthRule, disabled } from '@angular/forms/signals';
import { expect, describe, it, vi, beforeEach } from 'vitest';
import { DdrTextareaComponent } from './ddr-textarea.component';

const TEXTAREA_SELECTOR = '.ddr-textarea__textarea';
const LABEL_SELECTOR = '.ddr-textarea__label';

function typeText(element: HTMLTextAreaElement, text: string): void {
  element.value = text;
  element.dispatchEvent(new Event('input'));
}

describe('DdrTextareaComponent', () => {
  let fixture: ComponentFixture<DdrTextareaComponent>;
  let component: DdrTextareaComponent;

  const getTextarea = (): HTMLTextAreaElement => fixture.debugElement.query(By.css(TEXTAREA_SELECTOR)).nativeElement;
  const getLabel = (): HTMLLabelElement | null => fixture.nativeElement.querySelector(LABEL_SELECTOR);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DdrTextareaComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DdrTextareaComponent);
    component = fixture.componentInstance;
  });

  describe('render', () => {
    it('should create', () => {
      fixture.detectChanges();
      expect(component).toBeTruthy();
    });

    it('should render the textarea with default values', () => {
      fixture.detectChanges();
      const textarea = getTextarea();

      expect(fixture.nativeElement.querySelector('.ddr-textarea'), 'Debe pintarse el contenedor').not.toBeNull();
      expect(getLabel(), 'No debe pintarse label por defecto').toBeNull();
      expect(textarea.value, 'El valor por defecto debe ser vacío').toBe('');
      expect(textarea.rows, 'rows por defecto debe ser 1').toBe(1);
      expect(textarea.cols, 'cols por defecto debe ser 10').toBe(10);
      expect(textarea.disabled, 'No debe estar deshabilitado por defecto').toBe(false);
      expect(textarea.readOnly, 'No debe ser readonly por defecto').toBe(false);
      expect(textarea.required, 'No debe ser obligatorio por defecto').toBe(false);
      expect(textarea.hasAttribute('maxlength'), 'No debe tener maxlength por defecto').toBe(false);
      expect(textarea.hasAttribute('minlength'), 'No debe tener minlength por defecto').toBe(false);
      expect(textarea.classList, 'Debe ocupar todo el ancho por defecto').toContain('w-100');
      expect(textarea.classList).not.toContain('is-valid');
      expect(textarea.classList).not.toContain('is-invalid');
    });
  });

  describe('inputs', () => {
    it('should render the label associated to the textarea', () => {
      fixture.componentRef.setInput('label', 'Descripción');
      fixture.componentRef.setInput('name', 'descripcion');
      fixture.detectChanges();

      expect(getLabel()!.textContent!.trim(), 'El label debe mostrar el texto').toBe('Descripción');
      expect(getLabel()!.getAttribute('for'), 'El label debe apuntar al name').toBe('descripcion');
      expect(getTextarea().id, 'El textarea debe tener id igual al name').toBe('descripcion');
      expect(getTextarea().name, 'El textarea debe tener name').toBe('descripcion');
    });

    it('should add (*): to the label when required', () => {
      fixture.componentRef.setInput('label', 'Descripción');
      fixture.componentRef.setInput('required', true);
      fixture.detectChanges();

      expect(getLabel()!.textContent!.trim(), 'El label debe indicar que es obligatorio').toBe('Descripción(*):');
      expect(getTextarea().required, 'El textarea debe ser obligatorio').toBe(true);
    });

    it('should apply bold and inline classes', () => {
      fixture.componentRef.setInput('label', 'Descripción');
      fixture.componentRef.setInput('labelBold', true);
      fixture.componentRef.setInput('inline', true);
      fixture.detectChanges();

      expect(fixture.nativeElement.querySelector('.ddr-textarea').classList, 'El contenedor debe ser inline').toContain('ddr-textarea--inline');
      expect(getLabel()!.classList, 'El label debe estar en negrita').toContain('fw-bold');
      expect(getLabel()!.classList, 'El label debe ser inline').toContain('ddr-textarea__label--inline');
      expect(getTextarea().classList, 'El textarea debe ser inline').toContain('ddr-textarea__textarea--inline');
      expect(getTextarea().classList, 'El textarea inline no ocupa todo el ancho').not.toContain('w-100');
    });

    it('should render the tooltip icon only with label and tooltipText', () => {
      fixture.componentRef.setInput('tooltipText', 'Ayuda');
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector('.bi-info-circle'), 'Sin label no hay icono de tooltip').toBeNull();

      fixture.componentRef.setInput('label', 'Descripción');
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector('.bi-info-circle'), 'Debe pintarse el icono de tooltip').not.toBeNull();
    });

    it('should set the aria-label only when there is no label', () => {
      fixture.componentRef.setInput('ariaLabel', 'Comentarios');
      fixture.detectChanges();
      expect(getTextarea().getAttribute('aria-label'), 'Debe aplicarse aria-label sin label').toBe('Comentarios');

      fixture.componentRef.setInput('label', 'Descripción');
      fixture.detectChanges();
      expect(getTextarea().hasAttribute('aria-label'), 'No debe aplicarse aria-label con label').toBe(false);
    });

    it('should set placeholder, rows, cols, minlength and maxlength', () => {
      fixture.componentRef.setInput('placeholder', 'Escribe aquí');
      fixture.componentRef.setInput('rows', 5);
      fixture.componentRef.setInput('cols', 40);
      fixture.componentRef.setInput('minLength', 3);
      fixture.componentRef.setInput('maxLength', 100);
      fixture.detectChanges();

      const textarea = getTextarea();
      expect(textarea.placeholder, 'Debe aplicarse el placeholder').toBe('Escribe aquí');
      expect(textarea.rows, 'Debe aplicarse rows').toBe(5);
      expect(textarea.cols, 'Debe aplicarse cols').toBe(40);
      expect(textarea.getAttribute('minlength'), 'Debe aplicarse minlength').toBe('3');
      expect(textarea.getAttribute('maxlength'), 'Debe aplicarse maxlength').toBe('100');
    });

    it('should disable the textarea and not emit clickTextarea', () => {
      fixture.componentRef.setInput('disabled', true);
      fixture.detectChanges();
      vi.spyOn(component.clickTextarea, 'emit');

      expect(getTextarea().disabled, 'El textarea debe estar deshabilitado').toBe(true);
      fixture.debugElement.query(By.css(TEXTAREA_SELECTOR)).triggerEventHandler('click', new MouseEvent('click'));
      expect(component.clickTextarea.emit, 'El evento clickTextarea no debe lanzarse').not.toHaveBeenCalled();
    });

    it('should set the textarea as readonly', () => {
      fixture.componentRef.setInput('readonly', true);
      fixture.detectChanges();

      expect(getTextarea().readOnly, 'El textarea debe ser readonly').toBe(true);
    });
  });

  describe('outputs', () => {
    it('should update value on input', () => {
      fixture.detectChanges();

      typeText(getTextarea(), 'texto largo');
      fixture.detectChanges();

      expect(component.value(), 'El valor debe actualizarse').toBe('texto largo');
      expect(component.dirtyInput(), 'Debe marcarse como dirty').toBe(true);
    });

    it('should emit clickTextarea when clicked', () => {
      fixture.detectChanges();
      vi.spyOn(component.clickTextarea, 'emit');
      const event = new MouseEvent('click');

      fixture.debugElement.query(By.css(TEXTAREA_SELECTOR)).triggerEventHandler('click', event);

      expect(component.clickTextarea.emit, 'El evento clickTextarea debe lanzarse').toHaveBeenCalledWith(event);
    });

    it('should emit keyPressed with the value on keyup', () => {
      fixture.detectChanges();
      vi.spyOn(component.keyPressed, 'emit');

      typeText(getTextarea(), 'abc');
      fixture.debugElement.query(By.css(TEXTAREA_SELECTOR)).triggerEventHandler('keyup', new KeyboardEvent('keyup'));

      expect(component.keyPressed.emit, 'El evento keyPressed debe lanzarse').toHaveBeenCalledWith('abc');
    });

    it('should emit blur when the textarea loses the focus', () => {
      fixture.detectChanges();
      vi.spyOn(component.blur, 'emit');

      fixture.debugElement.query(By.css(TEXTAREA_SELECTOR)).triggerEventHandler('blur');

      expect(component.blur.emit, 'El evento blur debe lanzarse').toHaveBeenCalled();
    });
  });

  describe('model', () => {
    it('should render the value set from outside', () => {
      fixture.detectChanges();
      component.value.set('externo');
      fixture.detectChanges();

      expect(getTextarea().value, 'El textarea debe mostrar el valor del model').toBe('externo');
    });
  });

  describe('validation (HTML) without templates', () => {
    it('should not throw when validating without projected templates', () => {
      fixture.componentRef.setInput('validate', true);
      fixture.detectChanges();

      typeText(getTextarea(), 'hola');
      expect(() => fixture.detectChanges(), 'No debe lanzar error sin plantillas').not.toThrow();
      expect(getTextarea().classList, 'Debe tener la clase is-valid').toContain('is-valid');
      expect(fixture.nativeElement.querySelector('.valid-feedback'), 'Debe pintarse el feedback válido vacío').not.toBeNull();
    });

    it('should render an empty invalid feedback without projected templates', () => {
      fixture.componentRef.setInput('validate', true);
      fixture.componentRef.setInput('required', true);
      fixture.detectChanges();

      typeText(getTextarea(), 'hola');
      fixture.detectChanges();
      typeText(getTextarea(), '');
      expect(() => fixture.detectChanges(), 'No debe lanzar error sin plantillas').not.toThrow();

      expect(component.valid(), 'El textarea debe ser inválido').toBe(false);
      expect(getTextarea().classList, 'Debe tener la clase is-invalid').toContain('is-invalid');
      const feedback: HTMLElement | null = fixture.nativeElement.querySelector('.invalid-feedback');
      expect(feedback, 'Debe pintarse el feedback de error').not.toBeNull();
      expect(feedback!.textContent!.trim(), 'El feedback debe estar vacío sin plantilla').toBe('');
    });
  });
});

@Component({
  imports: [DdrTextareaComponent],
  template: `
    <ddr-textarea [validate]="true" [required]="required()" name="host" [dirty]="dirty()" [(value)]="value">
      <ng-template #templateValid><span class="host-valid">OK</span></ng-template>
      <ng-template #templateErrors let-errors="errors">
        @for (error of errors(); track error.kind) {
          <span class="host-error">{{ error.kind }}</span>
        }
      </ng-template>
    </ddr-textarea>
  `,
})
class TemplatesHostComponent {
  readonly value = signal<string>('');
  readonly required = signal<boolean>(true);
  readonly dirty = signal<boolean>(false);
}

@Component({
  imports: [DdrTextareaComponent, FormsModule],
  template: `<ddr-textarea name="ngmodel" [(ngModel)]="text" />`,
})
class NgModelHostComponent {
  readonly text = signal<string>('inicial');
}

@Component({
  imports: [DdrTextareaComponent, ReactiveFormsModule],
  template: `<ddr-textarea name="reactive" [formControl]="control" />`,
})
class ReactiveHostComponent {
  readonly control = new FormControl<string>('inicial', { nonNullable: true });
}

@Component({
  imports: [DdrTextareaComponent, FormField],
  template: `
    <ddr-textarea [validate]="true" [formField]="textForm.text">
      <ng-template #templateValid><span class="host-valid">OK</span></ng-template>
      <ng-template #templateErrors let-errors="errors">
        @for (error of errors(); track error.kind) {
          <span class="host-error">{{ error.kind }}</span>
        }
      </ng-template>
    </ddr-textarea>
  `,
})
class SignalFormsHostComponent {
  readonly model = signal({ text: '' });
  readonly isDisabled = signal<boolean>(false);
  readonly textForm = form(this.model, (path) => {
    required(path.text);
    maxLengthRule(path.text, 5);
    disabled(path.text, () => this.isDisabled());
  });
}

describe('DdrTextareaComponent (host)', () => {
  const getInnerTextarea = <T>(fixture: ComponentFixture<T>): HTMLTextAreaElement =>
    fixture.debugElement.query(By.css(TEXTAREA_SELECTOR)).nativeElement;
  const getDdrTextarea = <T>(fixture: ComponentFixture<T>): DdrTextareaComponent =>
    fixture.debugElement.query(By.directive(DdrTextareaComponent)).componentInstance;
  const getErrorKinds = <T>(fixture: ComponentFixture<T>): string[] =>
    Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll('.invalid-feedback .host-error')).map((e) => e.textContent!.trim());

  describe('templates and HTML validation', () => {
    let fixture: ComponentFixture<TemplatesHostComponent>;

    beforeEach(async () => {
      await TestBed.configureTestingModule({ imports: [TemplatesHostComponent] }).compileComponents();
      fixture = TestBed.createComponent(TemplatesHostComponent);
      fixture.detectChanges();
    });

    it('should not show feedback before interaction', () => {
      expect(fixture.nativeElement.querySelector('.valid-feedback'), 'No debe pintarse feedback válido').toBeNull();
      expect(fixture.nativeElement.querySelector('.invalid-feedback'), 'No debe pintarse feedback de error').toBeNull();
    });

    it('should render the valid template when the value is valid', () => {
      typeText(getInnerTextarea(fixture), 'hola');
      fixture.detectChanges();

      expect(fixture.componentInstance.value(), 'El two-way binding debe actualizar el host').toBe('hola');
      expect(getInnerTextarea(fixture).classList, 'Debe tener la clase is-valid').toContain('is-valid');
      expect(fixture.nativeElement.querySelector('.valid-feedback .host-valid'), 'Debe proyectarse templateValid').not.toBeNull();
    });

    it('should render the required error when emptied', () => {
      typeText(getInnerTextarea(fixture), 'hola');
      fixture.detectChanges();
      typeText(getInnerTextarea(fixture), '');
      fixture.detectChanges();

      expect(getInnerTextarea(fixture).classList, 'Debe tener la clase is-invalid').toContain('is-invalid');
      expect(getErrorKinds(fixture), 'Debe pintarse el error required').toEqual(['required']);
      expect(getDdrTextarea(fixture).valid(), 'El componente debe ser inválido').toBe(false);
    });

    it('should be valid when empty and not required', () => {
      fixture.componentInstance.required.set(false);
      fixture.detectChanges();

      typeText(getInnerTextarea(fixture), '');
      fixture.detectChanges();

      expect(getDdrTextarea(fixture).valid(), 'Un textarea no obligatorio vacío debe ser válido').toBe(true);
      expect(fixture.nativeElement.querySelector('.host-valid'), 'Debe pintarse templateValid').not.toBeNull();
    });

    it('should mark as dirty from the dirty input', () => {
      fixture.componentInstance.dirty.set(true);
      fixture.detectChanges();

      expect(getDdrTextarea(fixture).dirtyInput(), 'dirtyInput debe seguir al input dirty').toBe(true);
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

    it('should write the ngModel value into the textarea', () => {
      expect(getInnerTextarea(fixture).value, 'El textarea debe mostrar el valor de ngModel').toBe('inicial');
    });

    it('should update ngModel when the user types', async () => {
      typeText(getInnerTextarea(fixture), 'cambiado');
      fixture.detectChanges();
      await fixture.whenStable();

      expect(fixture.componentInstance.text(), 'El ngModel debe actualizarse').toBe('cambiado');
    });

    it('should update the textarea when the model changes', async () => {
      fixture.componentInstance.text.set('desde fuera');
      fixture.detectChanges();
      await fixture.whenStable();
      fixture.detectChanges();

      expect(getInnerTextarea(fixture).value, 'El textarea debe reflejar el cambio de ngModel').toBe('desde fuera');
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

    it('should write the FormControl value into the textarea', () => {
      expect(getInnerTextarea(fixture).value, 'El textarea debe mostrar el valor del FormControl').toBe('inicial');
    });

    it('should update the FormControl when the user types', () => {
      typeText(getInnerTextarea(fixture), 'reactivo');
      fixture.detectChanges();

      expect(fixture.componentInstance.control.value, 'El FormControl debe actualizarse').toBe('reactivo');
    });

    it('should update the textarea on setValue and disable', () => {
      fixture.componentInstance.control.setValue('nuevo');
      fixture.detectChanges();
      expect(getInnerTextarea(fixture).value, 'El textarea debe reflejar setValue').toBe('nuevo');

      fixture.componentInstance.control.disable();
      fixture.detectChanges();
      expect(getInnerTextarea(fixture).disabled, 'El textarea debe deshabilitarse').toBe(true);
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

    it('should bind required, maxLength and errors from the form', () => {
      const ddrTextarea = getDdrTextarea(fixture);

      expect(ddrTextarea.required(), 'required debe venir del formulario').toBe(true);
      expect(ddrTextarea.maxLength(), 'maxLength debe venir del formulario').toBe(5);
      expect(ddrTextarea.usingSignalForms(), 'Debe detectarse Signal Forms').toBe(true);
      expect(ddrTextarea.errors().map(e => e.kind), 'Los errores deben venir del formulario').toEqual(['required']);
    });

    it('should update the model and show valid state', () => {
      typeText(getInnerTextarea(fixture), 'hola');
      fixture.detectChanges();

      expect(host.model().text, 'El modelo debe actualizarse').toBe('hola');
      expect(getInnerTextarea(fixture).classList, 'Debe tener la clase is-valid').toContain('is-valid');
      expect(fixture.nativeElement.querySelector('.host-valid'), 'Debe pintarse templateValid').not.toBeNull();
    });

    it('should show the maxLength error of the form', () => {
      typeText(getInnerTextarea(fixture), 'demasiado largo');
      fixture.detectChanges();

      expect(getErrorKinds(fixture), 'Debe pintarse el error maxLength').toEqual(['maxLength']);
      expect(getInnerTextarea(fixture).classList, 'Debe tener la clase is-invalid').toContain('is-invalid');
    });

    it('should render the model value set from outside and bind disabled', () => {
      host.model.set({ text: 'abc' });
      host.isDisabled.set(true);
      fixture.detectChanges();

      expect(getInnerTextarea(fixture).value, 'El textarea debe mostrar el valor del formulario').toBe('abc');
      expect(getInnerTextarea(fixture).disabled, 'El textarea debe deshabilitarse desde el formulario').toBe(true);
    });
  });
});
