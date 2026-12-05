import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { expect, describe, it, beforeEach } from 'vitest';
import { DdrLoginComponent } from './ddr-login.component';
import { DdrAuth } from './bean/ddr-auth.model';

@Component({
  imports: [DdrLoginComponent],
  template: `
    <ddr-login
      [showForgotPassword]="showForgotPassword()"
      [showCreateUser]="showCreateUser()"
      [showLabelUser]="showLabelUser()"
      [showLabelPassword]="showLabelPassword()"
      [userRequired]="userRequired()"
      [passwordRequired]="passwordRequired()"
      [labelSubmit]="labelSubmit()"
      [labelUsername]="labelUsername()"
      [labelForgotenPassword]="labelForgotenPassword()"
      [labelCreateUser]="labelCreateUser()"
      (doLogin)="logins.push($event)"
      (forgotenPassword)="forgot = forgot + 1"
      (registerUser)="register = register + 1" />
  `
})
class LoginHostComponent {
  readonly showForgotPassword = signal<boolean>(false);
  readonly showCreateUser = signal<boolean>(false);
  readonly showLabelUser = signal<boolean>(true);
  readonly showLabelPassword = signal<boolean>(true);
  readonly userRequired = signal<boolean>(true);
  readonly passwordRequired = signal<boolean>(true);
  readonly labelSubmit = signal<string | undefined>(undefined);
  readonly labelUsername = signal<string | undefined>(undefined);
  readonly labelForgotenPassword = signal<string | undefined>(undefined);
  readonly labelCreateUser = signal<string | undefined>(undefined);
  logins: DdrAuth[] = [];
  forgot = 0;
  register = 0;
}

describe('DdrLoginComponent', () => {
  let fixture: ComponentFixture<LoginHostComponent>;
  let host: LoginHostComponent;

  const query = <T extends HTMLElement>(selector: string) => fixture.nativeElement.querySelector(selector) as T;
  const userInput = () => query<HTMLInputElement>('.ddr-login__user-input input');
  const passwordInput = () => query<HTMLInputElement>('.ddr-login__input-password input');
  const links = () => Array.from(fixture.nativeElement.querySelectorAll('form a')) as HTMLAnchorElement[];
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
    links()[1].click();

    expect(host.forgot, 'Debe emitirse forgotenPassword').toBe(1);
    expect(host.register, 'Debe emitirse registerUser').toBe(1);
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
