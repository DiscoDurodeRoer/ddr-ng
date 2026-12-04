import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { form, FormField, required, minLength as minLengthRule, disabled } from '@angular/forms/signals';
import { expect, describe, it, vi, beforeEach } from 'vitest';
import { DdrInputGroupComponent } from 'ddr-ng/components/input-group';
import { DdrInputPasswordComponent } from './ddr-input-password.component';

const INPUT_SELECTOR = '.ddr-input__input-container__input';
const BUTTON_SELECTOR = '.ddr-input-group__button button';

function typeText(element: HTMLInputElement, text: string): void {
  element.value = text;
  element.dispatchEvent(new Event('input'));
}

describe('DdrInputPasswordComponent', () => {
  let fixture: ComponentFixture<DdrInputPasswordComponent>;
  let component: DdrInputPasswordComponent;

  const getInput = (): HTMLInputElement => fixture.debugElement.query(By.css(INPUT_SELECTOR)).nativeElement;
  const getButton = (): HTMLButtonElement => fixture.debugElement.query(By.css(BUTTON_SELECTOR)).nativeElement;
  const getIcon = (): HTMLElement => fixture.nativeElement.querySelector('.ddr-input-group__button .btn-ddr--icon');

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DdrInputPasswordComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DdrInputPasswordComponent);
    component = fixture.componentInstance;
  });

  describe('render', () => {
    it('should create', () => {
      fixture.detectChanges();
      expect(component).toBeTruthy();
    });

    it('should render a password input with the hidden icon by default', () => {
      fixture.detectChanges();

      expect(fixture.debugElement.query(By.directive(DdrInputGroupComponent)), 'Debe pintarse ddr-input-group').not.toBeNull();
      expect(getInput().type, 'El input debe ser de tipo password').toBe('password');
      expect(component.show(), 'La contraseña debe estar oculta por defecto').toBe(false);
      expect(component.iconPassword(), 'El icono debe ser eye-slash').toBe('bi bi-eye-slash');
      expect(getIcon().classList, 'Debe pintarse el icono eye-slash').toContain('bi-eye-slash');
      expect(fixture.nativeElement.querySelector('.ddr-input__input-container__label'), 'Sin label no debe pintarse label').toBeNull();
    });
  });

  describe('inputs', () => {
    it('should show the password when showPassword is true', () => {
      fixture.componentRef.setInput('showPassword', true);
      fixture.detectChanges();

      expect(getInput().type, 'El input debe ser de tipo text').toBe('text');
      expect(component.iconPassword(), 'El icono debe ser eye').toBe('bi bi-eye');
    });

    it('should pass label, placeholder, name and required to the inner input', () => {
      fixture.componentRef.setInput('label', 'Contraseña');
      fixture.componentRef.setInput('placeholder', '********');
      fixture.componentRef.setInput('name', 'password');
      fixture.componentRef.setInput('required', true);
      fixture.componentRef.setInput('labelBold', true);
      fixture.detectChanges();

      const label: HTMLElement = fixture.nativeElement.querySelector('.ddr-input__input-container__label');
      expect(label.textContent!.trim(), 'El label debe pasarse al input').toBe('Contraseña(*)');
      expect(label.classList, 'El label debe estar en negrita').toContain('fw-bold');
      expect(getInput().getAttribute('placeholder'), 'El placeholder debe pasarse al input').toBe('********');
      expect(getInput().id, 'El name debe pasarse al input').toBe('password');
    });

    it('should apply the ariaLabel when there is no label', () => {
      fixture.componentRef.setInput('ariaLabel', 'Contraseña');
      fixture.detectChanges();

      expect(getInput().getAttribute('aria-label'), 'El input debe tener aria-label').toBe('Contraseña');
    });

    it('should pass pattern, minLength and maxLength', () => {
      fixture.componentRef.setInput('pattern', [/^\w+$/]);
      fixture.componentRef.setInput('minLength', 8);
      fixture.componentRef.setInput('maxLength', 20);
      fixture.detectChanges();

      expect(getInput().getAttribute('pattern'), 'Debe pasarse el pattern').toBe('^\\w+$');
      expect(getInput().getAttribute('minlength'), 'Debe pasarse minlength').toBe('8');
      expect(getInput().getAttribute('maxlength'), 'Debe pasarse maxlength').toBe('20');
    });

    it('should disable input and toggle button', () => {
      fixture.componentRef.setInput('disabled', true);
      fixture.detectChanges();

      expect(getInput().disabled, 'El input debe deshabilitarse').toBe(true);
      expect(getButton().disabled, 'El botón debe deshabilitarse').toBe(true);
    });

    it('should not toggle the password when disabled', () => {
      fixture.componentRef.setInput('disabled', true);
      fixture.detectChanges();

      fixture.debugElement.query(By.css('.ddr-input-group__button')).triggerEventHandler('action', new MouseEvent('click'));
      fixture.detectChanges();

      expect(component.show(), 'La contraseña no debe mostrarse').toBe(false);
      expect(getInput().type, 'El input debe seguir siendo password').toBe('password');
    });

    it('should set the input as readonly', () => {
      fixture.componentRef.setInput('readonly', true);
      fixture.detectChanges();

      expect(getInput().readOnly, 'El input debe ser readonly').toBe(true);
    });

    it('should apply inline', () => {
      fixture.componentRef.setInput('inline', true);
      fixture.detectChanges();

      expect(fixture.nativeElement.querySelector('.ddr-input-group').classList, 'El grupo debe ser inline').toContain('d-inline-flex');
    });
  });

  describe('toggle password', () => {
    it('should toggle the input type and the icon when the button is clicked', () => {
      fixture.detectChanges();

      getButton().click();
      fixture.detectChanges();
      expect(component.show(), 'La contraseña debe mostrarse').toBe(true);
      expect(getInput().type, 'El input debe ser de tipo text').toBe('text');
      expect(getIcon().classList, 'Debe pintarse el icono eye').toContain('bi-eye');

      getButton().click();
      fixture.detectChanges();
      expect(component.show(), 'La contraseña debe ocultarse').toBe(false);
      expect(getInput().type, 'El input debe volver a password').toBe('password');
      expect(getIcon().classList, 'Debe pintarse el icono eye-slash').toContain('bi-eye-slash');
    });

    it('should keep the value when toggling', () => {
      fixture.detectChanges();
      typeText(getInput(), 'secreto');
      fixture.detectChanges();

      getButton().click();
      fixture.detectChanges();

      expect(getInput().value, 'El valor debe mantenerse').toBe('secreto');
      expect(component.value(), 'El model debe mantenerse').toBe('secreto');
    });
  });

  describe('outputs', () => {
    it('should emit keyPressed and clickInput', () => {
      fixture.detectChanges();
      vi.spyOn(component.keyPressed, 'emit');
      vi.spyOn(component.clickInput, 'emit');
      const inputDebug = fixture.debugElement.query(By.css(INPUT_SELECTOR));

      typeText(getInput(), 'abc');
      inputDebug.triggerEventHandler('keyup', new KeyboardEvent('keyup'));
      inputDebug.triggerEventHandler('click', new MouseEvent('click'));

      expect(component.keyPressed.emit, 'El evento keyPressed debe lanzarse').toHaveBeenCalledWith('abc');
      expect(component.clickInput.emit, 'El evento clickInput debe lanzarse').toHaveBeenCalled();
    });

    it('should emit hasErrors valid and error when validating', () => {
      fixture.componentRef.setInput('validate', true);
      fixture.componentRef.setInput('required', true);
      fixture.detectChanges();
      vi.spyOn(component.hasErrors, 'emit');

      typeText(getInput(), 'secreto');
      fixture.detectChanges();
      expect(component.hasErrors.emit, 'Debe emitirse valid').toHaveBeenCalledWith('valid');

      typeText(getInput(), '');
      fixture.detectChanges();
      expect(component.hasErrors.emit, 'Debe emitirse error').toHaveBeenCalledWith('error');
      expect(getInput().classList, 'Debe tener la clase is-invalid').toContain('is-invalid');
    });
  });

  describe('model', () => {
    it('should update the value when the user types', () => {
      fixture.detectChanges();

      typeText(getInput(), 'secreto');
      fixture.detectChanges();

      expect(component.value(), 'El valor debe actualizarse').toBe('secreto');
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
  imports: [DdrInputPasswordComponent],
  template: `
    <ddr-input-password [validate]="true" [required]="true" [(value)]="value" [pattern]="pattern">
      <ng-template #templateValid><span class="host-valid">OK</span></ng-template>
      <ng-template #templateErrors let-errors="errors">
        @for (error of errors(); track error.kind) {
          <span class="host-error">{{ error.kind }}</span>
        }
      </ng-template>
    </ddr-input-password>
  `,
})
class TemplatesHostComponent {
  readonly value = signal<string>('');
  readonly pattern = [/^\d+$/];
}

@Component({
  imports: [DdrInputPasswordComponent, FormsModule],
  template: `<ddr-input-password name="ngmodel" [(ngModel)]="password" />`,
})
class NgModelHostComponent {
  readonly password = signal<string>('inicial');
}

@Component({
  imports: [DdrInputPasswordComponent, ReactiveFormsModule],
  template: `<ddr-input-password name="reactive" [formControl]="control" />`,
})
class ReactiveHostComponent {
  readonly control = new FormControl<string>('inicial', { nonNullable: true });
}

@Component({
  imports: [DdrInputPasswordComponent, FormField],
  template: `
    <ddr-input-password [validate]="true" [formField]="passwordForm.password">
      <ng-template #templateErrors let-errors="errors">
        @for (error of errors(); track error.kind) {
          <span class="host-error">{{ error.kind }}</span>
        }
      </ng-template>
    </ddr-input-password>
  `,
})
class SignalFormsHostComponent {
  readonly model = signal({ password: '' });
  readonly isDisabled = signal<boolean>(false);
  readonly passwordForm = form(this.model, (path) => {
    required(path.password);
    minLengthRule(path.password, 6);
    disabled(path.password, () => this.isDisabled());
  });
}

describe('DdrInputPasswordComponent (host)', () => {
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

    it('should forward the valid template', () => {
      typeText(getInnerInput(fixture), '1234');
      fixture.detectChanges();

      expect(fixture.componentInstance.value(), 'El two-way binding debe actualizar el host').toBe('1234');
      expect(fixture.nativeElement.querySelector('.valid-feedback .host-valid'), 'Debe proyectarse templateValid').not.toBeNull();
    });

    it('should forward the errors template with the errors context', () => {
      typeText(getInnerInput(fixture), 'abc');
      fixture.detectChanges();
      expect(getErrorKinds(fixture), 'Debe pintarse el error pattern').toEqual(['pattern']);

      typeText(getInnerInput(fixture), '');
      fixture.detectChanges();
      expect(getErrorKinds(fixture), 'Debe pintarse el error required').toEqual(['required']);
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
      expect(getInnerInput(fixture).type, 'El input debe ser password').toBe('password');
    });

    it('should update ngModel when the user types', async () => {
      typeText(getInnerInput(fixture), 'cambiado');
      fixture.detectChanges();
      await fixture.whenStable();

      expect(fixture.componentInstance.password(), 'El ngModel debe actualizarse').toBe('cambiado');
    });

    it('should update the input when the model changes', async () => {
      fixture.componentInstance.password.set('desde fuera');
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

    it('should disable the input when the control is disabled', () => {
      fixture.componentInstance.control.disable();
      fixture.detectChanges();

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

    it('should bind minLength from the form', () => {
      const password: DdrInputPasswordComponent = fixture.debugElement.query(By.directive(DdrInputPasswordComponent)).componentInstance;

      expect(password.minLength(), 'minLength debe venir del formulario').toBe(6);
      expect(password.required(), 'required debe venir del formulario').toBe(true);
      expect(getInnerInput(fixture).getAttribute('minlength'), 'El input debe tener minlength').toBe('6');
    });

    it('should update the form model and show the form errors', () => {
      typeText(getInnerInput(fixture), 'abc');
      fixture.detectChanges();

      expect(host.model().password, 'El modelo del formulario debe actualizarse').toBe('abc');
      expect(getErrorKinds(fixture), 'Debe pintarse el error minLength').toEqual(['minLength']);

      typeText(getInnerInput(fixture), 'abcdef');
      fixture.detectChanges();
      expect(host.passwordForm.password().valid(), 'El campo debe ser válido').toBe(true);
      expect(getInnerInput(fixture).classList, 'Debe tener la clase is-valid').toContain('is-valid');
    });

    it('should render the model value and disabled state from the form', () => {
      host.model.set({ password: 'externo' });
      host.isDisabled.set(true);
      fixture.detectChanges();

      expect(getInnerInput(fixture).value, 'El input debe mostrar el valor del formulario').toBe('externo');
      expect(getInnerInput(fixture).disabled, 'El input debe deshabilitarse desde el formulario').toBe(true);
    });
  });
});
