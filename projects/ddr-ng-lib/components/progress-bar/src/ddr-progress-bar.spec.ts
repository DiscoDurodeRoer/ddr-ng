import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { expect, describe, it, beforeEach } from 'vitest';
import { DdrProgressBarComponent } from './ddr-progress-bar.component';

describe('DdrProgressBarComponent', () => {
    let fixture: ComponentFixture<DdrProgressBarComponent>;
    let component: DdrProgressBarComponent;

    const getContainer = (): HTMLElement => fixture.debugElement.query(By.css('.ddr-progress-bar')).nativeElement;
    const getBar = (): HTMLElement => fixture.debugElement.query(By.css('.progress-bar')).nativeElement;
    const getLabel = (): HTMLElement => fixture.debugElement.query(By.css('.progress-bar span')).nativeElement;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [DdrProgressBarComponent]
        }).compileComponents();

        fixture = TestBed.createComponent(DdrProgressBarComponent);
        component = fixture.componentInstance;
        fixture.componentRef.setInput('value', 30);
    });

    it('should create', () => {
        fixture.detectChanges();
        expect(component, 'El componente debe crearse').toBeTruthy();
        expect(fixture.debugElement.query(By.css('.ddr-progress-bar')), 'Debe pintarse el contenedor .ddr-progress-bar').not.toBeNull();
    });

    describe('default values', () => {
        it('should have a height of 16px by default', () => {
            fixture.detectChanges();
            expect(getContainer().style.height, 'La altura por defecto debe ser 16px').toBe('16px');
        });

        it('should not be striped, animated nor float text by default', () => {
            fixture.detectChanges();
            const bar = getBar();
            const label = getLabel();

            expect(bar.classList.contains('progress-bar-striped'), 'No debe tener la clase progress-bar-striped').toBe(false);
            expect(bar.classList.contains('progress-bar-animated'), 'No debe tener la clase progress-bar-animated').toBe(false);
            expect(label.classList.contains('ddr-progress-bar__float-text'), 'No debe tener la clase ddr-progress-bar__float-text').toBe(false);
            expect(label.classList.contains('ddr-progress-bar__float-text--less-50'), 'No debe tener la clase --less-50').toBe(false);
            expect(label.classList.contains('ddr-progress-bar__float-text--greather-50'), 'No debe tener la clase --greather-50').toBe(false);
        });

        it('should render an empty label by default', () => {
            fixture.detectChanges();
            expect(getLabel().textContent?.trim(), 'La etiqueta debe estar vacía').toBe('');
        });
    });

    describe('inputs', () => {
        it('should set the width according to value', () => {
            fixture.detectChanges();
            expect(getBar().style.width, 'El ancho debe ser el valor en porcentaje').toBe('30%');

            fixture.componentRef.setInput('value', 75);
            fixture.detectChanges();
            expect(getBar().style.width, 'El ancho debe actualizarse al nuevo valor').toBe('75%');
        });

        it('should have role progressbar', () => {
            fixture.detectChanges();
            expect(getBar().getAttribute('role'), 'La barra debe tener role="progressbar"').toBe('progressbar');
        });

        it('should render the label', () => {
            fixture.componentRef.setInput('label', '30%');
            fixture.detectChanges();
            expect(getLabel().textContent?.trim(), 'Debe mostrarse la etiqueta').toBe('30%');
        });

        it('should apply custom height', () => {
            fixture.componentRef.setInput('height', 30);
            fixture.detectChanges();
            expect(getContainer().style.height, 'La altura debe ser 30px').toBe('30px');
        });

        it('should apply striped class', () => {
            fixture.componentRef.setInput('striped', true);
            fixture.detectChanges();
            expect(getBar().classList.contains('progress-bar-striped'), 'Debe tener la clase progress-bar-striped').toBe(true);
        });

        it('should apply animated class', () => {
            fixture.componentRef.setInput('animated', true);
            fixture.detectChanges();
            expect(getBar().classList.contains('progress-bar-animated'), 'Debe tener la clase progress-bar-animated').toBe(true);
        });
    });

    describe('floatText', () => {
        it('should apply less-50 class when value is below 50', () => {
            fixture.componentRef.setInput('floatText', true);
            fixture.detectChanges();
            const label = getLabel();

            expect(label.classList.contains('ddr-progress-bar__float-text'), 'Debe tener la clase ddr-progress-bar__float-text').toBe(true);
            expect(label.classList.contains('ddr-progress-bar__float-text--less-50'), 'Debe tener la clase --less-50').toBe(true);
            expect(label.classList.contains('ddr-progress-bar__float-text--greather-50'), 'No debe tener la clase --greather-50').toBe(false);
        });

        it('should apply less-50 class when value is exactly 50', () => {
            fixture.componentRef.setInput('floatText', true);
            fixture.componentRef.setInput('value', 50);
            fixture.detectChanges();
            const label = getLabel();

            expect(label.classList.contains('ddr-progress-bar__float-text--less-50'), 'Con valor 50 debe tener la clase --less-50').toBe(true);
            expect(label.classList.contains('ddr-progress-bar__float-text--greather-50'), 'Con valor 50 no debe tener la clase --greather-50').toBe(false);
        });

        it('should apply greather-50 class when value is above 50', () => {
            fixture.componentRef.setInput('floatText', true);
            fixture.componentRef.setInput('value', 51);
            fixture.detectChanges();
            const label = getLabel();

            expect(label.classList.contains('ddr-progress-bar__float-text--greather-50'), 'Debe tener la clase --greather-50').toBe(true);
            expect(label.classList.contains('ddr-progress-bar__float-text--less-50'), 'No debe tener la clase --less-50').toBe(false);
        });

        it('should not apply position classes when floatText is false regardless of value', () => {
            fixture.componentRef.setInput('value', 80);
            fixture.detectChanges();
            const label = getLabel();

            expect(label.classList.contains('ddr-progress-bar__float-text--greather-50'), 'No debe tener la clase --greather-50 sin floatText').toBe(false);
            expect(label.classList.contains('ddr-progress-bar__float-text--less-50'), 'No debe tener la clase --less-50 sin floatText').toBe(false);
        });
    });

    describe('edge cases', () => {
        it('should render 0% width with value 0', () => {
            fixture.componentRef.setInput('value', 0);
            fixture.detectChanges();
            expect(getBar().style.width, 'El ancho debe ser 0%').toBe('0%');
        });

        it('should render 100% width with value 100', () => {
            fixture.componentRef.setInput('value', 100);
            fixture.detectChanges();
            expect(getBar().style.width, 'El ancho debe ser 100%').toBe('100%');
        });
    });
});
