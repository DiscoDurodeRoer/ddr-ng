import { Component, inject, Signal, signal } from '@angular/core';
import { DdrLanguageSwitchComponent } from 'ddr-ng/components/language-switch';
import { DdrSelectItem } from 'ddr-ng/models';
import { DdrToastService } from 'ddr-ng/toast';
import { DdrTranslatePipe, DdrTranslateService } from 'ddr-ng/translate';

@Component({
  selector: 'language-switch-showcase-2',
  templateUrl: './language-switch-showcase-2.component.html',
  imports: [
    DdrLanguageSwitchComponent,
    DdrTranslatePipe
  ],
  providers: [
    DdrToastService
  ]
})
export class LanguageSwitchShowcase2Component {

  private ddrToastService: DdrToastService = inject(DdrToastService);
  private ddrTranslateService: DdrTranslateService = inject(DdrTranslateService);

  public languages: Signal<DdrSelectItem<string>[]> = signal<DdrSelectItem<string>[]>([
    { label: 'English', value: 'en' },
    { label: 'Español', value: 'es' },
  ]);

  changeLanguage(language: string) {
    this.ddrToastService.addSuccessMessage(
      this.ddrTranslateService.getTranslate('success'),
      language,
    );
  }
}
