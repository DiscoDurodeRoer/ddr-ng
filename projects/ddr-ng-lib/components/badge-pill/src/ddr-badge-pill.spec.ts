import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { expect, describe, it, vi, beforeEach } from 'vitest';
import { DdrBadgePillComponent } from './ddr-badge-pill.component';

@Component({
    imports: [DdrBadgePillComponent],
    template: `
        <ddr-badge-pill text="Texto por defecto">
            <ng-template #templateContent>
                <strong class="test-custom-content">Contenido personalizado</strong>
            </ng-template>
        </ddr-badge-pill>
    `
})
class DdrBadgePillHostComponent { }

describe('DdrBadgePillComponent', () => {
    let fixture: ComponentFixture<DdrBadgePillComponent>;
    let component: DdrBadgePillComponent;

    const getBadge = (): HTMLElement => fixture.debugElement.query(By.css('.ddr-badge')).nativeElement;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [DdrBadgePillComponent, DdrBadgePillHostComponent]
        }).compileComponents();

        fixture = TestBed.createComponent(DdrBadgePillComponent);
        component = fixture.componentInstance;
    });

    it('should create', () => {
        fixture.detectChanges();
        expect(component, 'El componente debe crearse').toBeTruthy();
        expect(fixture.debugElement.query(By.css('.ddr-badge')), 'Debe pintarse el badge').not.toBeNull();
    });

    describe('default values', () => {
        it('should have base, info, medium and clickable classes by default', () => {
            fixture.detectChanges();
            const badge = getBadge();

            expect(badge.classList.contains('badge'), 'Debe tener la clase badge').toBe(true);
            expect(badge.classList.contains('badge-pill'), 'Debe tener la clase badge-pill').toBe(true);
            expect(badge.classList.contains('ddr-badge--info'), 'Debe tener la clase ddr-badge--info por defecto').toBe(true);
            expect(badge.classList.contains('ddr-badge--medium'), 'Debe tener la clase ddr-badge--medium por defecto').toBe(true);
            expect(badge.classList.contains('ddr-badge--clickable'), 'Debe ser clickable por defecto').toBe(true);
        });

        it('should render empty text and no background by default', () => {
            fixture.detectChanges();
            const badge = getBadge();

            expect(badge.querySelector('span')?.textContent, 'El texto debe estar vacío').toBe('');
            expect(badge.style.backgroundColor, 'No debe aplicarse background-color').toBe('');
        });
    });

    describe('inputs', () => {
        it('should render text', () => {
            fixture.componentRef.setInput('text', 'Nuevo');
            fixture.detectChanges();

            expect(getBadge().querySelector('span')?.textContent, 'Debe mostrarse el texto').toBe('Nuevo');
        });

        it('should apply custom class keeping base and modifier classes', () => {
            fixture.componentRef.setInput('customClass', 'mi-clase otra-clase');
            fixture.detectChanges();
            const badge = getBadge();

            expect(badge.classList.contains('mi-clase'), 'Debe tener la clase personalizada mi-clase').toBe(true);
            expect(badge.classList.contains('otra-clase'), 'Debe tener la clase personalizada otra-clase').toBe(true);
            expect(badge.classList.contains('ddr-badge'), 'Debe mantener la clase ddr-badge').toBe(true);
            expect(badge.classList.contains('ddr-badge--info'), 'Debe mantener la clase de tipo').toBe(true);
            expect(badge.classList.contains('ddr-badge--medium'), 'Debe mantener la clase de tamaño').toBe(true);
        });

        it('should replace custom class when it changes', () => {
            fixture.componentRef.setInput('customClass', 'mi-clase');
            fixture.detectChanges();
            fixture.componentRef.setInput('customClass', 'otra-clase');
            fixture.detectChanges();
            const badge = getBadge();

            expect(badge.classList.contains('mi-clase'), 'Debe eliminarse la clase anterior').toBe(false);
            expect(badge.classList.contains('otra-clase'), 'Debe aplicarse la nueva clase').toBe(true);
            expect(badge.classList.contains('ddr-badge--clickable'), 'Debe mantener la clase clickable').toBe(true);
        });

        it('should apply background color', () => {
            fixture.componentRef.setInput('background', 'red');
            fixture.detectChanges();

            expect(getBadge().style.backgroundColor, 'Debe aplicarse el background-color').toBe('red');
        });

        it.each([
            ['info', 'ddr-badge--info'],
            ['danger', 'ddr-badge--danger'],
            ['warning', 'ddr-badge--warning'],
            ['success', 'ddr-badge--success']
        ] as const)('should apply only the class for type %s', (type, cssClass) => {
            fixture.componentRef.setInput('type', type);
            fixture.detectChanges();
            const badge = getBadge();

            const typeClasses = ['ddr-badge--info', 'ddr-badge--danger', 'ddr-badge--warning', 'ddr-badge--success'];
            for (const typeClass of typeClasses) {
                expect(badge.classList.contains(typeClass), `La clase ${typeClass} ${typeClass === cssClass ? 'debe' : 'no debe'} aplicarse`).toBe(typeClass === cssClass);
            }
        });

        it.each([
            ['small', 'ddr-badge--small'],
            ['medium', 'ddr-badge--medium'],
            ['large', 'ddr-badge--large']
        ] as const)('should apply only the class for size %s', (size, cssClass) => {
            fixture.componentRef.setInput('size', size);
            fixture.detectChanges();
            const badge = getBadge();

            const sizeClasses = ['ddr-badge--small', 'ddr-badge--medium', 'ddr-badge--large'];
            for (const sizeClass of sizeClasses) {
                expect(badge.classList.contains(sizeClass), `La clase ${sizeClass} ${sizeClass === cssClass ? 'debe' : 'no debe'} aplicarse`).toBe(sizeClass === cssClass);
            }
        });

        it('should remove clickable class when canClick is false', () => {
            fixture.componentRef.setInput('canClick', false);
            fixture.detectChanges();

            expect(getBadge().classList.contains('ddr-badge--clickable'), 'No debe tener la clase ddr-badge--clickable').toBe(false);
        });
    });

    describe('outputs', () => {
        it('should emit clickBadge with the mouse event when clicked', () => {
            fixture.detectChanges();
            vi.spyOn(component.clickBadge, 'emit');

            const event = new MouseEvent('click');
            fixture.debugElement.query(By.css('.ddr-badge')).triggerEventHandler('click', event);
            fixture.detectChanges();

            expect(component.clickBadge.emit, 'El evento clickBadge debe lanzarse con el evento del ratón').toHaveBeenCalledWith(event);
        });

        it('should emit clickBadge on native click', () => {
            fixture.detectChanges();
            vi.spyOn(component.clickBadge, 'emit');

            getBadge().click();
            fixture.detectChanges();

            expect(component.clickBadge.emit, 'El evento clickBadge debe lanzarse una vez').toHaveBeenCalledTimes(1);
        });

        it('should not emit clickBadge when canClick is false', () => {
            fixture.componentRef.setInput('canClick', false);
            fixture.detectChanges();
            vi.spyOn(component.clickBadge, 'emit');

            getBadge().click();
            fixture.detectChanges();

            expect(component.clickBadge.emit, 'El evento clickBadge no debe lanzarse').not.toHaveBeenCalled();
        });
    });

    describe('templateContent', () => {
        it('should render the projected template instead of the default text', () => {
            const hostFixture = TestBed.createComponent(DdrBadgePillHostComponent);
            hostFixture.detectChanges();

            const custom = hostFixture.debugElement.query(By.css('.ddr-badge .test-custom-content'));
            expect(custom, 'Debe renderizarse la plantilla personalizada').not.toBeNull();
            expect(custom.nativeElement.textContent).toBe('Contenido personalizado');

            const badge = hostFixture.debugElement.query(By.css('.ddr-badge')).nativeElement as HTMLElement;
            expect(badge.textContent, 'No debe mostrarse el texto por defecto').not.toContain('Texto por defecto');
        });
    });
});
