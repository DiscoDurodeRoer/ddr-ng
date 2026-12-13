import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { expect, describe, it, beforeEach, afterEach } from 'vitest';
import { DdrSpinnerService } from './ddr-spinner.service';

describe('DdrSpinnerService', () => {
    let service: DdrSpinnerService;
    let appRef: ApplicationRef;

    const spinners = () => Array.from(document.body.querySelectorAll(':scope > ddr-spinner')) as HTMLElement[];

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(DdrSpinnerService);
        appRef = TestBed.inject(ApplicationRef);
    });

    afterEach(() => {
        service.hideSpinner();
    });

    it('should not render any spinner by default', () => {
        expect(spinners().length, 'No debe haber spinner antes de mostrarlo').toBe(0);
    });

    it('should append a full overlay spinner to the body when showing it', () => {
        service.showSpinner();
        appRef.tick();

        expect(spinners().length, 'Debe añadirse un spinner al body').toBe(1);
        const container = spinners()[0].querySelector('.ddr-spinner') as HTMLElement;
        expect(container.classList, 'El spinner del servicio debe ser de overlay completo').toContain('ddr-spinner--overlay');
        expect(container.classList, 'El spinner del servicio no debe ser embebido').not.toContain('ddr-spinner--overlay-embedded');
        expect(spinners()[0].querySelector('.ddr-spinner__spinner-default'), 'Debe pintarse el spinner por defecto').not.toBeNull();
    });

    it('should not append a second spinner when showing it twice', () => {
        service.showSpinner();
        service.showSpinner();
        appRef.tick();

        expect(spinners().length, 'Solo debe haber un spinner').toBe(1);
    });

    it('should remove the spinner when hiding it', () => {
        service.showSpinner();
        appRef.tick();

        service.hideSpinner();
        appRef.tick();

        expect(spinners().length, 'El spinner debe eliminarse del body').toBe(0);
    });

    it('should show the spinner again after hiding it', () => {
        service.showSpinner();
        service.hideSpinner();
        service.showSpinner();
        appRef.tick();

        expect(spinners().length, 'Debe volver a mostrarse un único spinner').toBe(1);
    });

    it('should not throw when hiding without showing', () => {
        expect(() => service.hideSpinner(), 'Ocultar sin mostrar no debe lanzar error').not.toThrow();
    });

    it('should use the image configured with changeSpinnerPath', () => {
        service.changeSpinnerPath('/img/spinner.gif');
        service.showSpinner();
        appRef.tick();

        const img = spinners()[0].querySelector('img');
        expect(img, 'Debe pintarse la imagen configurada').not.toBeNull();
        expect(img!.getAttribute('src'), 'La imagen debe usar la ruta configurada').toBe('/img/spinner.gif');
        expect(spinners()[0].querySelector('.ddr-spinner__spinner-default'), 'No debe pintarse el spinner por defecto').toBeNull();
    });

    it('should use the label and size configured with changeSpinnerLabel and changeSpinnerSize', () => {
        service.changeSpinnerLabel('Guardando');
        service.changeSpinnerSize('small');
        service.showSpinner();
        appRef.tick();

        expect(spinners()[0].querySelector('.visually-hidden')!.textContent!.trim(), 'Debe usarse el label configurado').toBe('Guardando');
        expect(spinners()[0].querySelector('.ddr-spinner__spinner-default--small'), 'Debe usarse el tamaño configurado').not.toBeNull();

        service.changeSpinnerLabel('Casi listo');
        appRef.tick();
        expect(spinners()[0].querySelector('.visually-hidden')!.textContent!.trim(), 'Debe actualizarse con el spinner visible').toBe('Casi listo');
    });
});
