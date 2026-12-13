import {
  Component,
  inject,
  signal,
  viewChild
} from '@angular/core';
import {
  DdrAuth,
  DdrLoginComponent,
  DdrRegister
} from 'ddr-ng/login';
import { DdrInputComponent } from 'ddr-ng/components/input';
import { DdrToastService } from 'ddr-ng/toast';
import {
  DdrTranslatePipe,
  DdrTranslateService
} from 'ddr-ng/translate';

@Component({
  selector: 'login-showcase-9',
  templateUrl: './login-showcase-9.component.html',
  imports: [
    DdrLoginComponent,
    DdrInputComponent,
    DdrTranslatePipe
  ],
  providers: [
    DdrToastService
  ]
})
export class LoginShowcase9Component {

  public ddrToastService: DdrToastService = inject(DdrToastService);
  public ddrTranslateService: DdrTranslateService = inject(DdrTranslateService);

  private readonly login = viewChild.required<DdrLoginComponent>('login');

  /** Campo extra del formulario de crear cuenta */
  public readonly email = signal<string>('');

  doLogin(auth: DdrAuth) {
    this.ddrToastService.addSuccessMessage(
      this.ddrTranslateService.getTranslate('success'),
      JSON.stringify(auth),
    );
  }

  createAccount(register: DdrRegister) {
    this.ddrToastService.addSuccessMessage(
      this.ddrTranslateService.getTranslate('login.component.account.created'),
      JSON.stringify({ ...register, email: this.email() }),
    );
    this.login().showLogin();
  }

  recoverAccount(user: string) {
    this.ddrToastService.addSuccessMessage(
      this.ddrTranslateService.getTranslate('login.component.account.recovered'),
      user,
    );
    this.login().showLogin();
  }

}
