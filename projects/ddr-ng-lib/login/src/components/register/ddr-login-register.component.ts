import {
  Component,
  inject,
  input,
  InputSignal,
  output,
  OutputEmitterRef,
  signal,
  ViewEncapsulation,
  WritableSignal,
} from '@angular/core';
import { email, FieldTree, form, FormField, required, submit, validate } from '@angular/forms/signals';
import { DdrConstantsService } from 'ddr-ng/constants';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { DdrButtonComponent } from 'ddr-ng/components/button';
import { DdrInputComponent } from 'ddr-ng/components/input';
import { DdrInputPasswordComponent } from 'ddr-ng/components/input-password';
import { DdrInputEmailComponent } from 'ddr-ng/components/input-email';
import { DdrRegister } from '../../bean/ddr-register.model';
import { DdrRegisterForm } from '../../bean/ddr-register-form.model';

/** Formulario interno de ddr-login para crear una cuenta */
@Component({
  selector: 'ddr-login-register',
  templateUrl: './ddr-login-register.component.html',
  encapsulation: ViewEncapsulation.None,
  imports: [
    DdrButtonComponent,
    DdrInputComponent,
    DdrInputPasswordComponent,
    DdrInputEmailComponent,
    DdrTranslatePipe,
    FormField,
  ],
})
export class DdrLoginRegisterComponent {
  public readonly constants: DdrConstantsService = inject(DdrConstantsService);

  readonly showLabels: InputSignal<boolean> = input<boolean>(true);
  /** El usuario es un email: usa ddr-input-email y valida su formato */
  readonly usernameEmail: InputSignal<boolean> = input<boolean>(true);
  readonly labelUsername: InputSignal<string | undefined> = input<string | undefined>();
  readonly labelPlaceholderUsername: InputSignal<string | undefined> = input<string | undefined>();
  readonly labelPassword: InputSignal<string | undefined> = input<string | undefined>();
  readonly labelPlaceholderPassword: InputSignal<string | undefined> = input<string | undefined>();
  readonly labelConfirmPassword: InputSignal<string | undefined> = input<string | undefined>();
  readonly labelPlaceholderConfirmPassword: InputSignal<string | undefined> = input<string | undefined>();
  readonly labelPasswordMismatch: InputSignal<string | undefined> = input<string | undefined>();
  readonly labelSubmit: InputSignal<string | undefined> = input<string | undefined>();
  readonly labelBack: InputSignal<string | undefined> = input<string | undefined>();

  readonly createAccount: OutputEmitterRef<DdrRegister> = output<DdrRegister>();
  readonly back: OutputEmitterRef<void> = output<void>();

  private registerModel: WritableSignal<DdrRegisterForm> = signal<DdrRegisterForm>({
    username: '',
    password: '',
    confirmPassword: '',
  });

  public formRegister: FieldTree<DdrRegisterForm> = form(this.registerModel, (register) => {
    required(register.username);
    email(register.username, { when: () => this.usernameEmail() });
    required(register.password);
    required(register.confirmPassword);
    validate(register.confirmPassword, ({ value, valueOf }) =>
      value() && value() !== valueOf(register.password) ? { kind: 'mismatch' } : undefined
    );
  });

  /** La confirmación no coincide con la contraseña (solo tras tocar el campo) */
  passwordMismatch(): boolean {
    const confirm = this.formRegister.confirmPassword();
    return confirm.touched() && confirm.errors().some((error) => error.kind === 'mismatch');
  }

  register(event: Event) {
    event.preventDefault();
    submit(this.formRegister, async () => {
      const { username, password } = this.registerModel();
      this.createAccount.emit({ username, password });
    });
  }
}
