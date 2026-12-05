import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { expect, describe, it, beforeEach, afterEach } from 'vitest';
import { DDR_TRANSLATE_CONFIG } from './ddr-translate.constants';
import { DdrTranslatePipe } from './ddr-translate.pipe';
import { DdrTranslateService } from './ddr-translate.service';

const ES = { hello: 'Hola', welcome: 'Bienvenido {name}, tienes {count} mensajes' };
const EN = { hello: 'Hello' };

describe('DdrTranslateService', () => {
    let service: DdrTranslateService;
    let http: HttpTestingController;

    const load = async (language: string, data: object) => {
        const promise = service.getData('/i18n/', language);
        http.expectOne(`/i18n/${language}.json`).flush(data);
        return promise;
    };

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                provideHttpClient(),
                provideHttpClientTesting(),
                DdrTranslatePipe,
                { provide: DDR_TRANSLATE_CONFIG, useValue: { path: '/i18n/', availableLanguages: ['es', 'en'] } },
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
        expect(service.availableLanguages(), 'Deben exponerse los idiomas de la configuración').toEqual(['es', 'en']);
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
