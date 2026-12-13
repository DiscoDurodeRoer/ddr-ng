import { Component } from '@angular/core';
import { DdrLanguageSwitchComponent } from 'ddr-ng/components/language-switch';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'language-switch-showcase-3',
  templateUrl: './language-switch-showcase-3.component.html',
  imports: [
    DdrLanguageSwitchComponent,
    DdrTranslatePipe
  ]
})
export class LanguageSwitchShowcase3Component {}
