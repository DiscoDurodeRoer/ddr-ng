import { HttpClient } from '@angular/common/http';
import { DOCUMENT, inject, Service, Signal, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs/internal/firstValueFrom';
import { DDR_TRANSLATE_CONFIG } from './ddr-translate.constants';
import { DdrSelectItem } from 'ddr-ng/models';

@Service()
export class DdrTranslateService {

  private readonly document = inject(DOCUMENT);
  private readonly http = inject(HttpClient);
  private readonly config = inject(DDR_TRANSLATE_CONFIG, { optional: true });

  private data = signal<{ [key: string]: string }>({});
  private language = signal<string | null>(null);
  private path = signal<string | null>(null);

  public currentLanguage: Signal<string | null> = this.language.asReadonly();
  public availableLanguages: Signal<DdrSelectItem<string>[]> = signal<DdrSelectItem<string>[]>(this.config?.availableLanguages || []);

  /**
   * Loads the translations of `language`. Without it, the language is detected:
   * the `lang` attribute of `<html>`, the browser language or the first available language.
   */
  public async getData(path: string, language?: string): Promise<boolean> {
    try {
      this.path.set(path);
      return this.changeLanguage(language || this.detectLanguage());
    } catch (error) {
      console.error('Error to get translations: ' + error);
      return false;
    }
  }

  /**
   * Language to start the application with (used by provideDdrTranslate): the `lang`
   * attribute of `<html>` if it matches an available language, else `configured`, else the detected one.
   */
  public initialLanguage(configured?: string): string {
    if (configured && !this.availableLanguages().length) {
      // Without availableLanguages the lang of <html> cannot be checked, so the configured language wins
      return configured;
    }
    return this.matchLanguage(this.document.documentElement.getAttribute('lang'))
      ?? configured
      ?? this.detectLanguage();
  }

  /**
   * `lang` of `<html>`, browser language or first available language. `lang` and the browser
   * language are only used if they match an available language (exactly or by their base, `es-ES` -> `es`).
   */
  private detectLanguage(): string {
    return this.matchLanguage(this.document.documentElement.getAttribute('lang'))
      ?? this.matchLanguage(typeof navigator !== 'undefined' ? navigator.language : null)
      ?? this.availableLanguages()[0]?.value
      ?? 'en';
  }

  /**
   * Available language that matches `language` exactly or by its base subtag.
   * With no available languages configured, any language matches.
   */
  private matchLanguage(language: string | null | undefined): string | null {
    if (!language) return null;
    const available = this.availableLanguages().map((item) => item.value);
    if (!available.length) return language.toLowerCase();

    const lower = language.toLowerCase();
    const base = lower.split('-')[0];
    return available.find((value) => value.toLowerCase() === lower)
      ?? available.find((value) => value.toLowerCase() === base)
      ?? null;
  }

  /**
   * Loads the translations of `language` and makes it the current one. If they cannot be
   * loaded, the current language is kept and false is returned.
   */
  public async changeLanguage(language: string): Promise<boolean> {
    try {
      const response = await firstValueFrom(this.http.get(`${this.path()}${language}.json`));
      if (!response) return false;
      this.data.set(response as any);
      this.language.set(language);
      this.document.documentElement.lang = language;
      return true;
    } catch (error) {
      console.error(`Error to get the translations of ${language}: ` + error);
      return false;
    }
  }

  public getTranslate(key: string, params?: any): string {

    if (!params) return this.data()[key] ?? key;

    let translate = this.data()[key] ?? key;

    for (const keyParam of Object.keys(params)) {
      translate = translate.replaceAll('{' + keyParam + '}', params[keyParam])
    }

    return translate;
  }

}