import { inject } from '@angular/core';
import { DdrThemeService } from 'ddr-ng/services/theme';
import { DdrButtonSelectable } from 'ddr-ng/models';
import { DdrTheme } from 'ddr-ng/types';

/** Temas del selector del menú lateral (ddr-button-multiple) */
export class HeaderTheme {
  private readonly themeService: DdrThemeService = inject(DdrThemeService);

  readonly themes: DdrButtonSelectable[] = [
    { value: 'ddr-light', text: 'Light' },
    { value: 'ddr-blue', text: 'Blue' },
    { value: 'ddr-dark', text: 'Dark' },
    { value: 'ddr-purple', text: 'Purple' },
  ];

  readonly currentTheme = this.themeService.currentTheme;

  setTheme(theme: DdrButtonSelectable): void {
    this.themeService.setTheme(theme.value as DdrTheme);
  }
}
