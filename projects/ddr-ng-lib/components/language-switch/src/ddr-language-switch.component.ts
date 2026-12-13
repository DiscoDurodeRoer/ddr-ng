import {
  Component,
  computed,
  inject,
  input,
  viewChild,
  InputSignal,
  output,
  OutputEmitterRef,
  Signal,
  ViewEncapsulation,
} from '@angular/core';
import { DdrDropdownComponent } from 'ddr-ng/components/dropdown';
import { DdrConstantsService } from 'ddr-ng/constants';
import { DdrSelectItem } from 'ddr-ng/models';
import { DdrTranslatePipe, DdrTranslateService } from 'ddr-ng/translate';
import { DdrLanguageDisplayMode, DdrSize } from 'ddr-ng/types';

@Component({
  selector: 'ddr-language-switch',
  templateUrl: './ddr-language-switch.component.html',
  encapsulation: ViewEncapsulation.None,
  imports: [DdrDropdownComponent, DdrTranslatePipe],
})
export class DdrLanguageSwitchComponent {

  public readonly constants: DdrConstantsService = inject(DdrConstantsService);
  private readonly translateService: DdrTranslateService = inject(DdrTranslateService);

  readonly languages: InputSignal<DdrSelectItem<string>[] | undefined> = input<DdrSelectItem<string>[] | undefined>();
  readonly displayMode: InputSignal<DdrLanguageDisplayMode> = input<DdrLanguageDisplayMode>(this.constants.LANGUAGE_DISPLAY_MODE.NATIVE);
  readonly filterThreshold: InputSignal<number> = input<number>(8);
  readonly label: InputSignal<string | undefined> = input<string | undefined>();
  readonly name: InputSignal<string> = input<string>('');
  readonly inline: InputSignal<boolean> = input<boolean>(false);
  readonly disabled: InputSignal<boolean> = input<boolean>(false);
  readonly size: InputSignal<DdrSize> = input<DdrSize>(this.constants.SIZE.MEDIUM);
  readonly transparent: InputSignal<boolean> = input<boolean>(false);
  readonly ariaLabel: InputSignal<string | undefined> = input<string | undefined>(undefined);

  readonly changeLanguage: OutputEmitterRef<string> = output<string>();

  public currentLanguage: Signal<string | null> = this.translateService.currentLanguage;

  private readonly dropdown = viewChild.required<DdrDropdownComponent<string>>(DdrDropdownComponent);

  public options: Signal<DdrSelectItem<string>[]> = computed<DdrSelectItem<string>[]>(() => {
    const languages = this.languages() ?? this.translateService.availableLanguages();
    const mode = this.displayMode();
    if (mode === this.constants.LANGUAGE_DISPLAY_MODE.LABEL) {
      return languages;
    }
    const current = this.currentLanguage();
    return languages.map((language) => {
      const native = this.languageName(language.value, language.value);
      if (!native) {
        return { ...language, label: this.translateService.getTranslate(language.label) };
      }
      if (mode === this.constants.LANGUAGE_DISPLAY_MODE.BOTH && current) {
        const localized = this.languageName(language.value, current);
        if (localized && localized !== native) {
          return { ...language, label: `${native} / ${localized}` };
        }
      }
      return { ...language, label: native };
    });
  });

  public translateLabels: Signal<boolean> = computed<boolean>(
    () => this.displayMode() === this.constants.LANGUAGE_DISPLAY_MODE.LABEL,
  );

  public showFilter: Signal<boolean> = computed<boolean>(
    () => this.options().length > this.filterThreshold(),
  );

  /**
   * Name of the language `code` written in the language `locale`, capitalized
   * (e.g. 'es' in 'es' -> 'Español', 'pt-BR' in 'en' -> 'Brazilian Portuguese').
   * Returns null when the browser cannot name it.
   */
  private languageName(code: string, locale: string): string | null {
    try {
      const name = new Intl.DisplayNames([locale], { type: 'language' }).of(code);
      if (!name || name.toLowerCase() === code.toLowerCase()) {
        return null;
      }
      return name.charAt(0).toLocaleUpperCase(locale) + name.slice(1);
    } catch {
      return null;
    }
  }

  async onSelectLanguage(item: DdrSelectItem<string>) {
    if (item.value === this.currentLanguage()) {
      return;
    }
    if (await this.translateService.changeLanguage(item.value)) {
      this.changeLanguage.emit(item.value);
    } else {
      // The translations could not be loaded: show the current language again
      this.dropdown().value.set(this.currentLanguage());
    }
  }
}
