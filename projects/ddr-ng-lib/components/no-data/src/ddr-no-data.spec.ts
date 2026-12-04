import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { expect, describe, it, beforeEach } from 'vitest';
import { DdrNoDataComponent } from './ddr-no-data.component';

describe('DdrNoDataComponent', () => {
    let fixture: ComponentFixture<DdrNoDataComponent>;
    let component: DdrNoDataComponent;

    const getContainer = (): HTMLElement => fixture.debugElement.query(By.css('.ddr-no-data')).nativeElement;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [DdrNoDataComponent]
        }).compileComponents();

        fixture = TestBed.createComponent(DdrNoDataComponent);
        component = fixture.componentInstance;
        fixture.componentRef.setInput('icon', 'fa-solid fa-inbox');
        fixture.componentRef.setInput('text', 'No hay datos');
    });

    it('should create', () => {
        fixture.detectChanges();
        expect(component, 'El componente debe crearse').toBeTruthy();
        expect(fixture.debugElement.query(By.css('.ddr-no-data')), 'Debe pintarse el contenedor .ddr-no-data').not.toBeNull();
    });

    it('should render the text', () => {
        fixture.detectChanges();

        const text = fixture.debugElement.query(By.css('.ddr-no-data__text span')).nativeElement as HTMLElement;
        expect(text.textContent, 'Debe mostrarse el texto indicado').toBe('No hay datos');
    });

    it('should render the icon classes', () => {
        fixture.detectChanges();

        const icon = fixture.debugElement.query(By.css('.ddr-no-data__icon i')).nativeElement as HTMLElement;
        expect(icon.classList.contains('fa-solid'), 'El icono debe tener la clase fa-solid').toBe(true);
        expect(icon.classList.contains('fa-inbox'), 'El icono debe tener la clase fa-inbox').toBe(true);
    });

    it('should update text and icon when inputs change', () => {
        fixture.detectChanges();

        fixture.componentRef.setInput('text', 'Sin resultados');
        fixture.componentRef.setInput('icon', 'fa-solid fa-search');
        fixture.detectChanges();

        const text = fixture.debugElement.query(By.css('.ddr-no-data__text span')).nativeElement as HTMLElement;
        const icon = fixture.debugElement.query(By.css('.ddr-no-data__icon i')).nativeElement as HTMLElement;
        expect(text.textContent, 'Debe actualizarse el texto').toBe('Sin resultados');
        expect(icon.classList.contains('fa-search'), 'Debe aplicarse el nuevo icono').toBe(true);
        expect(icon.classList.contains('fa-inbox'), 'Debe eliminarse el icono anterior').toBe(false);
    });

    describe('size', () => {
        it('should be large by default', () => {
            fixture.detectChanges();
            const container = getContainer();

            expect(component.size(), 'El tamaño por defecto debe ser large').toBe('large');
            expect(container.classList.contains('ddr-no-data--large'), 'Debe tener la clase ddr-no-data--large').toBe(true);
            expect(container.classList.contains('ddr-no-data--medium'), 'No debe tener la clase ddr-no-data--medium').toBe(false);
            expect(container.classList.contains('ddr-no-data--small'), 'No debe tener la clase ddr-no-data--small').toBe(false);
        });

        it('should apply medium class', () => {
            fixture.componentRef.setInput('size', 'medium');
            fixture.detectChanges();
            const container = getContainer();

            expect(container.classList.contains('ddr-no-data--medium'), 'Debe tener la clase ddr-no-data--medium').toBe(true);
            expect(container.classList.contains('ddr-no-data--large'), 'No debe tener la clase ddr-no-data--large').toBe(false);
            expect(container.classList.contains('ddr-no-data--small'), 'No debe tener la clase ddr-no-data--small').toBe(false);
        });

        it('should apply small class', () => {
            fixture.componentRef.setInput('size', 'small');
            fixture.detectChanges();
            const container = getContainer();

            expect(container.classList.contains('ddr-no-data--small'), 'Debe tener la clase ddr-no-data--small').toBe(true);
            expect(container.classList.contains('ddr-no-data--large'), 'No debe tener la clase ddr-no-data--large').toBe(false);
            expect(container.classList.contains('ddr-no-data--medium'), 'No debe tener la clase ddr-no-data--medium').toBe(false);
        });
    });

    it('should render empty text without failing', () => {
        fixture.componentRef.setInput('text', '');
        fixture.detectChanges();

        const text = fixture.debugElement.query(By.css('.ddr-no-data__text span')).nativeElement as HTMLElement;
        expect(text.textContent, 'El texto debe estar vacío').toBe('');
    });
});
