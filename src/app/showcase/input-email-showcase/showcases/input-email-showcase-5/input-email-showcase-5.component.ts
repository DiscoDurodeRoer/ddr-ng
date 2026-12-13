import { Component } from '@angular/core';
import { DdrInputEmailComponent } from 'ddr-ng/components/input-email';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'input-email-showcase-5',
  templateUrl: './input-email-showcase-5.component.html',
  imports: [
    DdrInputEmailComponent,
    DdrTranslatePipe
  ]
})
export class InputEmailShowcase5Component {}
