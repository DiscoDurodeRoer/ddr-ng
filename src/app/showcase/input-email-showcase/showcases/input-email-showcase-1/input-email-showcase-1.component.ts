import {
  Component,
  signal,
  WritableSignal
} from '@angular/core';
import { DdrInputEmailComponent } from 'ddr-ng/components/input-email';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'input-email-showcase-1',
  templateUrl: './input-email-showcase-1.component.html',
  imports: [
    DdrInputEmailComponent,
    DdrTranslatePipe
  ]
})
export class InputEmailShowcase1Component {

  public value: WritableSignal<string> = signal<string>('');

}
