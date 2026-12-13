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
import { email, FieldTree, form, FormField, required, submit } from '@angular/forms/signals';
import { DdrConstantsService } from 'ddr-ng/constants';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { DdrButtonComponent } from 'ddr-ng/components/button';
import { DdrInputComponent } from 'ddr-ng/components/input';
import { DdrInputEmailComponent } from 'ddr-ng/components/input-email';

/** Formulario interno de ddr-login para recuperar la cuenta */
@Component({
  selector: 'ddr-login-recover',
  templateUrl: './ddr-login-recover.component.html',
  encapsulation: ViewEncapsulation.None,
  imports: [
    DdrButtonComponent,
    DdrInputComponent,
    DdrInputEmailComponent,
    DdrTranslatePipe,
    FormField,
  ],
})
export class DdrLoginRecoverComponent {
  public readonly constants: DdrConstantsService = inject(DdrConstantsService);

  readonly showLabels: InputSignal<boolean> = input<boolean>(true);
  /** El usuario es un email: usa ddr-input-email y valida su formato */
  readonly usernameEmail: InputSignal<boolean> = input<boolean>(true);
  readonly labelRecoverUser: InputSignal<string | undefined> = input<string | undefined>();
  readonly labelPlaceholderRecoverUser: InputSignal<string | undefined> = input<string | undefined>();
  readonly labelSubmit: InputSignal<string | undefined> = input<string | undefined>();
  readonly labelBack: InputSignal<string | undefined> = input<string | undefined>();

  readonly recoverAccount: OutputEmitterRef<string> = output<string>();
  readonly back: OutputEmitterRef<void> = output<void>();

  private recoverModel: WritableSignal<{ user: string }> = signal<{ user: string }>({ user: '' });

  public formRecover: FieldTree<{ user: string }> = form(this.recoverModel, (recover) => {
    required(recover.user);
    email(recover.user, { when: () => this.usernameEmail() });
  });

  recover(event: Event) {
    event.preventDefault();
    submit(this.formRecover, async () => {
      this.recoverAccount.emit(this.recoverModel().user);
    });
  }
}
