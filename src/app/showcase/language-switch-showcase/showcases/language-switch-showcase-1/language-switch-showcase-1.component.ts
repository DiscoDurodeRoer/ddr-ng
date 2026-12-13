import { Component, inject } from '@angular/core';
import { DdrLanguageSwitchComponent } from 'ddr-ng/components/language-switch';
import { DdrTranslatePipe, DdrTranslateService } from 'ddr-ng/translate';

@Component({
  selector: 'language-switch-showcase-1',
  templateUrl: './language-switch-showcase-1.component.html',
  imports: [
    DdrLanguageSwitchComponent,
    DdrTranslatePipe
  ]
})
export class LanguageSwitchShowcase1Component {
  public ddrTranslateService: DdrTranslateService = inject(DdrTranslateService);
}
