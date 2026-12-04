import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { expect, describe, it, beforeEach } from 'vitest';
import { DdrCardComponent } from './ddr-card.component';

@Component({
    imports: [DdrCardComponent],
    template: `
        <ddr-card [showHeader]="showHeader()" [showFooter]="showFooter()">
            <span card-title class="test-title">Título</span>
            <p card-content class="test-content">Contenido</p>
            <span card-footer class="test-footer">Pie</span>
        </ddr-card>
    `
})
class DdrCardHostComponent {
    readonly showHeader = signal<boolean>(true);
    readonly showFooter = signal<boolean>(true);
}

describe('DdrCardComponent', () => {
    let fixture: ComponentFixture<DdrCardComponent>;
    let component: DdrCardComponent;

    const getCard = (): HTMLElement => fixture.debugElement.query(By.css('.ddr-card')).nativeElement;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [DdrCardComponent, DdrCardHostComponent]
        }).compileComponents();

        fixture = TestBed.createComponent(DdrCardComponent);
        component = fixture.componentInstance;
    });

    it('should create', () => {
        fixture.detectChanges();
        expect(component, 'El componente debe crearse').toBeTruthy();
        expect(fixture.debugElement.query(By.css('.ddr-card')), 'Debe pintarse el contenedor .ddr-card').not.toBeNull();
    });

    describe('default values', () => {
        it('should render header and body but not footer by default', () => {
            fixture.detectChanges();

            expect(fixture.debugElement.query(By.css('.ddr-card__title')), 'La cabecera debe mostrarse por defecto').not.toBeNull();
            expect(fixture.debugElement.query(By.css('.ddr-card__body')), 'El cuerpo debe mostrarse siempre').not.toBeNull();
            expect(fixture.debugElement.query(By.css('.ddr-card__footer')), 'El pie no debe mostrarse por defecto').toBeNull();
        });

        it('should be rounded, with border and shadow by default', () => {
            fixture.detectChanges();
            const card = getCard();

            expect(card.classList.contains('ddr-card--rounded'), 'Debe tener la clase ddr-card--rounded por defecto').toBe(true);
            expect(card.classList.contains('border'), 'Debe tener la clase border por defecto').toBe(true);
            expect(card.classList.contains('ddr-card--shadow'), 'Debe tener la clase ddr-card--shadow por defecto').toBe(true);
        });

        it('should not apply inline background or color by default', () => {
            fixture.detectChanges();
            const card = getCard();

            expect(card.style.backgroundColor, 'No debe aplicarse background-color por defecto').toBe('');
            expect(card.style.color, 'No debe aplicarse color por defecto').toBe('');
        });
    });

    describe('inputs', () => {
        it('should hide header when showHeader is false', () => {
            fixture.componentRef.setInput('showHeader', false);
            fixture.detectChanges();

            expect(fixture.debugElement.query(By.css('.ddr-card__title')), 'La cabecera no debe mostrarse').toBeNull();
        });

        it('should show footer when showFooter is true', () => {
            fixture.componentRef.setInput('showFooter', true);
            fixture.detectChanges();

            expect(fixture.debugElement.query(By.css('.ddr-card__footer')), 'El pie debe mostrarse').not.toBeNull();
        });

        it('should remove rounded class when rounded is false', () => {
            fixture.componentRef.setInput('rounded', false);
            fixture.detectChanges();

            expect(getCard().classList.contains('ddr-card--rounded'), 'No debe tener la clase ddr-card--rounded').toBe(false);
        });

        it('should remove border class when border is false', () => {
            fixture.componentRef.setInput('border', false);
            fixture.detectChanges();

            expect(getCard().classList.contains('border'), 'No debe tener la clase border').toBe(false);
        });

        it('should remove shadow class when shadow is false', () => {
            fixture.componentRef.setInput('shadow', false);
            fixture.detectChanges();

            expect(getCard().classList.contains('ddr-card--shadow'), 'No debe tener la clase ddr-card--shadow').toBe(false);
        });

        it('should apply background color', () => {
            fixture.componentRef.setInput('background', 'red');
            fixture.detectChanges();

            expect(getCard().style.backgroundColor, 'Debe aplicarse el background-color indicado').toBe('red');
        });

        it('should apply text color', () => {
            fixture.componentRef.setInput('color', 'blue');
            fixture.detectChanges();

            expect(getCard().style.color, 'Debe aplicarse el color indicado').toBe('blue');
        });

        it('should remove inline styles when background and color are reset to empty', () => {
            fixture.componentRef.setInput('background', 'red');
            fixture.componentRef.setInput('color', 'blue');
            fixture.detectChanges();

            fixture.componentRef.setInput('background', '');
            fixture.componentRef.setInput('color', undefined);
            fixture.detectChanges();

            expect(getCard().style.backgroundColor, 'Debe eliminarse el background-color').toBe('');
            expect(getCard().style.color, 'Debe eliminarse el color').toBe('');
        });
    });

    describe('content projection', () => {
        it('should project title, content and footer in their slots', () => {
            const hostFixture = TestBed.createComponent(DdrCardHostComponent);
            hostFixture.detectChanges();

            const title = hostFixture.debugElement.query(By.css('.ddr-card__title .test-title'));
            const content = hostFixture.debugElement.query(By.css('.ddr-card__body .test-content'));
            const footer = hostFixture.debugElement.query(By.css('.ddr-card__footer .test-footer'));

            expect(title, 'El título debe proyectarse en .ddr-card__title').not.toBeNull();
            expect(title.nativeElement.textContent).toBe('Título');
            expect(content, 'El contenido debe proyectarse en .ddr-card__body').not.toBeNull();
            expect(content.nativeElement.textContent).toBe('Contenido');
            expect(footer, 'El pie debe proyectarse en .ddr-card__footer').not.toBeNull();
            expect(footer.nativeElement.textContent).toBe('Pie');
        });

        it('should not render projected title and footer when they are hidden', () => {
            const hostFixture = TestBed.createComponent(DdrCardHostComponent);
            hostFixture.componentInstance.showHeader.set(false);
            hostFixture.componentInstance.showFooter.set(false);
            hostFixture.detectChanges();

            expect(hostFixture.debugElement.query(By.css('.test-title')), 'El título proyectado no debe renderizarse').toBeNull();
            expect(hostFixture.debugElement.query(By.css('.test-footer')), 'El pie proyectado no debe renderizarse').toBeNull();
            expect(hostFixture.debugElement.query(By.css('.ddr-card__body .test-content')), 'El contenido debe seguir proyectándose').not.toBeNull();
        });
    });
});
