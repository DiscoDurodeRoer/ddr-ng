import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { expect, describe, it, vi, beforeEach, afterEach } from 'vitest';
import { DdrDropdownComponent } from 'ddr-ng/components/dropdown';
import { DdrSelectItem } from 'ddr-ng/models';
import { DdrTranslateService } from 'ddr-ng/translate';
import { DdrLanguageSwitchComponent } from './ddr-language-switch.component';

const CONFIG_LANGUAGES: DdrSelectItem<string>[] = [
    { label: 'Español', value: 'es' },
    { label: 'English', value: 'en' },
];

describe('DdrLanguageSwitchComponent', () => {
    let fixture: ComponentFixture<DdrLanguageSwitchComponent>;
    let component: DdrLanguageSwitchComponent;
    let service: DdrTranslateService;
    let http: HttpTestingController;

    const dropdown = (): DdrDropdownComponent<string> =>
        fixture.debugElement.query(By.directive(DdrDropdownComponent)).componentInstance;

    beforeEach(async () => {
        document.documentElement.removeAttribute('lang');
        await TestBed.configureTestingModule({
            imports: [DdrLanguageSwitchComponent],
            providers: [
                provideHttpClient(),
                provideHttpClientTesting(),
            ]
        }).compileComponents();

        service = TestBed.inject(DdrTranslateService);
        Object.defineProperty(service, 'availableLanguages', { value: signal(CONFIG_LANGUAGES) });
        http = TestBed.inject(HttpTestingController);

        const promise = service.getData('/i18n/', 'es');
        http.expectOne('/i18n/es.json').flush({});
        await promise;

        fixture = TestBed.createComponent(DdrLanguageSwitchComponent);
        component = fixture.componentInstance;
    });

    afterEach(() => http.verify());

    it('should render the container with a dropdown', () => {
        fixture.detectChanges();

        expect(fixture.debugElement.query(By.css('.ddr-language-switch')), 'Debe pintarse el contenedor').toBeTruthy();
        expect(dropdown(), 'Debe pintarse un ddr-dropdown').toBeTruthy();
    });

    it('should use the languages of the provide by default', () => {
        fixture.detectChanges();

        expect(component.options(), 'Deben usarse los idiomas del provide').toEqual(CONFIG_LANGUAGES);
        expect(dropdown().options(), 'El dropdown debe recibir los idiomas del provide').toEqual(CONFIG_LANGUAGES);
    });

    it('should use the languages input when given', () => {
        const languages: DdrSelectItem<string>[] = [{ label: 'Français', value: 'fr' }];
        fixture.componentRef.setInput('languages', languages);
        fixture.detectChanges();

        expect(dropdown().options(), 'El dropdown debe recibir los idiomas del input').toEqual(languages);
    });

    it('should select the current language of the service', () => {
        fixture.detectChanges();

        expect(dropdown().value(), 'El valor debe ser el idioma actual del servicio').toBe('es');
    });

    it('should forward the inputs to the dropdown', () => {
        fixture.componentRef.setInput('label', 'Idioma');
        fixture.componentRef.setInput('name', 'language');
        fixture.componentRef.setInput('inline', true);
        fixture.componentRef.setInput('disabled', true);
        fixture.componentRef.setInput('size', 'small');
        fixture.componentRef.setInput('transparent', true);
        fixture.componentRef.setInput('ariaLabel', 'Cambiar idioma');
        fixture.detectChanges();

        const instance = dropdown();
        expect(instance.label(), 'Debe reenviarse label').toBe('Idioma');
        expect(instance.name(), 'Debe reenviarse name').toBe('language');
        expect(instance.inline(), 'Debe reenviarse inline').toBe(true);
        expect(instance.disabled(), 'Debe reenviarse disabled').toBe(true);
        expect(instance.size(), 'Debe reenviarse size').toBe('small');
        expect(instance.transparent(), 'Debe reenviarse transparent').toBe(true);
        expect(instance.ariaLabel(), 'Debe reenviarse ariaLabel').toBe('Cambiar idioma');
        expect(instance.showFilter(), 'No debe mostrarse el filtro').toBe(false);
        expect(
            fixture.debugElement.query(By.css('.ddr-language-switch')).nativeElement.classList.contains('d-inline-block'),
            'El contenedor debe ser inline'
        ).toBe(true);
    });

    it('should change the language of the service and emit changeLanguage', async () => {
        fixture.detectChanges();
        vi.spyOn(component.changeLanguage, 'emit');

        const promise = component.onSelectLanguage({ label: 'English', value: 'en' });
        http.expectOne('/i18n/en.json').flush({});
        await promise;
        fixture.detectChanges();

        expect(service.currentLanguage(), 'Debe cambiar el idioma del servicio').toBe('en');
        expect(component.changeLanguage.emit, 'Debe emitirse changeLanguage').toHaveBeenCalledWith('en');
        expect(dropdown().value(), 'El dropdown debe mostrar el nuevo idioma').toBe('en');
    });

    it('should show the native name of each language by default', () => {
        fixture.componentRef.setInput('languages', [
            { label: 'spanish', value: 'es' },
            { label: 'portuguese', value: 'pt-BR' },
            { label: 'german', value: 'de' },
        ]);
        fixture.detectChanges();

        expect(component.options().map((option) => option.label), 'Deben mostrarse los nombres nativos')
            .toEqual(['Español', 'Português (Brasil)', 'Deutsch']);
        expect(dropdown().translate(), 'Los nombres nativos no deben traducirse').toBe(false);
    });

    it('should show the native and the localized name in both mode', () => {
        fixture.componentRef.setInput('displayMode', 'both');
        fixture.componentRef.setInput('languages', [
            { label: 'spanish', value: 'es' },
            { label: 'german', value: 'de' },
        ]);
        fixture.detectChanges();

        expect(component.options().map((option) => option.label), 'El idioma actual solo muestra su nombre nativo')
            .toEqual(['Español', 'Deutsch / Alemán']);
    });

    it('should update the localized name when the language changes', async () => {
        fixture.componentRef.setInput('displayMode', 'both');
        fixture.componentRef.setInput('languages', [{ label: 'german', value: 'de' }]);
        fixture.detectChanges();

        const promise = service.changeLanguage('en');
        http.expectOne('/i18n/en.json').flush({});
        await promise;

        expect(component.options()[0].label, 'Debe mostrarse el nombre en el nuevo idioma').toBe('Deutsch / German');
    });

    it('should keep the translatable labels in label mode', () => {
        fixture.componentRef.setInput('displayMode', 'label');
        fixture.componentRef.setInput('languages', [{ label: 'spanish', value: 'es' }]);
        fixture.detectChanges();

        expect(component.options()[0].label, 'Debe usarse el label tal cual').toBe('spanish');
        expect(dropdown().translate(), 'El label debe traducirse').toBe(true);
    });

    it('should fall back to the label when the code has no name', () => {
        fixture.componentRef.setInput('languages', [{ label: 'Klingon', value: 'tlh-x-test' }]);
        fixture.detectChanges();

        expect(component.options()[0].label, 'Debe usarse el label').toBe('Klingon');
    });

    it('should mark each option with its lang', async () => {
        fixture.detectChanges();
        dropdown().showItems.set(true);
        fixture.detectChanges();
        await fixture.whenStable();

        const spans = fixture.debugElement.queryAll(By.css('li[role="option"] span'));
        expect(spans.map((span) => span.nativeElement.getAttribute('lang')), 'Cada opción debe tener su lang')
            .toEqual(['es', 'en']);
        expect(spans.map((span) => span.nativeElement.textContent.trim()), 'Deben pintarse los nombres nativos')
            .toEqual(['Español', 'English']);
    });

    it('should show the filter only with more languages than the threshold', () => {
        fixture.detectChanges();
        expect(dropdown().showFilter(), 'Con pocos idiomas no hay filtro').toBe(false);

        fixture.componentRef.setInput('filterThreshold', 1);
        fixture.detectChanges();
        expect(dropdown().showFilter(), 'Superado el umbral debe mostrarse el filtro').toBe(true);
    });

    it('should go back to the current language when the translations cannot be loaded', async () => {
        fixture.detectChanges();
        vi.spyOn(component.changeLanguage, 'emit');
        vi.spyOn(console, 'error').mockImplementation(() => undefined);
        dropdown().value.set('fr');

        const promise = component.onSelectLanguage({ label: 'Français', value: 'fr' });
        http.expectOne('/i18n/fr.json').flush(null, { status: 404, statusText: 'Not Found' });
        await promise;
        fixture.detectChanges();

        expect(service.currentLanguage(), 'Debe mantenerse el idioma').toBe('es');
        expect(component.changeLanguage.emit, 'No debe emitirse changeLanguage').not.toHaveBeenCalled();
        expect(dropdown().value(), 'El dropdown debe volver al idioma actual').toBe('es');
    });

    it('should not change the language when the current one is selected', async () => {
        fixture.detectChanges();
        vi.spyOn(component.changeLanguage, 'emit');

        await component.onSelectLanguage({ label: 'Español', value: 'es' });

        http.expectNone('/i18n/es.json');
        expect(component.changeLanguage.emit, 'No debe emitirse changeLanguage').not.toHaveBeenCalled();
    });
});
