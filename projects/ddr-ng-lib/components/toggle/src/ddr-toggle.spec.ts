import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { expect, describe, it, vi, beforeEach } from 'vitest';
import { DdrToggleComponent } from './ddr-toggle.component';
import { DdrTranslatePipe } from 'ddr-ng/translate';

describe('DdrToggleComponent', () => {
    let fixture: ComponentFixture<DdrToggleComponent>;
    let component: DdrToggleComponent;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [
                DdrTranslatePipe,
                DdrToggleComponent
            ]
        }).compileComponents();

        fixture = TestBed.createComponent(DdrToggleComponent);
        component = fixture.componentInstance;
    });

    it('should change value', () => {
        fixture.detectChanges();
        

        vi.spyOn(component.toggled, "emit");

        let button = fixture.debugElement.query(By.css('.ddr-toggle__button'));
        button.triggerEventHandler('click');
        fixture.detectChanges();

        expect(component.toggled.emit, 'El evento toggled debe lanzarse').toHaveBeenCalledWith(true);
        expect(component.value()).toBe(true);
        button.triggerEventHandler('click');

        expect(component.toggled.emit, 'El evento toggled debe lanzarse').toHaveBeenCalledWith(false);
        expect(component.value()).toBe(false);

    });

    it('should be active', () => {
        fixture.detectChanges();
        

        component.value.set(true);
        fixture.detectChanges();
        expect(component.value()).toBe(true);

    });

    describe('label, tamaño y accesibilidad', () => {
        const button = () => fixture.nativeElement.querySelector('.ddr-toggle__button') as HTMLButtonElement;
        const set = (inputs: Record<string, unknown>) => {
            for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
            fixture.detectChanges();
        };

        it('should render the label only when it is set', () => {
            set({});
            expect(fixture.nativeElement.querySelector('.ddr-toggle__label'), 'Sin label no se pinta').toBeNull();

            set({ label: 'Notificaciones' });
            expect(fixture.nativeElement.querySelector('.ddr-toggle__label')?.textContent, 'Debe mostrarse el label').toContain('Notificaciones');
        });

        it('should apply the inline classes', () => {
            set({ label: 'Notificaciones', inline: true });

            expect(fixture.nativeElement.querySelector('.ddr-toggle')?.classList.contains('ddr-toggle--inline'), 'Contenedor en línea').toBe(true);
            expect(fixture.nativeElement.querySelector('.ddr-toggle__label')?.classList.contains('ddr-toggle__label--inline'), 'Label en línea').toBe(true);
        });

        it('should show the tooltip icon only with label and tooltipText', () => {
            set({ label: 'Notificaciones', tooltipText: 'Recibirás avisos' });

            const icon = fixture.nativeElement.querySelector('.ddr-toggle__label .bi-info-circle') as HTMLElement;
            expect(icon, 'Debe mostrarse el icono de información').not.toBeNull();
            icon.dispatchEvent(new MouseEvent('mouseenter'));
            expect((icon.querySelector('.ddr-tooltip') as HTMLElement)?.innerText, 'Debe mostrarse el tooltip').toBe('Recibirás avisos');
            expect(icon.querySelector('.ddr-tooltip')?.classList.contains('ddr-tooltip--bottom'), 'Orientación bottom por defecto').toBe(true);
        });

        it('should apply the size class (medium by default)', () => {
            set({});
            expect(button().classList.contains('ddr-toggle__button--medium'), 'Tamaño medium por defecto').toBe(true);

            set({ size: 'large' });
            expect(button().classList.contains('ddr-toggle__button--large'), 'Tamaño large').toBe(true);
        });

        it('should reflect the value in the classes and aria-expanded', () => {
            set({});
            expect(button().classList.contains('ddr-toggle__button--off'), 'Apagado por defecto').toBe(true);
            expect(button().getAttribute('aria-expanded'), 'aria-expanded false').toBe('false');

            set({ value: true });
            expect(button().classList.contains('ddr-toggle__button--on'), 'Encendido').toBe(true);
            expect(button().getAttribute('aria-expanded'), 'aria-expanded true').toBe('true');
        });

        it('should use ariaLabel only when there is no label', () => {
            set({ ariaLabel: 'Activar avisos' });
            expect(button().getAttribute('aria-label'), 'Sin label se usa ariaLabel').toBe('Activar avisos');

            set({ label: 'Avisos' });
            expect(button().hasAttribute('aria-label'), 'Con label no se añade aria-label').toBe(false);
        });
    });
});
