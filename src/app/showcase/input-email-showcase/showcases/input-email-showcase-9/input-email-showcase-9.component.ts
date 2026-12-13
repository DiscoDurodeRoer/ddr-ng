import {
  Component,
  signal
} from '@angular/core';
import {
  form,
  required,
  email,
  FormField
} from '@angular/forms/signals';
import { DdrInputEmailComponent } from 'ddr-ng/components/input-email';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'input-email-showcase-9',
  templateUrl: './input-email-showcase-9.component.html',
  imports: [
    DdrInputEmailComponent,
    DdrTranslatePipe,
    FormField
  ]
})
export class InputEmailShowcase9Component {

  private inputEmailModel = signal({
    email: '',
  });
  public inputEmailForm = form(this.inputEmailModel, (control) => {
    required(control.email, { message: 'input.email.required' });
    email(control.email, { message: 'input.email.error' });
  });

}
