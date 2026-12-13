import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { expect, describe, it, afterEach } from 'vitest';
import { DdrThemeService } from './ddr-theme.service';
import { provideDdrTheme } from './ddr-theme.provide';

describe('DdrThemeService', () => {

    const clearThemes = () => document.body.classList.remove('ddr-blue', 'ddr-dark', 'ddr-purple', 'ddr-light');

    afterEach(() => clearThemes());

    it('should add the theme class to the body and expose it', () => {
        const service = TestBed.inject(DdrThemeService);

        service.setTheme('ddr-dark');

        expect(document.body.classList.contains('ddr-dark'), 'Debe añadirse la clase del tema').toBe(true);
        expect(service.currentTheme(), 'Debe exponerse el tema actual').toBe('ddr-dark');
    });

    it('should remove the previous theme when changing it', () => {
        const service = TestBed.inject(DdrThemeService);

        service.setTheme('ddr-dark');
        service.setTheme('ddr-purple');

        expect(document.body.classList.contains('ddr-dark'), 'Debe quitarse el tema anterior').toBe(false);
        expect(document.body.classList.contains('ddr-purple'), 'Debe añadirse el nuevo tema').toBe(true);
        expect(service.currentTheme(), 'Debe actualizarse el tema actual').toBe('ddr-purple');
    });

    it('should read the theme already applied to the body', () => {
        document.body.classList.add('ddr-purple');

        const service = TestBed.inject(DdrThemeService);

        expect(service.currentTheme(), 'Debe detectarse el tema del body').toBe('ddr-purple');
    });

    it('should do nothing on the server', () => {
        TestBed.configureTestingModule({ providers: [{ provide: PLATFORM_ID, useValue: 'server' }] });
        const service = TestBed.inject(DdrThemeService);

        service.setTheme('ddr-dark');

        expect(document.body.classList.contains('ddr-dark'), 'En servidor no debe tocarse el body').toBe(false);
        expect(service.currentTheme(), 'En servidor no hay tema').toBeNull();
    });

    it('should apply ddr-light by default with provideDdrTheme', () => {
        TestBed.configureTestingModule({ providers: [provideDdrTheme()] });
        // El app initializer se ejecuta al crear el entorno de TestBed
        TestBed.inject(DdrThemeService);

        expect(document.body.classList.contains('ddr-light'), 'Debe aplicarse el tema por defecto').toBe(true);
    });
});
