import {
  Component,
  signal,
  WritableSignal
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DdrInputEmailComponent } from 'ddr-ng/components/input-email';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'input-email-showcase-7',
  templateUrl: './input-email-showcase-7.component.html',
  imports: [
    DdrInputEmailComponent,
    DdrTranslatePipe,
    FormsModule
  ]
})
export class InputEmailShowcase7Component {

  public value: WritableSignal<string> = signal<string>('');

}
