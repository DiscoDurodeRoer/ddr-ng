import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule
} from '@angular/forms';
import { DdrInputEmailComponent } from 'ddr-ng/components/input-email';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'input-email-showcase-8',
  templateUrl: './input-email-showcase-8.component.html',
  imports: [
    DdrInputEmailComponent,
    DdrTranslatePipe,
    JsonPipe,
    ReactiveFormsModule
  ]
})
export class InputEmailShowcase8Component {

  public inputEmailForm = new FormGroup({
    email: new FormControl('')
  })

}
