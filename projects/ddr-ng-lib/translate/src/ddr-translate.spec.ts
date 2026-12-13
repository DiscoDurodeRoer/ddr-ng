import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { expect, describe, it, beforeEach, afterEach, vi } from 'vitest';
import { DDR_TRANSLATE_CONFIG } from './ddr-translate.constants';
import { DdrTranslatePipe } from './ddr-translate.pipe';
import { DdrTranslateService } from './ddr-translate.service';

const ES = { hello: 'Hola', welcome: 'Bienvenido {name}, tienes {count} mensajes' };
const EN = { hello: 'Hello' };
const LANGUAGES = [{ label: 'Español', value: 'es' }, { label: 'English', value: 'en' }];

describe('DdrTranslateService', () => {
    let service: DdrTranslateService;
    let http: HttpTestingController;

    const load = async (language: string, data: object) => {
        const promise = service.getData('/i18n/', language);
        http.expectOne(`/i18n/${language}.json`).flush(data);
        return promise;
    };

    beforeEach(() => {
        document.documentElement.removeAttribute('lang');
        TestBed.configureTestingModule({
            providers: [
                provideHttpClient(),
                provideHttpClientTesting(),
                DdrTranslatePipe,
                { provide: DDR_TRANSLATE_CONFIG, useValue: { path: '/i18n/', availableLanguages: LANGUAGES } },
            ]
        });
        service = TestBed.inject(DdrTranslateService);
        http = TestBed.inject(HttpTestingController);
    });

    afterEach(() => http.verify());

    it('should return the key while no translations are loaded', () => {
        expect(service.getTranslate('hello'), 'Sin traducciones debe devolverse la clave').toBe('hello');
        expect(service.currentLanguage(), 'No debe haber idioma').toBeNull();
    });

    it('should load the translations of the language and set it on the document', async () => {
        const result = await load('es', ES);

        expect(result, 'getData debe devolver true').toBe(true);
        expect(service.getTranslate('hello'), 'Debe traducirse la clave').toBe('Hola');
        expect(service.getTranslate('unknown'), 'Una clave sin traducción devuelve la clave').toBe('unknown');
        expect(service.currentLanguage(), 'Debe guardarse el idioma').toBe('es');
        expect(document.documentElement.lang, 'Debe actualizarse el lang del documento').toBe('es');
    });

    it('should replace the params of the translation', async () => {
        await load('es', ES);

        expect(service.getTranslate('welcome', { name: 'Fernando', count: 3 }), 'Deben sustituirse los parámetros')
            .toBe('Bienvenido Fernando, tienes 3 mensajes');
    });

    it('should change the language using the same path', async () => {
        await load('es', ES);

        const promise = service.changeLanguage('en');
        http.expectOne('/i18n/en.json').flush(EN);
        await promise;

        expect(service.getTranslate('hello'), 'Debe usarse el nuevo idioma').toBe('Hello');
        expect(service.currentLanguage(), 'Debe cambiar el idioma actual').toBe('en');
    });

    it('should expose the available languages of the config', () => {
        expect(service.availableLanguages(), 'Deben exponerse los idiomas de la configuración').toEqual(LANGUAGES);
    });

    describe('initial language', () => {
        const start = async (expected: string, language?: string) => {
            const promise = service.getData('/i18n/', service.initialLanguage(language));
            http.expectOne(`/i18n/${expected}.json`).flush({});
            await promise;
            expect(service.currentLanguage(), `El idioma inicial debe ser ${expected}`).toBe(expected);
        };

        afterEach(() => vi.restoreAllMocks());

        it('should prefer the lang of the html over the given language', async () => {
            document.documentElement.setAttribute('lang', 'es');
            await start('es', 'en');
        });

        it('should match the lang of the html by its base language', async () => {
            document.documentElement.setAttribute('lang', 'es-ES');
            await start('es', 'en');
        });

        it('should ignore a lang of the html that is not available', async () => {
            document.documentElement.setAttribute('lang', 'fr');
            await start('en', 'en');
        });

        it('should use the given language when the html has no lang', async () => {
            await start('es', 'es');
        });

        it('should match the browser language when no language is given', async () => {
            vi.spyOn(navigator, 'language', 'get').mockReturnValue('en-GB');
            await start('en');
        });

        it('should use the first available language when nothing matches', async () => {
            vi.spyOn(navigator, 'language', 'get').mockReturnValue('fr-FR');
            await start('es');
        });

        it('should respect the language given to getData over the lang of the html', async () => {
            document.documentElement.setAttribute('lang', 'es');
            const promise = service.getData('/i18n/', 'en');
            http.expectOne('/i18n/en.json').flush({});
            await promise;

            expect(service.currentLanguage(), 'getData debe usar el idioma recibido').toBe('en');
        });

        it('should detect the lang of the html when getData has no language', async () => {
            document.documentElement.setAttribute('lang', 'es-ES');
            const promise = service.getData('/i18n/');
            http.expectOne('/i18n/es.json').flush({});
            await promise;

            expect(service.currentLanguage(), 'Debe detectarse el lang del html').toBe('es');
        });

        it('should keep the configured language when there are no available languages', () => {
            Object.defineProperty(service, 'availableLanguages', { value: signal([]) });
            document.documentElement.setAttribute('lang', 'en');

            expect(service.initialLanguage('es'), 'Sin idiomas disponibles gana la config').toBe('es');
        });
    });

    describe('DdrTranslatePipe', () => {
        it('should translate the key and replace the params', async () => {
            await load('es', ES);
            const pipe = TestBed.inject(DdrTranslatePipe);

            expect(pipe.transform('hello'), 'El pipe debe traducir').toBe('Hola');
            expect(pipe.transform('welcome', { name: 'Ana', count: 1 }), 'El pipe debe sustituir parámetros')
                .toBe('Bienvenido Ana, tienes 1 mensajes');
            expect(pipe.transform('unknown'), 'Sin traducción devuelve la clave').toBe('unknown');
        });
    });
});
