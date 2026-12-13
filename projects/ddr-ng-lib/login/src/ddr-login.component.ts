import {
  Component,
  inject,
  ViewEncapsulation,
  input,
  output,
  InputSignal,
  OutputEmitterRef,
  signal,
  WritableSignal
} from '@angular/core';

import { email, FieldTree, form, FormField, required, submit } from '@angular/forms/signals';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { DdrConstantsService } from 'ddr-ng/constants';
import { DdrButtonComponent } from 'ddr-ng/components/button';
import { DdrInputComponent } from 'ddr-ng/components/input';
import { DdrInputPasswordComponent } from 'ddr-ng/components/input-password';
import { DdrInputEmailComponent } from 'ddr-ng/components/input-email';
import { DdrCardComponent } from 'ddr-ng/components/card';
import { DdrCheckboxBinaryComponent } from 'ddr-ng/components/checkbox-binary';
import { DdrAuth } from './bean/ddr-auth.model';
import { DdrRegister } from './bean/ddr-register.model';
import { DdrLoginRegisterComponent } from './components/register/ddr-login-register.component';
import { DdrLoginRecoverComponent } from './components/recover/ddr-login-recover.component';
import { DdrLoginView } from './types/ddr-login-view.type';

@Component({
  selector: 'ddr-login',
  templateUrl: './ddr-login.component.html',
  styleUrl: './ddr-login.component.scss',
  encapsulation: ViewEncapsulation.None,
  imports: [
    DdrButtonComponent,
    DdrInputComponent,
    DdrTranslatePipe,
    DdrInputPasswordComponent,
    DdrInputEmailComponent,
    DdrCardComponent,
    DdrCheckboxBinaryComponent,
    FormField,
    DdrLoginRegisterComponent,
    DdrLoginRecoverComponent,
  ],
})
export class DdrLoginComponent {
  public readonly constants: DdrConstantsService = inject(DdrConstantsService);

  readonly showForgotPassword: InputSignal<boolean> = input<boolean>(false);
  readonly showCreateUser: InputSignal<boolean> = input<boolean>(false);
  readonly showHeader: InputSignal<boolean> = input<boolean>(false);
  readonly showFooter: InputSignal<boolean> = input<boolean>(false);
  /** Muestra el checkbox "Recuérdame"; su valor se envía en doLogin como remember */
  /** Muestra el formulario interno de crear cuenta al pulsar su enlace. Con false el enlace solo emite registerUser */
  readonly showRegisterForm: InputSignal<boolean> = input<boolean>(true);
  /** Muestra el formulario interno de recuperar cuenta al pulsar su enlace. Con false el enlace solo emite forgotenPassword */
  readonly showRecoverForm: InputSignal<boolean> = input<boolean>(true);
  readonly showRememberMe: InputSignal<boolean> = input<boolean>(false);
  readonly showLabelUser: InputSignal<boolean> = input<boolean>(true);
  readonly showLabelPassword: InputSignal<boolean> = input<boolean>(true);
  /** El usuario es un email (por defecto): usa ddr-input-email y valida su formato en login, crear cuenta y recuperar cuenta. Con false usa ddr-input */
  readonly usernameEmail: InputSignal<boolean> = input<boolean>(true);
  readonly userRequired: InputSignal<boolean> = input<boolean>(true);
  readonly passwordRequired: InputSignal<boolean> = input<boolean>(true);
  readonly labelSubmit: InputSignal<string | undefined> = input<string | undefined>();
  readonly labelForgotenPassword: InputSignal<string | undefined> = input<string | undefined>();
  readonly labelCreateUser: InputSignal<string | undefined> = input<string | undefined>();
  readonly labelUsername: InputSignal<string | undefined> = input<string | undefined>();
  readonly labelPlaceholderUsername: InputSignal<string | undefined> = input<string>();
  readonly labelPassword: InputSignal<string | undefined> = input<string | undefined>();
  readonly labelPlaceholderPassword: InputSignal<string | undefined> = input<string | undefined>();
  /** Crear cuenta: label y placeholder de la confirmación de contraseña, error si no coincide y texto del botón */
  readonly labelConfirmPassword: InputSignal<string | undefined> = input<string | undefined>();
  readonly labelPlaceholderConfirmPassword: InputSignal<string | undefined> = input<string | undefined>();
  readonly labelPasswordMismatch: InputSignal<string | undefined> = input<string | undefined>();
  readonly labelCreateAccount: InputSignal<string | undefined> = input<string | undefined>();
  /** Recuperar cuenta: label y placeholder del input y texto del botón */
  readonly labelRecoverUser: InputSignal<string | undefined> = input<string | undefined>();
  readonly labelPlaceholderRecoverUser: InputSignal<string | undefined> = input<string | undefined>();
  readonly labelRecover: InputSignal<string | undefined> = input<string | undefined>();
  /** Texto del enlace para volver al login desde crear o recuperar cuenta */
  readonly labelRememberMe: InputSignal<string | undefined> = input<string | undefined>();
  readonly labelBackToLogin: InputSignal<string | undefined> = input<string | undefined>();

  readonly doLogin: OutputEmitterRef<DdrAuth> = output<DdrAuth>();
  readonly forgotenPassword: OutputEmitterRef<void> = output<void>();
  readonly registerUser: OutputEmitterRef<void> = output<void>();
  /** Al enviar el formulario de crear cuenta */
  readonly createAccount: OutputEmitterRef<DdrRegister> = output<DdrRegister>();
  /** Al enviar el formulario de recuperar cuenta, con el texto escrito */
  readonly recoverAccount: OutputEmitterRef<string> = output<string>();

  /** Vista visible: login, crear cuenta o recuperar cuenta */
  protected readonly view: WritableSignal<DdrLoginView> = signal<DdrLoginView>('login');

  private loginModel: WritableSignal<DdrAuth> = signal<DdrAuth>({
    username: '',
    password: '',
  });
  /** Valor del checkbox "Recuérdame" */
  public readonly remember: WritableSignal<boolean> = signal<boolean>(false);

  public formLogin: FieldTree<DdrAuth> = form(this.loginModel, (login) => {
    required(login.username, { when: () => this.userRequired() });
    email(login.username, { when: () => this.usernameEmail() });
    required(login.password, { when: () => this.passwordRequired() });
  });

  login(event: Event) {
    event.preventDefault();
    submit(this.formLogin, async () => {
      this.doLogin.emit(this.showRememberMe() ? { ...this.loginModel(), remember: this.remember() } : this.loginModel());
    });
  }

  recoverPassword() {
    this.forgotenPassword.emit();
    if (this.showRecoverForm()) {
      this.view.set('recover');
    }
  }

  createUser() {
    this.registerUser.emit();
    if (this.showRegisterForm()) {
      this.view.set('register');
    }
  }

  /** Vuelve a la vista de login (p. ej. después de crear o recuperar la cuenta) */
  showLogin() {
    this.view.set('login');
  }
}
