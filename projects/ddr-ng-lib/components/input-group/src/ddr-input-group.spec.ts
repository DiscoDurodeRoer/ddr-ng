import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { form, FormField, required, disabled } from '@angular/forms/signals';
import { expect, describe, it, vi, beforeEach } from 'vitest';
import { DdrInputComponent } from 'ddr-ng/components/input';
import { DdrButtonComponent } from 'ddr-ng/components/button';
import { DdrInputGroupComponent } from './ddr-input-group.component';

const INPUT_SELECTOR = '.ddr-input__input-container__input';
const BUTTON_SELECTOR = '.ddr-input-group__button button';

function typeText(element: HTMLInputElement, text: string): void {
  element.value = text;
  element.dispatchEvent(new Event('input'));
}

describe('DdrInputGroupComponent', () => {
  let fixture: ComponentFixture<DdrInputGroupComponent>;
  let component: DdrInputGroupComponent;

  const getInput = (): HTMLInputElement => fixture.debugElement.query(By.css(INPUT_SELECTOR)).nativeElement;
  const getButton = (): HTMLButtonElement => fixture.debugElement.query(By.css(BUTTON_SELECTOR)).nativeElement;
  const getButtonHost = (): HTMLElement => fixture.nativeElement.querySelector('.ddr-input-group__button');
  const getInnerInputComponent = (): DdrInputComponent =>
    fixture.debugElement.query(By.directive(DdrInputComponent)).componentInstance;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DdrInputGroupComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DdrInputGroupComponent);
    component = fixture.componentInstance;
  });

  describe('render', () => {
    it('should create', () => {
      fixture.detectChanges();
      expect(component).toBeTruthy();
    });

    it('should render an input and a button', () => {
      fixture.detectChanges();

      expect(fixture.nativeElement.querySelector('.ddr-input-group'), 'Debe pintarse el contenedor').not.toBeNull();
      expect(fixture.debugElement.query(By.directive(DdrInputComponent)), 'Debe pintarse ddr-input').not.toBeNull();
      expect(fixture.debugElement.query(By.directive(DdrButtonComponent)), 'Debe pintarse ddr-button').not.toBeNull();
      expect(getButton().type, 'El botón debe ser de tipo button').toBe('button');
      expect(getButton().disabled, 'El botón no debe estar deshabilitado por defecto').toBe(false);
      expect(getInput().value, 'El valor por defecto debe ser vacío').toBe('');
      expect(component.input(), 'Debe exponerse el ddr-input interno').toBeDefined();
    });
  });

  describe('inputs', () => {
    it('should render the button icon', () => {
      fixture.componentRef.setInput('icon', 'bi bi-search');
      fixture.detectChanges();

      const icon = fixture.nativeElement.querySelector('.ddr-input-group__button .btn-ddr--icon');
      expect(icon, 'Debe pintarse el icono').not.toBeNull();
      expect(icon.classList, 'El icono debe tener las clases indicadas').toContain('bi-search');
    });

    it('should pass label, placeholder, name and required to the inner input', () => {
      fixture.componentRef.setInput('label', 'Buscar');
      fixture.componentRef.setInput('placeholder', 'Texto');
      fixture.componentRef.setInput('name', 'buscar');
      fixture.componentRef.setInput('required', true);
      fixture.detectChanges();

      const label = fixture.nativeElement.querySelector('.ddr-input__input-container__label');
      expect(label.textContent.trim(), 'El label debe pasarse al input').toBe('Buscar(*)');
      expect(getInput().getAttribute('placeholder'), 'El placeholder debe pasarse al input').toBe('Texto');
      expect(getInput().id, 'El name debe pasarse al input').toBe('buscar');
    });

    it('should apply inline class', () => {
      fixture.componentRef.setInput('inline', true);
      fixture.detectChanges();

      expect(fixture.nativeElement.querySelector('.ddr-input-group').classList, 'El grupo debe ser inline').toContain('d-inline-flex');
    });

    it('should apply the size to input and button', () => {
      fixture.componentRef.setInput('size', 'small');
      fixture.detectChanges();

      expect(getInput().classList, 'El input debe ser small').toContain('ddr-input__input-container__input--small');
      expect(getButton().classList, 'El botón debe ser small').toContain('btn-ddr--small');
    });

    it('should disable input and button when disabled', () => {
      fixture.componentRef.setInput('disabled', true);
      fixture.detectChanges();

      expect(getInput().disabled, 'El input debe deshabilitarse').toBe(true);
      expect(getButton().disabled, 'El botón debe deshabilitarse').toBe(true);
    });

    it('should disable only the button with disabledButton', () => {
      fixture.componentRef.setInput('disabledButton', true);
      fixture.detectChanges();

      expect(getInput().disabled, 'El input no debe deshabilitarse').toBe(false);
      expect(getButton().disabled, 'El botón debe deshabilitarse').toBe(true);
    });

    it('should set the input as readonly', () => {
      fixture.componentRef.setInput('readonly', true);
      fixture.detectChanges();

      expect(getInput().readOnly, 'El input debe ser readonly').toBe(true);
    });

    it('should apply transparent to input and button', () => {
      fixture.componentRef.setInput('transparent', true);
      fixture.detectChanges();

      expect(getInput().classList, 'El input debe ser transparente').toContain('ddr-input__input-container__input--transparent');
      expect(getButton().classList, 'El botón debe ser transparente').toContain('btn-ddr--transparent');
    });

    it('should pass the ariaLabel to input and button when there is no label', () => {
      fixture.componentRef.setInput('ariaLabel', 'Buscar');
      fixture.detectChanges();

      expect(getInput().getAttribute('aria-label'), 'El input debe tener aria-label').toBe('Buscar');
      expect(getButton().getAttribute('aria-label'), 'El botón debe tener aria-label').toBe('Buscar');
    });

    it('should pass pattern, minLength, maxLength and autocomplete to the inner input', () => {
      fixture.componentRef.setInput('pattern', [/^\d+$/]);
      fixture.componentRef.setInput('minLength', 2);
      fixture.componentRef.setInput('maxLength', 8);
      fixture.componentRef.setInput('autocomplete', 'email');
      fixture.detectChanges();

      expect(getInput().getAttribute('pattern'), 'Debe pasarse el pattern').toBe('^\\d+$');
      expect(getInput().getAttribute('minlength'), 'Debe pasarse minlength').toBe('2');
      expect(getInput().getAttribute('maxlength'), 'Debe pasarse maxlength').toBe('8');
      expect(getInput().getAttribute('autocomplete'), 'Debe pasarse autocomplete').toBe('email');
    });

    it('should pass dirty to the inner input', () => {
      fixture.componentRef.setInput('dirty', true);
      fixture.detectChanges();

      expect(component.dirtyInput(), 'dirtyInput debe seguir al input dirty').toBe(true);
      expect(getInnerInputComponent().dirtyInput(), 'El input interno debe recibir dirty').toBe(true);
    });
  });

  describe('outputs', () => {
    it('should emit action when the button is clicked', () => {
      fixture.detectChanges();
      vi.spyOn(component.action, 'emit');

      getButton().click();

      expect(component.action.emit, 'El evento action debe lanzarse').toHaveBeenCalledTimes(1);
    });

    it('should not emit action when disabled', () => {
      fixture.componentRef.setInput('disabled', true);
      fixture.detectChanges();
      vi.spyOn(component.action, 'emit');

      fixture.debugElement.query(By.directive(DdrButtonComponent)).triggerEventHandler('action', new MouseEvent('click'));

      expect(component.action.emit, 'El evento action no debe lanzarse').not.toHaveBeenCalled();
    });

    it('should emit clickInput, keyPressed and focusLost from the inner input', () => {
      fixture.detectChanges();
      vi.spyOn(component.clickInput, 'emit');
      vi.spyOn(component.keyPressed, 'emit');
      vi.spyOn(component.focusLost, 'emit');
      const inputDebug = fixture.debugElement.query(By.css(INPUT_SELECTOR));

      typeText(getInput(), 'abc');
      inputDebug.triggerEventHandler('keyup', new KeyboardEvent('keyup'));
      inputDebug.triggerEventHandler('click', new MouseEvent('click'));
      inputDebug.triggerEventHandler('blur');

      expect(component.keyPressed.emit, 'El evento keyPressed debe lanzarse').toHaveBeenCalledWith('abc');
      expect(component.clickInput.emit, 'El evento clickInput debe lanzarse').toHaveBeenCalled();
      expect(component.focusLost.emit, 'El evento focusLost debe lanzarse').toHaveBeenCalled();
    });

    it('should emit hasErrors and mark the button as valid', () => {
      fixture.componentRef.setInput('validate', true);
      fixture.componentRef.setInput('required', true);
      fixture.detectChanges();
      vi.spyOn(component.hasErrors, 'emit');

      typeText(getInput(), 'hola');
      fixture.detectChanges();

      expect(component.hasErrors.emit, 'Debe emitirse valid').toHaveBeenCalledWith('valid');
      expect(component.errorsInput(), 'errorsInput debe ser valid').toBe('valid');
      expect(getButtonHost().classList, 'El botón debe marcarse como válido').toContain('ddr-input-group__button--is-valid');
    });

    it('should emit hasErrors error and mark the button as invalid', () => {
      fixture.componentRef.setInput('validate', true);
      fixture.componentRef.setInput('required', true);
      fixture.detectChanges();
      vi.spyOn(component.hasErrors, 'emit');

      typeText(getInput(), 'hola');
      fixture.detectChanges();
      typeText(getInput(), '');
      fixture.detectChanges();

      expect(component.hasErrors.emit, 'Debe emitirse error').toHaveBeenCalledWith('error');
      expect(getButtonHost().classList, 'El botón debe marcarse como inválido').toContain('ddr-input-group__button--is-invalid');
      expect(getButtonHost().classList).not.toContain('ddr-input-group__button--is-valid');
    });

    it('should not mark the button without validate', () => {
      fixture.detectChanges();

      typeText(getInput(), 'hola');
      fixture.detectChanges();

      expect(component.errorsInput(), 'errorsInput debe ser neutral').toBeNull();
      expect(getButtonHost().classList).not.toContain('ddr-input-group__button--is-valid');
      expect(getButtonHost().classList).not.toContain('ddr-input-group__button--is-invalid');
    });
  });

  describe('model', () => {
    it('should update the value when the user types', () => {
      fixture.detectChanges();

      typeText(getInput(), 'texto');
      fixture.detectChanges();

      expect(component.value(), 'El valor del grupo debe actualizarse').toBe('texto');
    });

    it('should render the value set from outside', () => {
      fixture.detectChanges();
      component.value.set('externo');
      fixture.detectChanges();

      expect(getInput().value, 'El input debe mostrar el valor del model').toBe('externo');
    });
  });
});

@Component({
  imports: [DdrInputGroupComponent],
  template: `
    <ddr-input-group icon="bi bi-search" [validate]="true" [required]="true" [(value)]="value" (action)="actions = actions + 1">
      <ng-template #templateValid><span class="host-valid">OK</span></ng-template>
      <ng-template #templateErrors let-errors="errors">
        @for (error of errors(); track error.kind) {
          <span class="host-error">{{ error.kind }}</span>
        }
      </ng-template>
    </ddr-input-group>
  `,
})
class TemplatesHostComponent {
  readonly value = signal<string>('');
  actions = 0;
}

@Component({
  imports: [DdrInputGroupComponent, FormsModule],
  template: `<ddr-input-group name="ngmodel" icon="bi bi-search" [(ngModel)]="text" />`,
})
class NgModelHostComponent {
  readonly text = signal<string>('inicial');
}

@Component({
  imports: [DdrInputGroupComponent, ReactiveFormsModule],
  template: `<ddr-input-group name="reactive" icon="bi bi-search" [formControl]="control" />`,
})
class ReactiveHostComponent {
  readonly control = new FormControl<string>('inicial', { nonNullable: true });
}

@Component({
  imports: [DdrInputGroupComponent, FormField],
  template: `
    <ddr-input-group icon="bi bi-search" [validate]="true" [formField]="groupForm.text">
      <ng-template #templateErrors let-errors="errors">
        @for (error of errors(); track error.kind) {
          <span class="host-error">{{ error.kind }}</span>
        }
      </ng-template>
    </ddr-input-group>
  `,
})
class SignalFormsHostComponent {
  readonly model = signal({ text: '' });
  readonly isDisabled = signal<boolean>(false);
  readonly groupForm = form(this.model, (path) => {
    required(path.text);
    disabled(path.text, () => this.isDisabled());
  });
}

describe('DdrInputGroupComponent (host)', () => {
  const getInnerInput = <T>(fixture: ComponentFixture<T>): HTMLInputElement =>
    fixture.debugElement.query(By.css(INPUT_SELECTOR)).nativeElement;
  const getErrorKinds = <T>(fixture: ComponentFixture<T>): string[] =>
    Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll('.host-error')).map((e) => e.textContent!.trim());

  describe('templates', () => {
    let fixture: ComponentFixture<TemplatesHostComponent>;

    beforeEach(async () => {
      await TestBed.configureTestingModule({ imports: [TemplatesHostComponent] }).compileComponents();
      fixture = TestBed.createComponent(TemplatesHostComponent);
      fixture.detectChanges();
    });

    it('should forward the valid template to the inner input', () => {
      typeText(getInnerInput(fixture), 'hola');
      fixture.detectChanges();

      expect(fixture.componentInstance.value(), 'El two-way binding debe actualizar el host').toBe('hola');
      expect(fixture.nativeElement.querySelector('.valid-feedback .host-valid'), 'Debe proyectarse templateValid').not.toBeNull();
    });

    it('should forward the errors template with the errors context', () => {
      typeText(getInnerInput(fixture), 'hola');
      fixture.detectChanges();
      typeText(getInnerInput(fixture), '');
      fixture.detectChanges();

      expect(getErrorKinds(fixture), 'Debe pintarse el error required').toEqual(['required']);
    });

    it('should notify the host when the button is clicked', () => {
      fixture.debugElement.query(By.css(BUTTON_SELECTOR)).nativeElement.click();

      expect(fixture.componentInstance.actions, 'El host debe recibir action').toBe(1);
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

    it('should write and read the FormControl value', () => {
      expect(getInnerInput(fixture).value, 'El input debe mostrar el valor del FormControl').toBe('inicial');

      typeText(getInnerInput(fixture), 'reactivo');
      fixture.detectChanges();
      expect(fixture.componentInstance.control.value, 'El FormControl debe actualizarse').toBe('reactivo');

      fixture.componentInstance.control.setValue('nuevo');
      fixture.detectChanges();
      expect(getInnerInput(fixture).value, 'El input debe reflejar setValue').toBe('nuevo');
    });

    it('should disable input and button when the control is disabled', () => {
      fixture.componentInstance.control.disable();
      fixture.detectChanges();

      expect(getInnerInput(fixture).disabled, 'El input debe deshabilitarse').toBe(true);
      expect(fixture.debugElement.query(By.css(BUTTON_SELECTOR)).nativeElement.disabled, 'El botón debe deshabilitarse').toBe(true);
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

    it('should update the form model when the user types', () => {
      typeText(getInnerInput(fixture), 'hola');
      fixture.detectChanges();

      expect(host.model().text, 'El modelo del formulario debe actualizarse').toBe('hola');
      expect(host.groupForm.text().valid(), 'El campo debe ser válido').toBe(true);
    });

    it('should show the errors of the form after interaction', () => {
      typeText(getInnerInput(fixture), 'hola');
      fixture.detectChanges();
      typeText(getInnerInput(fixture), '');
      fixture.detectChanges();

      expect(getErrorKinds(fixture), 'Debe pintarse el error required del formulario').toEqual(['required']);
      expect(getInnerInput(fixture).classList, 'Debe tener la clase is-invalid').toContain('is-invalid');
    });

    it('should render the model value and disabled state from the form', () => {
      host.model.set({ text: 'externo' });
      host.isDisabled.set(true);
      fixture.detectChanges();

      expect(getInnerInput(fixture).value, 'El input debe mostrar el valor del formulario').toBe('externo');
      expect(getInnerInput(fixture).disabled, 'El input debe deshabilitarse desde el formulario').toBe(true);
    });
  });
});
