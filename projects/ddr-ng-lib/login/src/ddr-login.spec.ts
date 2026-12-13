import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { expect, describe, it, beforeEach } from 'vitest';
import { DdrLoginComponent } from './ddr-login.component';
import { DdrAuth } from './bean/ddr-auth.model';
import { DdrRegister } from './bean/ddr-register.model';

@Component({
  imports: [DdrLoginComponent],
  template: `
    <ddr-login
      [showForgotPassword]="showForgotPassword()"
      [showCreateUser]="showCreateUser()"
      [showRememberMe]="showRememberMe()"
      [showRegisterForm]="showRegisterForm()"
      [showRecoverForm]="showRecoverForm()"
      [showLabelUser]="showLabelUser()"
      [showLabelPassword]="showLabelPassword()"
      [usernameEmail]="usernameEmail()"
      [userRequired]="userRequired()"
      [passwordRequired]="passwordRequired()"
      [labelSubmit]="labelSubmit()"
      [labelUsername]="labelUsername()"
      [labelForgotenPassword]="labelForgotenPassword()"
      [labelCreateUser]="labelCreateUser()"
      (doLogin)="logins.push($event)"
      (forgotenPassword)="forgot = forgot + 1"
      (registerUser)="register = register + 1"
      (createAccount)="accounts.push($event)"
      (recoverAccount)="recovers.push($event)">
      <div register-fields><input class="extra-field" /></div>
    </ddr-login>
  `
})
class LoginHostComponent {
  readonly showForgotPassword = signal<boolean>(false);
  readonly showCreateUser = signal<boolean>(false);
  readonly showRememberMe = signal<boolean>(false);
  readonly showRegisterForm = signal<boolean>(true);
  readonly showRecoverForm = signal<boolean>(true);
  readonly showLabelUser = signal<boolean>(true);
  readonly showLabelPassword = signal<boolean>(true);
  // false para que el resto de tests puedan usar cualquier usuario; el modo email se prueba en su describe
  readonly usernameEmail = signal<boolean>(false);
  readonly userRequired = signal<boolean>(true);
  readonly passwordRequired = signal<boolean>(true);
  readonly labelSubmit = signal<string | undefined>(undefined);
  readonly labelUsername = signal<string | undefined>(undefined);
  readonly labelForgotenPassword = signal<string | undefined>(undefined);
  readonly labelCreateUser = signal<string | undefined>(undefined);
  logins: DdrAuth[] = [];
  forgot = 0;
  register = 0;
  accounts: DdrRegister[] = [];
  recovers: string[] = [];
}

describe('DdrLoginComponent', () => {
  let fixture: ComponentFixture<LoginHostComponent>;
  let host: LoginHostComponent;

  const query = <T extends HTMLElement>(selector: string) => fixture.nativeElement.querySelector(selector) as T;
  const userInput = () => query<HTMLInputElement>('.ddr-login__user-input input');
  const passwordInput = () => query<HTMLInputElement>('.ddr-login__input-password input');
  const links = () => Array.from(fixture.nativeElement.querySelectorAll('form .ddr-login__link')) as HTMLButtonElement[];
  const type = (input: HTMLInputElement, text: string) => {
    input.value = text;
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
  };
  const submit = async () => {
    query<HTMLFormElement>('form').dispatchEvent(new Event('submit', { cancelable: true }));
    await fixture.whenStable();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginHostComponent],
      providers: [provideHttpClient(withXhr())],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should render the user and password fields and a submit button', () => {
    expect(userInput(), 'Debe existir el input de usuario').not.toBeNull();
    expect(passwordInput(), 'Debe existir el input de contraseña').not.toBeNull();
    expect(passwordInput().type, 'La contraseña debe ocultarse').toBe('password');
    expect(query<HTMLButtonElement>('.ddr-login__submit-button button').type, 'El botón debe ser submit').toBe('submit');
  });

  it('should emit doLogin with the credentials', async () => {
    type(userInput(), 'fernando');
    type(passwordInput(), '1234');

    await submit();

    expect(host.logins, 'Debe emitirse el usuario y la contraseña').toEqual([{ username: 'fernando', password: '1234' }]);
  });

  it('should not emit doLogin when required fields are empty', async () => {
    type(userInput(), 'fernando');

    await submit();

    expect(host.logins.length, 'No debe emitirse sin contraseña').toBe(0);
  });

  it('should allow empty fields when they are not required', async () => {
    host.userRequired.set(false);
    host.passwordRequired.set(false);
    fixture.detectChanges();

    await submit();

    expect(host.logins, 'Debe emitirse aunque estén vacíos').toEqual([{ username: '', password: '' }]);
  });

  it('should hide the labels with showLabelUser and showLabelPassword', () => {
    const labels = () => fixture.nativeElement.querySelectorAll('form label').length;
    const initial = labels();
    expect(initial, 'Deben mostrarse los labels por defecto').toBeGreaterThanOrEqual(2);

    host.showLabelUser.set(false);
    host.showLabelPassword.set(false);
    fixture.detectChanges();

    expect(labels(), 'Deben ocultarse los labels').toBeLessThan(initial);
  });

  it('should show the forgot password and create user links and emit their events', () => {
    expect(links().length, 'Por defecto no hay enlaces').toBe(0);

    host.showForgotPassword.set(true);
    host.showCreateUser.set(true);
    fixture.detectChanges();

    expect(links().length, 'Deben mostrarse los dos enlaces').toBe(2);
    links()[0].click();
    fixture.detectChanges();
    expect(host.forgot, 'Debe emitirse forgotenPassword').toBe(1);
    expect(query('ddr-login-recover'), 'Debe mostrarse recuperar cuenta').not.toBeNull();

    query<HTMLAnchorElement>('.ddr-login-recover__back').click();
    fixture.detectChanges();
    expect(query('ddr-login-recover'), 'Debe volverse al login').toBeNull();

    links()[1].click();
    fixture.detectChanges();
    expect(host.register, 'Debe emitirse registerUser').toBe(1);
    expect(query('ddr-login-register'), 'Debe mostrarse crear cuenta').not.toBeNull();
  });

  describe('accessibility', () => {
    it('should render the links as keyboard accessible buttons that do not submit the form', () => {
      host.showForgotPassword.set(true);
      host.showCreateUser.set(true);
      fixture.detectChanges();

      for (const link of links()) {
        expect(link.tagName, 'Debe ser un botón para poder usarse con el teclado').toBe('BUTTON');
        expect(link.type, 'No debe enviar el formulario').toBe('button');
      }

      links()[0].click();
      fixture.detectChanges();
      const back = query<HTMLButtonElement>('.ddr-login-recover__back');
      expect(back.tagName, 'Volver debe ser un botón').toBe('BUTTON');
      expect(back.type, 'Volver no debe enviar el formulario').toBe('button');
    });

    it('should keep an accessible name on the fields when the labels are hidden', () => {
      host.showLabelUser.set(false);
      host.showLabelPassword.set(false);
      host.labelUsername.set('Usuario');
      fixture.detectChanges();

      expect(userInput().getAttribute('aria-label'), 'El usuario debe tener aria-label').toBe('Usuario');
      expect(passwordInput().getAttribute('aria-label'), 'La contraseña debe tener aria-label').toBeTruthy();
    });

    it('should associate the visible label with its field instead of using aria-label', () => {
      const label = query<HTMLLabelElement>('.ddr-login__user-input label');
      expect(label.htmlFor, 'El label debe apuntar al input').toBe(userInput().id);
      expect(userInput().getAttribute('aria-label'), 'Con label visible no debe duplicarse el nombre').toBeNull();
    });
  });

  it('should show the remember me checkbox and send its value in doLogin', async () => {
    expect(query('.ddr-login__remember-me'), 'No debe verse por defecto').toBeNull();

    host.showRememberMe.set(true);
    fixture.detectChanges();
    const checkbox = query<HTMLElement>('.ddr-login__remember-me .ddr-checkbox__container--input');
    expect(checkbox, 'Debe verse el checkbox').not.toBeNull();

    type(userInput(), 'fernando');
    type(passwordInput(), '1234');
    await submit();
    expect(host.logins[0], 'remember false por defecto').toEqual({ username: 'fernando', password: '1234', remember: false });

    checkbox.click();
    fixture.detectChanges();
    await submit();
    expect(host.logins[1].remember, 'remember true al marcarlo').toBe(true);
  });

  it('should only emit the link events when showRegisterForm and showRecoverForm are false', () => {
    host.showRegisterForm.set(false);
    host.showRecoverForm.set(false);
    host.showForgotPassword.set(true);
    host.showCreateUser.set(true);
    fixture.detectChanges();

    links()[0].click();
    fixture.detectChanges();
    links()[1].click();
    fixture.detectChanges();

    expect(host.forgot, 'Debe emitirse forgotenPassword').toBe(1);
    expect(host.register, 'Debe emitirse registerUser').toBe(1);
    expect(query('ddr-login-recover'), 'No debe mostrarse recuperar cuenta').toBeNull();
    expect(query('ddr-login-register'), 'No debe mostrarse crear cuenta').toBeNull();
    expect(userInput(), 'Debe seguir viéndose el login').not.toBeNull();
  });

  it('should control each internal form independently', () => {
    host.showRecoverForm.set(false);
    host.showForgotPassword.set(true);
    host.showCreateUser.set(true);
    fixture.detectChanges();

    links()[0].click();
    fixture.detectChanges();
    expect(query('ddr-login-recover'), 'Sin showRecoverForm no se muestra recuperar cuenta').toBeNull();

    links()[1].click();
    fixture.detectChanges();
    expect(query('ddr-login-register'), 'Con showRegisterForm se muestra crear cuenta').not.toBeNull();
  });

  describe('create account', () => {
    const regInput = (cls: string) => query<HTMLInputElement>(`.ddr-login-register__${cls} input`);
    const submitRegister = async () => {
      query<HTMLFormElement>('.ddr-login-register').dispatchEvent(new Event('submit', { cancelable: true }));
      await fixture.whenStable();
      fixture.detectChanges();
    };

    beforeEach(() => {
      host.showCreateUser.set(true);
      fixture.detectChanges();
      links()[0].click();
      fixture.detectChanges();
    });

    it('should render user, password, confirm password and the extra fields', () => {
      expect(query('.ddr-login__user-input'), 'No debe verse el formulario de login').toBeNull();
      expect(regInput('user-input'), 'Input de usuario').not.toBeNull();
      expect(regInput('input-password').type, 'Contraseña oculta').toBe('password');
      expect(regInput('input-confirm-password').type, 'Confirmación oculta').toBe('password');
      expect(query('.ddr-login-register__fields .extra-field'), 'Deben proyectarse los campos extra').not.toBeNull();
    });

    it('should emit createAccount when the passwords match', async () => {
      type(regInput('user-input'), 'fernando');
      type(regInput('input-password'), '1234');
      type(regInput('input-confirm-password'), '1234');

      await submitRegister();

      expect(host.accounts, 'Debe emitirse createAccount').toEqual([{ username: 'fernando', password: '1234' }]);
      expect(host.logins.length, 'No debe emitirse doLogin').toBe(0);
    });

    it('should not emit createAccount and show an error when the passwords do not match', async () => {
      type(regInput('user-input'), 'fernando');
      type(regInput('input-password'), '1234');
      type(regInput('input-confirm-password'), '4321');

      await submitRegister();

      expect(host.accounts.length, 'No debe emitirse con contraseñas distintas').toBe(0);
      expect(query('.ddr-login-register__mismatch'), 'Debe mostrarse el error').not.toBeNull();
    });

    it('should not emit createAccount with empty fields', async () => {
      await submitRegister();
      expect(host.accounts.length, 'No debe emitirse vacío').toBe(0);
    });
  });

  describe('recover account', () => {
    const submitRecover = async () => {
      query<HTMLFormElement>('.ddr-login-recover').dispatchEvent(new Event('submit', { cancelable: true }));
      await fixture.whenStable();
    };

    beforeEach(() => {
      host.showForgotPassword.set(true);
      fixture.detectChanges();
      links()[0].click();
      fixture.detectChanges();
    });

    it('should render a single text input', () => {
      expect(fixture.nativeElement.querySelectorAll('.ddr-login-recover input').length, 'Un solo input').toBe(1);
    });

    it('should emit recoverAccount with the text', async () => {
      type(query<HTMLInputElement>('.ddr-login-recover__user-input input'), 'fernando@mail.com');
      await submitRecover();
      expect(host.recovers, 'Debe emitirse recoverAccount').toEqual(['fernando@mail.com']);
    });

    it('should not emit recoverAccount when empty', async () => {
      await submitRecover();
      expect(host.recovers.length, 'No debe emitirse vacío').toBe(0);
    });
  });

  describe('username as email', () => {
    beforeEach(() => {
      host.usernameEmail.set(true);
      fixture.detectChanges();
    });

    it('should use ddr-input-email with an email input', () => {
      expect(query('ddr-input-email.ddr-login__user-input'), 'Debe usarse ddr-input-email').not.toBeNull();
      expect(userInput().type, 'El input debe ser de tipo email').toBe('email');
      expect(userInput().getAttribute('autocomplete'), 'Debe mantener autocomplete username').toBe('username');
    });

    it('should be enabled by default', () => {
      const login = TestBed.createComponent(DdrLoginComponent);
      login.detectChanges();
      expect(login.componentInstance.usernameEmail(), 'usernameEmail debe ser true por defecto').toBe(true);
      expect(login.nativeElement.querySelector('ddr-input-email.ddr-login__user-input'), 'Debe usarse ddr-input-email por defecto').not.toBeNull();
    });

    it('should use a text input when usernameEmail is false', () => {
      host.usernameEmail.set(false);
      fixture.detectChanges();
      expect(query('ddr-input-email'), 'No debe usarse ddr-input-email').toBeNull();
      expect(userInput().type, 'El input debe ser de tipo text').toBe('text');
    });

    it('should emit doLogin only with a valid email', async () => {
      type(userInput(), 'fernando');
      type(passwordInput(), '1234');
      await submit();
      expect(host.logins.length, 'No debe emitirse con un email no válido').toBe(0);

      type(userInput(), 'fernando@mail.com');
      await submit();
      expect(host.logins, 'Debe emitirse con un email válido').toEqual([{ username: 'fernando@mail.com', password: '1234' }]);
    });

    it('should not validate the email format when usernameEmail is false', async () => {
      host.usernameEmail.set(false);
      fixture.detectChanges();
      type(userInput(), 'fernando');
      type(passwordInput(), '1234');
      await submit();
      expect(host.logins.length, 'Sin usernameEmail cualquier usuario es válido').toBe(1);
    });

    it('should use ddr-input-email and validate the email when creating an account', async () => {
      host.showCreateUser.set(true);
      fixture.detectChanges();
      links()[0].click();
      fixture.detectChanges();

      const regInput = (cls: string) => query<HTMLInputElement>(`.ddr-login-register__${cls} input`);
      const submitRegister = async () => {
        query<HTMLFormElement>('.ddr-login-register').dispatchEvent(new Event('submit', { cancelable: true }));
        await fixture.whenStable();
      };
      expect(query('ddr-input-email.ddr-login-register__user-input'), 'Debe usarse ddr-input-email').not.toBeNull();

      type(regInput('user-input'), 'fernando');
      type(regInput('input-password'), '1234');
      type(regInput('input-confirm-password'), '1234');
      await submitRegister();
      expect(host.accounts.length, 'No debe emitirse con un email no válido').toBe(0);

      type(regInput('user-input'), 'fernando@mail.com');
      await submitRegister();
      expect(host.accounts, 'Debe emitirse con un email válido').toEqual([{ username: 'fernando@mail.com', password: '1234' }]);
    });

    it('should use ddr-input-email and validate the email when recovering the account', async () => {
      host.showForgotPassword.set(true);
      fixture.detectChanges();
      links()[0].click();
      fixture.detectChanges();

      const recoverInput = () => query<HTMLInputElement>('.ddr-login-recover__user-input input');
      const submitRecover = async () => {
        query<HTMLFormElement>('.ddr-login-recover').dispatchEvent(new Event('submit', { cancelable: true }));
        await fixture.whenStable();
      };
      expect(query('ddr-input-email.ddr-login-recover__user-input'), 'Debe usarse ddr-input-email').not.toBeNull();

      type(recoverInput(), 'fernando');
      await submitRecover();
      expect(host.recovers.length, 'No debe emitirse con un email no válido').toBe(0);

      type(recoverInput(), 'fernando@mail.com');
      await submitRecover();
      expect(host.recovers, 'Debe emitirse con un email válido').toEqual(['fernando@mail.com']);
    });
  });

  it('should use the custom labels', () => {
    host.showForgotPassword.set(true);
    host.showCreateUser.set(true);
    host.labelSubmit.set('Entrar');
    host.labelUsername.set('Email');
    host.labelForgotenPassword.set('¿Olvidaste la clave?');
    host.labelCreateUser.set('Regístrate');
    fixture.detectChanges();

    expect(query('.ddr-login__submit-button').textContent, 'Texto del botón').toContain('Entrar');
    expect(query('.ddr-login__user-input').textContent, 'Label del usuario').toContain('Email');
    expect(links()[0].textContent, 'Texto de contraseña olvidada').toContain('¿Olvidaste la clave?');
    expect(links()[1].textContent, 'Texto de crear usuario').toContain('Regístrate');
  });
});
