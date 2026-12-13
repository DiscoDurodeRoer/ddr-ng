import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { form, FormField, required, email, disabled } from '@angular/forms/signals';
import { expect, describe, it, vi, beforeEach } from 'vitest';
import { DdrInputComponent } from 'ddr-ng/components/input';
import { DdrInputEmailComponent } from './ddr-input-email.component';

const INPUT_SELECTOR = '.ddr-input__input-container__input';

function typeText(element: HTMLInputElement, text: string): void {
  element.value = text;
  element.dispatchEvent(new Event('input'));
}

describe('DdrInputEmailComponent', () => {
  let fixture: ComponentFixture<DdrInputEmailComponent>;
  let component: DdrInputEmailComponent;

  const getInput = (): HTMLInputElement => fixture.debugElement.query(By.css(INPUT_SELECTOR)).nativeElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DdrInputEmailComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DdrInputEmailComponent);
    component = fixture.componentInstance;
  });

  describe('render', () => {
    it('should create', () => {
      fixture.detectChanges();
      expect(component).toBeTruthy();
      expect(fixture.nativeElement.querySelector('.ddr-input-email'), 'Debe pintarse el contenedor .ddr-input-email').not.toBeNull();
    });

    it('should render an email input based on ddr-input', () => {
      fixture.detectChanges();

      expect(fixture.debugElement.query(By.directive(DdrInputComponent)), 'Debe pintarse ddr-input').not.toBeNull();
      expect(getInput().type, 'El input debe ser de tipo email').toBe('email');
      expect(getInput().getAttribute('autocomplete'), 'El autocompletado por defecto debe ser email').toBe('email');
      expect(fixture.nativeElement.querySelector('.ddr-input__input-container__label'), 'Sin label no debe pintarse label').toBeNull();
    });

    it('should hide the component when hidden is true', () => {
      fixture.componentRef.setInput('hidden', true);
      fixture.detectChanges();

      expect(fixture.nativeElement.querySelector('.ddr-input-email').classList, 'Debe ocultarse con d-none').toContain('d-none');
    });
  });

  describe('inputs', () => {
    it('should pass label, placeholder, name and required to the inner input', () => {
      fixture.componentRef.setInput('label', 'Email');
      fixture.componentRef.setInput('placeholder', 'correo@dominio.com');
      fixture.componentRef.setInput('name', 'email');
      fixture.componentRef.setInput('required', true);
      fixture.componentRef.setInput('labelBold', true);
      fixture.detectChanges();

      const label: HTMLLabelElement = fixture.nativeElement.querySelector('.ddr-input__input-container__label');
      expect(label.textContent!.trim(), 'El label debe pasarse al input').toBe('Email(*)');
      expect(label.classList, 'El label debe estar en negrita').toContain('fw-bold');
      expect(label.getAttribute('for'), 'El label debe apuntar al input').toBe('email');
      expect(getInput().id, 'El name debe usarse como id').toBe('email');
      expect(getInput().getAttribute('placeholder'), 'El placeholder debe pasarse al input').toBe('correo@dominio.com');
      expect(getInput().required, 'El input debe ser obligatorio').toBe(true);
    });

    it('should apply the ariaLabel when there is no label', () => {
      fixture.componentRef.setInput('ariaLabel', 'Correo electrónico');
      fixture.detectChanges();

      expect(getInput().getAttribute('aria-label'), 'El input debe tener aria-label').toBe('Correo electrónico');
    });

    it('should allow changing the autocomplete', () => {
      fixture.componentRef.setInput('autocomplete', 'off');
      fixture.detectChanges();

      expect(getInput().getAttribute('autocomplete'), 'Debe pasarse el autocomplete').toBe('off');
    });

    it('should pass pattern, minLength and maxLength', () => {
      fixture.componentRef.setInput('pattern', [/^.+@empresa\.com$/]);
      fixture.componentRef.setInput('minLength', 6);
      fixture.componentRef.setInput('maxLength', 50);
      fixture.detectChanges();

      expect(getInput().getAttribute('pattern'), 'Debe pasarse el pattern').toBe('^.+@empresa\\.com$');
      expect(getInput().getAttribute('minlength'), 'Debe pasarse minlength').toBe('6');
      expect(getInput().getAttribute('maxlength'), 'Debe pasarse maxlength').toBe('50');
    });

    it('should apply disabled and readonly', () => {
      fixture.componentRef.setInput('disabled', true);
      fixture.componentRef.setInput('readonly', true);
      fixture.detectChanges();

      expect(getInput().disabled, 'El input debe deshabilitarse').toBe(true);
      expect(getInput().readOnly, 'El input debe ser readonly').toBe(true);
    });

    it('should apply size, inline and border', () => {
      fixture.componentRef.setInput('size', 'large');
      fixture.componentRef.setInput('inline', true);
      fixture.componentRef.setInput('border', false);
      fixture.detectChanges();

      expect(getInput().classList, 'Debe aplicarse el tamaño large').toContain('ddr-input__input-container__input--large');
      expect(getInput().classList, 'Debe aplicarse inline').toContain('ddr-input__input-container__input--inline');
      expect(getInput().classList, 'Debe quitarse el borde').toContain('ddr-input__input-container__input--without-border');
    });
  });

  describe('validation', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('validate', true);
      fixture.componentRef.setInput('required', true);
      fixture.detectChanges();
    });

    it('should mark an invalid email as invalid with aria-invalid', () => {
      vi.spyOn(component.hasErrors, 'emit');

      typeText(getInput(), 'no-es-un-email');
      fixture.detectChanges();

      const inner: DdrInputComponent = fixture.debugElement.query(By.directive(DdrInputComponent)).componentInstance;
      expect(inner.currentErrors().map((e) => e.kind), 'Debe haber un error email').toEqual(['email']);
      expect(getInput().classList, 'Debe tener la clase is-invalid').toContain('is-invalid');
      expect(getInput().getAttribute('aria-invalid'), 'Debe tener aria-invalid').toBe('true');
      expect(component.hasErrors.emit, 'Debe emitirse error').toHaveBeenCalledWith('error');
    });

    it('should mark a valid email as valid', () => {
      vi.spyOn(component.hasErrors, 'emit');

      typeText(getInput(), 'usuario@dominio.com');
      fixture.detectChanges();

      expect(getInput().classList, 'Debe tener la clase is-valid').toContain('is-valid');
      expect(getInput().hasAttribute('aria-invalid'), 'No debe tener aria-invalid').toBe(false);
      expect(component.hasErrors.emit, 'Debe emitirse valid').toHaveBeenCalledWith('valid');
    });

    it('should report required when the email is empty', () => {
      typeText(getInput(), 'a@b.com');
      fixture.detectChanges();
      typeText(getInput(), '');
      fixture.detectChanges();

      const inner: DdrInputComponent = fixture.debugElement.query(By.directive(DdrInputComponent)).componentInstance;
      expect(inner.currentErrors().map((e) => e.kind), 'Debe haber un error required').toEqual(['required']);
    });
  });

  describe('outputs', () => {
    it('should emit keyPressed, inputText, clickInput and focusLost', () => {
      fixture.detectChanges();
      vi.spyOn(component.keyPressed, 'emit');
      vi.spyOn(component.inputText, 'emit');
      vi.spyOn(component.clickInput, 'emit');
      vi.spyOn(component.focusLost, 'emit');
      const inputDebug = fixture.debugElement.query(By.css(INPUT_SELECTOR));

      typeText(getInput(), 'a@b.com');
      inputDebug.triggerEventHandler('keyup', new KeyboardEvent('keyup'));
      inputDebug.triggerEventHandler('click', new MouseEvent('click'));
      getInput().dispatchEvent(new FocusEvent('blur'));

      expect(component.inputText.emit, 'El evento inputText debe lanzarse').toHaveBeenCalledWith('a@b.com');
      expect(component.keyPressed.emit, 'El evento keyPressed debe lanzarse').toHaveBeenCalledWith('a@b.com');
      expect(component.clickInput.emit, 'El evento clickInput debe lanzarse').toHaveBeenCalled();
      expect(component.focusLost.emit, 'El evento focusLost debe lanzarse').toHaveBeenCalled();
    });
  });

  describe('model', () => {
    it('should update the value when the user types', () => {
      fixture.detectChanges();

      typeText(getInput(), 'usuario@dominio.com');
      fixture.detectChanges();

      expect(component.value(), 'El valor debe actualizarse').toBe('usuario@dominio.com');
    });

    it('should render the value set from outside', () => {
      fixture.detectChanges();
      component.value.set('externo@dominio.com');
      fixture.detectChanges();

      expect(getInput().value, 'El input debe mostrar el valor del model').toBe('externo@dominio.com');
    });
  });
});

@Component({
  imports: [DdrInputEmailComponent],
  template: `
    <ddr-input-email name="email" label="Email" [validate]="true" [required]="true" [(value)]="value">
      <ng-template #templateValid><span class="host-valid">OK</span></ng-template>
      <ng-template #templateErrors let-errors="errors">
        @for (error of errors(); track error.kind) {
          <span class="host-error">{{ error.kind }}</span>
        }
      </ng-template>
    </ddr-input-email>
  `,
})
class TemplatesHostComponent {
  readonly value = signal<string>('');
}

@Component({
  imports: [DdrInputEmailComponent, FormsModule],
  template: `<ddr-input-email name="ngmodel" [(ngModel)]="email" />`,
})
class NgModelHostComponent {
  readonly email = signal<string>('inicial@dominio.com');
}

@Component({
  imports: [DdrInputEmailComponent, ReactiveFormsModule],
  template: `<ddr-input-email name="reactive" [formControl]="control" />`,
})
class ReactiveHostComponent {
  readonly control = new FormControl<string>('inicial@dominio.com', { nonNullable: true });
}

@Component({
  imports: [DdrInputEmailComponent, FormField],
  template: `
    <ddr-input-email [validate]="true" [formField]="emailForm.email">
      <ng-template #templateErrors let-errors="errors">
        @for (error of errors(); track error.kind) {
          <span class="host-error">{{ error.kind }}</span>
        }
      </ng-template>
    </ddr-input-email>
  `,
})
class SignalFormsHostComponent {
  readonly model = signal({ email: '' });
  readonly isDisabled = signal<boolean>(false);
  readonly emailForm = form(this.model, (path) => {
    required(path.email);
    email(path.email);
    disabled(path.email, () => this.isDisabled());
  });
}

describe('DdrInputEmailComponent (host)', () => {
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
      typeText(getInnerInput(fixture), 'usuario@dominio.com');
      fixture.detectChanges();

      expect(fixture.componentInstance.value(), 'El two-way binding debe actualizar el host').toBe('usuario@dominio.com');
      expect(fixture.nativeElement.querySelector('.valid-feedback .host-valid'), 'Debe proyectarse templateValid').not.toBeNull();
    });

    it('should forward the errors template and link it with aria-describedby', () => {
      typeText(getInnerInput(fixture), 'incorrecto');
      fixture.detectChanges();
      expect(getErrorKinds(fixture), 'Debe pintarse el error email').toEqual(['email']);

      const feedback: HTMLElement = fixture.nativeElement.querySelector('.invalid-feedback');
      expect(feedback.id, 'El mensaje de error debe tener id').toBe('email-error');
      expect(feedback.getAttribute('aria-live'), 'El mensaje de error debe anunciarse').toBe('polite');
      expect(getInnerInput(fixture).getAttribute('aria-describedby'), 'El input debe enlazar el error').toBe('email-error');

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
      expect(getInnerInput(fixture).value, 'El input debe mostrar el valor de ngModel').toBe('inicial@dominio.com');
      expect(getInnerInput(fixture).type, 'El input debe ser email').toBe('email');
    });

    it('should update ngModel when the user types', async () => {
      typeText(getInnerInput(fixture), 'cambiado@dominio.com');
      fixture.detectChanges();
      await fixture.whenStable();

      expect(fixture.componentInstance.email(), 'El ngModel debe actualizarse').toBe('cambiado@dominio.com');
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
      expect(getInnerInput(fixture).value, 'El input debe mostrar el valor del FormControl').toBe('inicial@dominio.com');

      typeText(getInnerInput(fixture), 'reactivo@dominio.com');
      fixture.detectChanges();
      expect(fixture.componentInstance.control.value, 'El FormControl debe actualizarse').toBe('reactivo@dominio.com');

      fixture.componentInstance.control.setValue('nuevo@dominio.com');
      fixture.detectChanges();
      expect(getInnerInput(fixture).value, 'El input debe reflejar setValue').toBe('nuevo@dominio.com');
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

    it('should update the form model and show the email error of the form', () => {
      typeText(getInnerInput(fixture), 'abc');
      fixture.detectChanges();

      expect(host.model().email, 'El modelo del formulario debe actualizarse').toBe('abc');
      expect(getErrorKinds(fixture), 'Debe pintarse el error email').toEqual(['email']);

      typeText(getInnerInput(fixture), 'usuario@dominio.com');
      fixture.detectChanges();
      expect(host.emailForm.email().valid(), 'El campo debe ser válido').toBe(true);
      expect(getInnerInput(fixture).classList, 'Debe tener la clase is-valid').toContain('is-valid');
    });

    it('should render the model value and disabled state from the form', () => {
      host.model.set({ email: 'externo@dominio.com' });
      host.isDisabled.set(true);
      fixture.detectChanges();

      expect(getInnerInput(fixture).value, 'El input debe mostrar el valor del formulario').toBe('externo@dominio.com');
      expect(getInnerInput(fixture).disabled, 'El input debe deshabilitarse desde el formulario').toBe(true);
    });
  });
});
