import { Component } from '@angular/core';
import { DdrLanguageSwitchComponent } from 'ddr-ng/components/language-switch';
import { DdrSelectItem } from 'ddr-ng/models';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'language-switch-showcase-4',
  templateUrl: './language-switch-showcase-4.component.html',
  imports: [
    DdrLanguageSwitchComponent,
    DdrTranslatePipe
  ]
})
export class LanguageSwitchShowcase4Component {

  // More languages than filterThreshold (8), so a search field is shown.
  // The names come from the codes; the label is only used if the browser cannot name a language.
  public languages: DdrSelectItem<string>[] = [
    { label: 'English', value: 'en' },
    { label: 'Español', value: 'es' },
    { label: 'Português (Brasil)', value: 'pt-BR' },
    { label: 'Português (Portugal)', value: 'pt-PT' },
    { label: 'Français', value: 'fr' },
    { label: 'Deutsch', value: 'de' },
    { label: 'Italiano', value: 'it' },
    { label: '日本語', value: 'ja' },
    { label: '中文', value: 'zh' },
    { label: 'العربية', value: 'ar' },
  ];
}
